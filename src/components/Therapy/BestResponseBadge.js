import React from 'react';
import { makeStyles } from '@material-ui/core';
import { displayTherapyValue, responseTone } from '../../utils/therapy';
import { therapyColors } from './therapyTheme';

const useStyles = makeStyles({
  badge: {
    display: 'inline-block', width: 183, maxWidth: '100%', boxSizing: 'border-box',
    padding: '5px 10px', borderRadius: 20, textAlign: 'center',
    fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 16, lineHeight: '16px',
    whiteSpace: 'pre-line',
  },
  plain: { display: 'block', textAlign: 'center', fontFamily: 'Nunito, sans-serif', fontSize: 16, lineHeight: '16px', color: therapyColors.text },
  positive: { backgroundColor: therapyColors.positiveFill, color: therapyColors.positiveText },
  intermediate: { backgroundColor: therapyColors.stableFill, color: therapyColors.stableText },
  negative: { backgroundColor: therapyColors.progressiveFill, color: therapyColors.progressiveText },
});
export default function BestResponseBadge({ value }) {
  const classes = useStyles();
  const tone = responseTone(value);
  const label = value === 'Less than Partial Response' ? 'Less than\nPartial Response' : displayTherapyValue(value);
  return <span className={tone ? `${classes.badge} ${classes[tone]}` : classes.plain}>{label}</span>;
}
