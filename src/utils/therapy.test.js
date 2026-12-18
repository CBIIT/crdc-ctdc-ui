import { formatTherapyRow, therapyRowKey, splitDrugBuckets, expandDrugNames, cleanTherapyFacets, responseTone } from './therapy';

describe('Therapy row and facet contract', () => {
  it('keeps combinations intact in a row and formats dose and missing values', () => {
    const row = formatTherapyRow({ participant_id: 'P1', therapy_name: 'A, B', therapy_dose: 0, therapy_dose_units: 'mg', dose_records: 2 });
    expect(row.therapy_name).toBe('A, B');
    expect(row.therapy_dose).toBe('0 mg');
    expect(row.course_number).toBe('Not Applicable');
    expect(row.therapy_frequency).toBe('N/A');
    expect(row.dose_records).toBe('2');
  });
  it('identifies separate doses for the same participant without depending on record-id ordering', () => {
    const row = { participant_id: 'P1', course_number: '1', therapy_name: 'A', therapy_dose: '10', therapy_record_id: ['r1','r2'] };
    expect(therapyRowKey(row)).not.toBe(therapyRowKey({ ...row, therapy_dose: '20' }));
    expect(therapyRowKey(row)).toBe(therapyRowKey({ ...row, therapy_record_id: ['r2','r1'] }));
  });
  it('counts rows per individual drug, including combinations, once per bucket', () => {
    expect(splitDrugBuckets([{ group: 'A, B, A', subjects: 2 }, { group: 'A', subjects: 3 }, { group: '', subjects: 9 }]))
      .toEqual([{ group: 'A', subjects: 5 }, { group: 'B', subjects: 2 }]);
  });
  it('matches a selected drug inside any submitted combination', () => {
    const buckets = [{group: 'A'}, {group: 'A, B, C'}, {group: 'B'}];
    expect(expandDrugNames(['A'], buckets)).toEqual(['A', 'A, B, C']);
    expect(expandDrugNames(['Absent'], buckets)).toEqual(['Absent']);
  });
  it('excludes blank facet buckets and highlights only the specified responses', () => {
    expect(cleanTherapyFacets({ therapyCountByTherapyType: [{group: ''}, {group: ' '}, {group: null}, {group: 'Type'}] }))
      .toEqual({ therapyCountByTherapyType: [{group: 'Type'}] });
    expect(responseTone('Partial Response')).toBe('positive');
    expect(responseTone('Less than Partial Response')).toBe('intermediate');
    expect(responseTone('Progressive Disease')).toBe('negative');
    expect(responseTone('Unknown')).toBeUndefined();
  });
});
