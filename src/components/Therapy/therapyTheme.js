import { themeConfig as baseTableTheme } from '../../pages/participantDetail/tableThemeConfig';

// Figma 2687:15396 and 2808:72086. Keep therapy overrides separate from
// the themes used by Associated Biospecimens and Associated Files.
export const therapyColors = {
  text: '#13344A',
  border: '#0E6292',
  alternateRow: '#EDFBFF',
  link: '#990099',
  positiveFill: '#C2E5DC',
  positiveText: '#026551',
  stableFill: '#EBE0A6',
  stableText: '#634A0C',
  progressiveFill: '#EFC8C8',
  progressiveText: '#832E19',
  actionAll: '#067CA5',
  actionSelected: '#06846A',
  paginationBorder: '#E7E5E5',
};

export const therapyTooltip = {
  backgroundColor: '#FFFFFF',
  color: '#223D4C',
  border: '1px solid #C3C3C3',
  borderRadius: 5,
  boxShadow: '0px 4px 5px #00000040',
  padding: '10px 15px',
  fontFamily: 'Open Sans, sans-serif',
  fontWeight: 600,
  fontSize: 13,
  lineHeight: '19px',
  maxWidth: 320,
};

const columnWidths = {
  participant_id: 158,
  course_number: 154,
  therapy_name: 202,
  therapy_category: 180,
  therapy_dose: 132,
  therapy_frequency: 116,
  current_response_to_therapy: 190,
  best_response_to_therapy: 203,
  dose_records: 144,
};

// Reuse the existing tabs' pagination sizes; only adapt the top row's layout.
const topPaginationTheme = {
  ...baseTableTheme.extendedView.tblTopPgn,
  MuiTablePagination: {
    ...baseTableTheme.extendedView.tblTopPgn.MuiTablePagination,
    root: {
      ...baseTableTheme.extendedView.tblTopPgn.MuiTablePagination.root,
      paddingRight: 0,
      borderTop: `3px solid ${therapyColors.paginationBorder}`,
      '&:last-child': { paddingRight: 0 },
    },
  },
};

