import React from 'react';
import { cellTypes } from '@bento-core/table';
import BestResponseBadge from './BestResponseBadge';
import { therapyFields } from '../../utils/therapy';

export const getTherapyColumns = (participantPage = false) => [
  { cellType: cellTypes.CHECKBOX, display: true, role: cellTypes.CHECKBOX },
  ...therapyFields.filter(([field]) => !participantPage || field !== 'participant_id').map(([dataField, header]) => ({
    dataField, header, display: true, role: cellTypes.DISPLAY,
    tooltipText: dataField === 'dose_records' ? 'Number of therapy records merged into this row' : `Sort by ${header}`,
    ...(dataField === 'participant_id' ? {
      cellType: cellTypes.LINK,
      linkAttr: { rootPath: '/participant', pathParams: ['participant_id'] },
    } : {}),
    ...(dataField === 'best_response_to_therapy' ? {
      cellType: cellTypes.CUSTOM_ELEM,
      customCellRender: (row) => <BestResponseBadge value={row.best_response_to_therapy} />,
    } : {}),
  })),
];
