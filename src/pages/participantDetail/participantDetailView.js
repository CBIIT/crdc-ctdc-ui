import React from "react";
import TherapyTable from "../../components/Therapy/TherapyTable";
import { withStyles } from "@material-ui/core";
import Stats from "../../components/Stats/ScopedStatsController";
import ParticipantThemeProvider from "./participantDetailThemeConfig";
import Styles from "./participantDetailStyle";
import HeaderPanel from "./components/HeaderPanel";
import BiospecimensTable from "./components/BiospecimensTable";
import FilesTable from "./components/FilesTable";

const ParticipantDetailView = ({
  classes,
  participant,
  biospecimens,
  files,
}) => (
  <ParticipantThemeProvider>
    <Stats variables={{ participant_id: [participant.participant_id] }} />
    <div className={classes.container}>
      <HeaderPanel classes={classes} participant={participant} />
      <div className={`${classes.tableSection} ${classes.therapySection}`}>
        <div className={`${classes.tableSectionTitle} ${classes.therapySectionTitle}`}>Therapies</div>
        <div className={classes.therapyTableWrapper}>
          <TherapyTable key={participant.participant_id} participantId={participant.participant_id} />
        </div>
      </div>
      <BiospecimensTable
        classes={classes}
        biospecimens={biospecimens}
        files={files}
      />
      <FilesTable classes={classes} files={files} />
    </div>
  </ParticipantThemeProvider>
);

export default withStyles(Styles, { withTheme: true })(ParticipantDetailView);
