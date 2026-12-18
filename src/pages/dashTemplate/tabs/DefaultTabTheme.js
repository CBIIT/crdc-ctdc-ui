export const customTheme = {
  MuiTabs: {
    root: {
      borderBottom: '10px solid #41789D',
      minWidth: 0,
    },
    scroller: { overflowX: 'auto !important' },
  },
  MuiTab: {
    root: {
      marginTop: '39px',
      color: '#4D4D4D',
      height: '45px',
      minHeight: '45px',
      overflow: 'hidden',
      background: '#EAEAEA',
      borderTop: '1px solid black',
      borderLeft: '1px solid black',
      borderRight: '1px solid black',
      fontWeight: 300,
      lineHeight: '24px',
      letterSpacing: '0',
      marginRight: '10px',
      fontSize: '20px',
      width: '250px',
      minWidth: '250px',
      textTransform: 'none',
      fontFamily: 'Open Sans, sans-serif',
      whiteSpace: 'nowrap',

      '&.participants': {
        width: '263px',
        minWidth: '263px',
      },
      
      '&.Mui-selected': {
        fontWeight: 300,
        '&.therapies': { background: '#F4F4F4', color: '#843806', borderTop: '1px solid black',
          '&:before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: '#EF660B' } },
        '&.participants': {
          background: '#D7F2EB',
          color: '#26785F',
          borderTop: '5px solid #08A383',
        },
        '&.biospecimens': {
          background: '#FFF0E7',
          color: '#843806',
          borderTop: '5px solid #EF660B',
        },
        '&.files': {
          background: '#EDF8FD',
          color: '#035877',
          borderTop: '5px solid #0696C9',
        },
        '&.study_files': {
          background: '#E8F4FA',
          color: '#0B6E9B',
          borderTop: '5px solid #39C0F0',
        },
      },
      '& span.therapies_count': { fontFamily: 'Roboto', fontWeight: 400, marginLeft: '5px', fontSize: '16px' },
      '&.therapies': { whiteSpace: 'nowrap' },
      '& span.participants_count': {
        fontFamily: 'Roboto',
        fontWeight: '400',
        marginLeft: '5px',
        fontSize: '16px',
      },
      '& span.biospecimens_count': {
        fontFamily: 'Roboto',
        fontWeight: '400',
        marginLeft: '5px',
        fontSize: '16px',
      },
      '& span.files_count': {
        fontFamily: 'Roboto',
        fontWeight: '400',
        marginLeft: '5px',
        fontSize: '16px',
      },
      '& span.study_files_count': {
        fontFamily: 'Roboto',
        fontWeight: '400',
        marginLeft: '5px',
        fontSize: '16px',
      },
    },
  },
};
