import React from 'react';
import { Tooltip, makeStyles } from '@material-ui/core';
import HelpIcon from '@material-ui/icons/Help';
import TherapyTable from '../../../components/Therapy/TherapyTable';
import { THERAPY_TAB_TOOLTIP } from '../../../utils/therapy';
import TabPanel from './TabPanel';
import { tabContainers } from '../../../bento/dashboardTabData';
import { Tabs as BentoTabs }  from '@bento-core/tab';
import { customTheme } from './DefaultTabTheme';
import useDashboardTabs from '../components/dashboard-tabs-store';
import { therapyTooltip } from '../../../components/Therapy/therapyTheme';

const useStyles = makeStyles({
  therapyLabel: { display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' },
  count: { fontFamily: 'Roboto, sans-serif', fontWeight: 400, fontSize: 16 },
  help: { color: '#000000', fontSize: 16, alignSelf: 'flex-start' },
  tooltip: therapyTooltip,
});

const Tabs = (props) => {
  const classes = useStyles();
  const [state, actions] = useDashboardTabs();
  const handleTabChange = (_event, value) => {
    actions.changeCurrentTab(value);
  };

  const getTabs = (tabs) => tabs.map((tab) => {
    const value = props.dashboardStats[tab.count];
    const count = `(${typeof value === 'number' ? value.toLocaleString('en-US') : value})`;
    return {
      ...tab,
      name: tab.isTherapy ? (
        <Tooltip title={THERAPY_TAB_TOOLTIP} classes={{ tooltip: classes.tooltip }}>
          <span className={classes.therapyLabel}>
            Therapies <span className={classes.count}>{count}</span>
            <HelpIcon className={classes.help} titleAccess={THERAPY_TAB_TOOLTIP} />
          </span>
        </Tooltip>
      ) : tab.name,
      count: tab.isTherapy ? null : count,
      display: [tab.name, value],
      clsName: `${tab.name}`.toLowerCase().replace(' ', '_'),
    };
  });

  return (
    <>
      <BentoTabs
        tabItems={getTabs(tabContainers)}
        currentTab={state.currentTab}
        handleTabChange={handleTabChange}
        customTheme={customTheme}
      />
      {
        tabContainers.map((tab, index) => (
          <React.Fragment key={tab.id}>
            <div hidden={state.currentTab !== index}>
              {tab.isTherapy ? (
                <TherapyTable
                  key={JSON.stringify(props.activeFilters)}
                  activeTab={state.currentTab === index}
                  activeFilters={props.activeFilters}
                  totalRowCount={props.dashboardStats[tab.count]}
                />
              ) : (
              <TabPanel
                {...props}
                activeFilters={{
                  order_by: tab.defaultSortField,
                  sort_direction: tab.defaultSortDirection,
                  ...props.activeFilters,
                }}
                tab={tab}
                config={tab}
                activeTab={index === state.currentTab}
              />
              )}
            </div>
          </React.Fragment>
        ))
      }
    </>
  );
};

export default Tabs;
