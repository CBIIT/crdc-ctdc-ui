export const THERAPY_TAB_TOOLTIP = 'Rows: one per distinct dose of each therapy';
export const THERAPY_STATS_TOOLTIP = 'Unique drugs or drug combinations received';
export const therapyFields = [
  ['participant_id', 'Participant ID'], ['course_number', 'Course Number'],
  ['therapy_name', 'Therapy'], ['therapy_category', 'Therapy Category'],
  ['therapy_dose', 'Dose'], ['therapy_frequency', 'Frequency'],
  ['current_response_to_therapy', 'Current Response'],
  ['best_response_to_therapy', 'Best Response'], ['dose_records', 'Dose Records'],
];
export const displayTherapyValue = (value, fallback = 'N/A') =>
  value == null || String(value).trim() === '' ? fallback : String(value);
export const formatTherapyDose = (row) => [row.therapy_dose, row.therapy_dose_units]
  .filter((value) => value != null && String(value).trim() !== '').join(' ') || 'N/A';
export const therapyRowKey = (row) => JSON.stringify([
  row.participant_id, row.course_number, row.therapy_name, row.therapy_category,
  row.therapy_dose, row.therapy_dose_units, row.therapy_frequency,
  row.current_response_to_therapy, row.best_response_to_therapy,
]);
export const formatTherapyRow = (row) => ({
  ...row,
  ...Object.fromEntries(therapyFields.map(([field]) => [field,
    field === 'therapy_dose' ? formatTherapyDose(row)
      : displayTherapyValue(row[field], field === 'course_number' ? 'Not Applicable' : 'N/A'),
  ])),
  therapy_row_id: therapyRowKey(row),
});
export const splitDrugNames = (name) => [...new Set(String(name || '').split(',').map((v) => v.trim()).filter(Boolean))];
export const splitDrugBuckets = (buckets = []) => {
  const counts = new Map();
  (buckets || []).forEach(({ group, subjects }) => splitDrugNames(group).forEach((name) => {
    counts.set(name, (counts.get(name) || 0) + subjects);
  }));
  return [...counts].map(([group, subjects]) => ({ group, subjects })).sort((a, b) => a.group.localeCompare(b.group));
};
export const expandDrugNames = (names, buckets) => {
  const selected = new Set(names);
  const matches = buckets.filter(({ group }) => splitDrugNames(group).some((name) => selected.has(name))).map(({ group }) => group);
  // [] means no filter to the API. Keep an unmatched term for an empty intersection.
  return matches.length ? matches : names;
};
export const cleanTherapyFacets = (search) => Object.fromEntries(
  Object.entries(search).filter(([key, value]) => /^(filterTherapyCountBy|therapyCountBy)/.test(key) && Array.isArray(value))
    .map(([key, value]) => [key, value.filter(({ group }) => group != null && String(group).trim() !== '')]),
);
export const responseTone = (value) => ({
  'Complete Response': 'positive', 'Partial Response': 'positive',
  'Stable Disease': 'intermediate', 'Less than Partial Response': 'intermediate',
  'Progressive Disease': 'negative',
}[value]);