export const getTherapyTableTheme = (participantPage, columns) => {
  const widthRules = Object.fromEntries(Object.entries(columnWidths)
    .map(([field, width]) => [`&.${field}`, {
      width,
      ...(participantPage && field === 'course_number' ? { paddingLeft: 0 } : {}),
    }]));
  const minWidth = columns.filter((column) => column.display)
    .reduce((sum, column) => sum + (columnWidths[column.dataField] || 50), 0);
  const cell = {
    padding: '10px 20px',
    color: therapyColors.text,
    verticalAlign: 'middle',
    borderBottom: 'none',
    '&.best_response_to_therapy': { padding: '10px', textAlign: 'center' },
    ...(participantPage ? { '&.course_number': { paddingLeft: 0 } } : {}),
  };

  return {
    ...baseTableTheme,
    toolbar: participantPage ? baseTableTheme.toolbar : {
      ...baseTableTheme.toolbar,
      MuiToolbar: {
        root: {
          // Place Bento's existing selection count beside the top pagination.
          '&&': { gridColumn: 1, gridRow: 1 },
          minHeight: 0,
          paddingTop: 0,
          paddingBottom: 0,
          borderTop: `3px solid ${therapyColors.paginationBorder}`,
          whiteSpace: 'nowrap',
        },
        regular: { minHeight: 0, '@media (min-width: 600px)': { minHeight: 0 } },
        gutters: {
          paddingLeft: 20,
          paddingRight: 20,
          '@media (min-width: 600px)': { paddingLeft: 20, paddingRight: 20 },
        },
      },
    },
    tblContainer: {
      ...baseTableTheme.tblContainer,
      MuiTable: {
        root: {
          ...baseTableTheme.tblContainer.MuiTable.root,
          tableLayout: 'fixed',
          minWidth,
          borderTop: `3px solid ${therapyColors.border}`,
        },
      },
    },
    tblHeader: {
      MuiTableRow: { head: { height: 50, borderBottom: `3px solid ${therapyColors.border}` } },
      MuiTableCell: {
        root: { ...cell, ...widthRules, backgroundColor: '#FFFFFF' },
        paddingCheckbox: { width: 50, padding: 0, textAlign: 'center' },
      },
      MuiTableSortLabel: {
        root: {
          color: therapyColors.text,
          fontFamily: 'Roboto, sans-serif',
          fontWeight: 600,
          fontSize: 16,
          lineHeight: '16px',
          whiteSpace: 'nowrap',
          '&:hover': { color: therapyColors.text },
          '&$active': { color: therapyColors.text },
        },
        icon: { width: 18, height: 18, marginLeft: 2, marginRight: 0 },
      },
      MuiFormControlLabel: { root: { marginLeft: 0, marginRight: 0, verticalAlign: 'middle' } },
      MuiCheckbox: {
        root: { padding: 9, color: therapyColors.text },
        colorPrimary: { '&$checked': { color: therapyColors.text }, '&$indeterminate': { color: therapyColors.text } },
      },
      MuiSvgIcon: { root: { fontSize: 24 } },
    },
    tblBody: {
      ...baseTableTheme.tblBody,
      MuiTableRow: { root: { backgroundColor: '#FFFFFF', '&:nth-child(even)': { backgroundColor: therapyColors.alternateRow } } },
      MuiTableCell: {
        root: { ...cell, fontFamily: 'Nunito, sans-serif', fontSize: 16, lineHeight: '16px' },
        body: { color: therapyColors.text },
        paddingCheckbox: { width: 50, padding: 0, textAlign: 'center' },
      },
      MuiTypography: {
        root: { fontFamily: 'Nunito, sans-serif', fontSize: 16, fontWeight: 400, lineHeight: '16px', overflowWrap: 'anywhere' },
        body1: { fontFamily: 'Nunito, sans-serif', fontSize: 16, fontWeight: 400, lineHeight: '16px', color: 'inherit' },
      },
      MuiLink: {
        root: {
          color: therapyColors.link,
          textDecoration: 'underline',
          '& p': { fontFamily: 'Roboto, sans-serif' },
          '&:focus-visible': { outline: `2px solid ${therapyColors.border}`, outlineOffset: 2 },
        },
      },
      MuiCheckbox: {
        root: { padding: 9, color: therapyColors.text, verticalAlign: 'middle' },
        colorSecondary: { '&$checked': { color: therapyColors.text } },
      },
      MuiSvgIcon: { root: { fontSize: 24 } },
    },
    extendedView: {
      MuiToolbar: {
        regular: {
          minHeight: participantPage ? 44 : 0,
          '@media (min-width: 600px)': { minHeight: participantPage ? 44 : 0 },
        },
        gutters: {
          paddingLeft: participantPage ? 20 : 12,
          paddingRight: 20,
          '@media (min-width: 600px)': { paddingLeft: participantPage ? 20 : 12, paddingRight: 20 },
        },
        root: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 8,
          minHeight: participantPage ? 44 : 0,
          height: participantPage ? 44 : 'auto',
          boxSizing: 'border-box',
          borderTop: participantPage ? 'none' : `3px solid ${therapyColors.paginationBorder}`,
          padding: participantPage ? '0 20px' : '0 20px 0 12px',
          marginBottom: participantPage ? 3 : 0,
          backgroundColor: participantPage ? '#E1EEEC' : 'transparent',
        },
      },
      MuiIconButton: {
        root: {
          color: '#606060',
          padding: 6,
          '&.download-icon, &.manageViewColumnBtn': {
            padding: 2,
            width: 28,
            height: 28,
            '& svg': { width: 24, height: 24 },
          },
        },
      },
      tblTopPgn: topPaginationTheme,
    },
  };
};
