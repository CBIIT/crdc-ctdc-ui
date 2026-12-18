import { getAllTherapyRows, getTherapyParticipantFiles } from './therapyRequests';

describe('Therapy file actions', () => {
  it('does not turn an empty participant selection into an unfiltered request', async () => {
    const client = { query: jest.fn() };
    expect(await getTherapyParticipantFiles(client, [])).toEqual([]);
    expect(client.query).not.toHaveBeenCalled();
  });
  it('deduplicates participants and UUIDs while preserving file constraints', async () => {
    const client = { query: jest.fn().mockResolvedValue({ data: { participant_data_files: [{data_file_uuid:'f1'}, {data_file_uuid:'f1'}, {data_file_uuid:'f2'}] } }) };
    expect(await getTherapyParticipantFiles(client, ['P1','P1'], { therapy_name: ['A'], best_response_to_therapy: ['Complete Response'], data_file_format: ['bam'] })).toEqual(['f1','f2']);
    expect(client.query.mock.calls[0][0].variables).toMatchObject({ participant_id:['P1'], association:['biospecimen','participant'], data_file_format:['bam'] });
    expect(client.query.mock.calls[0][0].variables.therapy_name).toBeUndefined();
  });
  it('rejects potentially truncated downloads rather than exporting a partial result', async () => {
    const client = { query: jest.fn().mockResolvedValue({ data: { therapyOverview: Array(10000).fill({participant_id:'P1'}) } }) };
    await expect(getAllTherapyRows(client, {})).rejects.toThrow('too large');
  });
});
