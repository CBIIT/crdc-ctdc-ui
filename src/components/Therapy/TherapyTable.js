import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApolloClient } from '@apollo/client';
import { useDispatch, useSelector } from 'react-redux';
import { Button, LinearProgress, Snackbar, Tooltip, makeStyles } from '@material-ui/core';
import HelpIcon from '@material-ui/icons/Help';
import { TableView } from '@bento-core/table';
import { onAddCartFiles } from '@bento-core/cart';
import { GET_THERAPIES_QUERY } from '../../bento/therapyData';
import { maximumNumberOfFilesAllowedInTheCart } from '../../bento/fileCentricCartWorkflowData';
import { convertToCSV, createFileName, downloadCsvString } from '../../pages/fileCentricCart/utils';
import { formatTherapyRow, therapyFields } from '../../utils/therapy';
import { getTherapyColumns } from './therapyColumns';
import { getAllTherapyRows, getTherapyParticipantFiles } from './therapyRequests';
import { getTherapyTableTheme, therapyColors, therapyTooltip } from './therapyTheme';

const useStyles = makeStyles({
  root: {
    color: therapyColors.text, fontFamily: 'Nunito, sans-serif', background: '#fff', minWidth: 0,
  },
  table: { position: 'relative', minWidth: 0 },
  exploreTable: {
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr) auto',
    '& > *': { gridColumn: '1 / -1', minWidth: 0 },
    // Bento renders selection after pagination; keep all three in one row.
    '& > .downloadAndColumnView': { gridColumn: 3, gridRow: 1 },
    '& > .downloadAndColumnView + div': { gridColumn: 2, gridRow: 1 },
  },
  actions: { display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 22, padding: '50px 20px 40px' },
  action: { display: 'flex', alignItems: 'flex-start', gap: 5 },
  button: { color: '#fff', background: therapyColors.actionSelected, padding: '16px 22px', borderRadius: 10,
    fontFamily: 'Roboto, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '14px', minHeight: 46,
    '&:hover': { background: '#046D57' }, '&.Mui-disabled': { color: '#fff', background: therapyColors.actionSelected, opacity: 0.5 } },
  all: { background: therapyColors.actionAll, '&:hover': { background: '#006583' }, '&.Mui-disabled': { background: therapyColors.actionAll } },
  help: { color: '#000', fontSize: 16 },
  tooltip: therapyTooltip,
  message: { padding: 16, fontSize: 14 },
});

export default function TherapyTable({ participantId, activeFilters = {}, totalRowCount = 0, activeTab = true }) {
  const classes = useStyles();
  const client = useApolloClient();
  const dispatch = useDispatch();
  const cartFiles = useSelector((state) => state.cartReducer?.filesId || []);
  const cartRef = useRef(cartFiles);
  cartRef.current = cartFiles;
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  const participantPage = Boolean(participantId);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState(participantPage ? 'course_number' : 'participant_id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [columns, setColumns] = useState(() => getTherapyColumns(participantPage));
  const themeConfig = useMemo(() => getTherapyTableTheme(participantPage, columns), [participantPage, columns]);
  const [selected, setSelected] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const filtersKey = JSON.stringify(participantPage ? { participant_id: [participantId] } : activeFilters);
  const filters = useMemo(() => JSON.parse(filtersKey), [filtersKey]);
  const queryKey = JSON.stringify([filtersKey, participantPage ? null : [page, rowsPerPage, sortBy, sortOrder], retry]);
  const currentKey = useRef(filtersKey);
  currentKey.current = filtersKey;

  useEffect(() => {
    if (!activeTab) return undefined;
    let active = true;
    setError(null);
    const load = async () => {
      let rows;
      if (participantPage) rows = await getAllTherapyRows(client, { ...filters, order_by: 'course_number', sort_direction: 'asc' });
      else {
        const { data } = await client.query({ query: GET_THERAPIES_QUERY,
          variables: { ...filters, first: rowsPerPage, offset: page * rowsPerPage, order_by: sortBy, sort_direction: sortOrder },
          fetchPolicy: 'no-cache' });
        rows = data?.therapyOverview;
        if (!Array.isArray(rows)) throw new Error('The therapy response did not contain rows.');
      }
      if (active) setResult({ key: queryKey, rows });
    };
    load().catch((err) => { if (active) setError({ key: queryKey, message: err.message }); });
    return () => { active = false; };
  }, [activeTab, client, filters, participantPage, queryKey]); // Pagination is encoded in queryKey.

  const loading = result?.key !== queryKey;
  const rawRows = result?.rows || [];
  const count = participantPage ? rawRows.length : totalRowCount;
  let rows = rawRows.map(formatTherapyRow);
  if (participantPage) {
    rows.sort((a, b) => String(a[sortBy]).localeCompare(String(b[sortBy]), undefined, { numeric: true, sensitivity: 'base' }) * (sortOrder === 'asc' ? 1 : -1));
    rows = rows.slice(page * rowsPerPage, (page + 1) * rowsPerPage);
  }
  rows = rows.map((row) => ({ ...row, isChecked: Boolean(selected[row.therapy_row_id]) }));

  const download = async () => {
    if (busy || loading) return;
    setBusy(true); setActionError('');
    try {
      const allRows = participantPage ? rawRows : await getAllTherapyRows(client, { ...filters, order_by: sortBy, sort_direction: sortOrder });
      if (!mounted.current || currentKey.current !== filtersKey) return;
      const fields = therapyFields.filter(([field]) => !participantPage || field !== 'participant_id');
      downloadCsvString(convertToCSV(allRows.map(formatTherapyRow), '', fields.map(([field]) => field), fields.map(([, header]) => header)),
        createFileName(participantPage ? `CTDC_${participantId}_Therapies` : 'CTDC_Therapies'));
    } catch (err) { if (mounted.current) setActionError(err.message); }
    finally { if (mounted.current) setBusy(false); }
  };
  // Bento's download control retains a callback; dereference the current action.
  const downloadRef = useRef(download);
  downloadRef.current = download;
  const addFiles = async (all) => {
    setBusy(true); setActionError('');
    try {
      const matchingRows = all ? await getAllTherapyRows(client, filters) : Object.values(selected);
      const ids = await getTherapyParticipantFiles(client, matchingRows.map((row) => row.participant_id), filters);
      if (!mounted.current || currentKey.current !== filtersKey) return;
      const existing = new Set(cartRef.current);
      const additions = ids.filter((id) => !existing.has(id));
      if (existing.size + additions.length > maximumNumberOfFilesAllowedInTheCart) {
        throw new Error(`The cart supports ${maximumNumberOfFilesAllowedInTheCart} files. Select fewer therapies or remove files from your cart.`);
      }
      if (additions.length) dispatch(onAddCartFiles(additions));
      setNotice(additions.length ? `${additions.length} file(s) added to My Files.` : 'No additional files are available to add.');
      setSelected({});
    } catch (err) { if (mounted.current) setActionError(err.message); }
    finally { if (mounted.current) setBusy(false); }
  };

  const table = { title: 'Therapies', dataKey: 'therapy_row_id', columns,
    selectedRows: Object.keys(selected), totalRowCount: count, page, rowsPerPage, sortBy, sortOrder,
    tableMsg: { noMatch: participantPage ? 'There are no therapy records available for this participant.' : 'No matching therapies found.' },
    extendedViewConfig: { pagination: !participantPage, manageViewColumns: { title: 'View Columns' },
      download: { downloadCsv: 'Download Table Contents As CSV', downloadTable: () => downloadRef.current() } },
  };
  // Keep table state across tab switches while hiding inactive controls and menus.
  if (!activeTab) return null;
  if (error?.key === queryKey) return <div role="alert" className={classes.message}>Unable to load therapies. {error.message} <Button onClick={() => setRetry((n) => n + 1)}>Retry</Button></div>;
  return (
    <div className={classes.root} aria-busy={loading || busy}>
      {(loading || busy) && <LinearProgress aria-label="Loading therapies" />}
      {actionError && <div role="alert" className={classes.message}>{actionError}</div>}
      {!loading && <div className={`${classes.table} ${participantPage ? '' : classes.exploreTable}`}><TableView table={table} tableRows={rows} totalRows={rawRows.map(formatTherapyRow)} totalRowCount={count} themeConfig={themeConfig} server queryVariables={filters}
        onPageChange={(_, next) => setPage(next)}
        onRowsPerPageChange={(event) => { setRowsPerPage(Number(event.target.value)); setPage(0); }}
        onSortByColumn={(field) => { setSortOrder(sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc'); setSortBy(field); setPage(0); }}
        onColumnViewChange={(column) => setColumns((previous) => previous.map((item) => item.dataField === column.dataField ? { ...item, display: !item.display } : item))}
        onRowSelectChange={(_, row) => setSelected((previous) => { const next = { ...previous }; if (row.isChecked) delete next[row.therapy_row_id]; else next[row.therapy_row_id] = row; return next; })}
        onToggleSelectAll={(event) => { const checked = event.target.checked; setSelected((previous) => { const next = { ...previous }; rows.forEach((row) => { if (checked) next[row.therapy_row_id] = row; else delete next[row.therapy_row_id]; }); return next; }); }}
      /></div>}
      {!participantPage && <div className={classes.actions}>
        {[true, false].map((all) => {
          const tooltip = `Add files associated with the participants on ${all ? 'all matching' : 'selected'} therapy rows to My Files`;
          return <div className={classes.action} key={String(all)}>
            <Button className={`${classes.button} ${all ? classes.all : ''}`} disabled={loading || busy || !count || (!all && !Object.keys(selected).length)} onClick={() => addFiles(all)}>
              Add Files for {all ? 'All' : 'Selected'} Therapies
            </Button>
            <Tooltip title={tooltip} classes={{ tooltip: classes.tooltip }}><span tabIndex={0} aria-label={tooltip}><HelpIcon className={classes.help} /></span></Tooltip>
          </div>;
        })}
      </div>}
      <Snackbar open={Boolean(notice)} message={notice} autoHideDuration={4000} onClose={() => setNotice('')} />
    </div>
  );
}
