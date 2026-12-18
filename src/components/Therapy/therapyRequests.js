import { GET_THERAPIES_QUERY } from '../../bento/therapyData';
import { GET_FILE_IDS_FOR_SELECTED_PARTICIPANTS, defaultFilters } from '../../bento/dashboardTabData';

// The current API uses an OpenSearch result window. Refuse a potentially truncated
// export/cart action instead of silently processing only the first window.
const RESULT_WINDOW = 10000;
export const getAllTherapyRows = async (client, variables) => {
  const { data } = await client.query({
    query: GET_THERAPIES_QUERY,
    variables: { ...variables, offset: 0, first: RESULT_WINDOW },
    fetchPolicy: 'no-cache',
  });
  const rows = data?.therapyOverview;
  if (!Array.isArray(rows)) throw new Error('The therapy response did not contain rows.');
  if (rows.length >= RESULT_WINDOW) throw new Error('This result is too large to download or add in one action. Narrow your filters and try again.');
  return rows;
};
export const getTherapyParticipantFiles = async (client, participantIds, filters = {}) => {
  const ids = [...new Set(participantIds.filter(Boolean))];
  if (!ids.length) return [];
  // Therapy filters select participants first. File constraints are then applied
  // using the same file association scope as the Participants tab.
  const { therapy_name, therapy_string, therapy_type, therapy_category, best_response_to_therapy,
    current_response_to_therapy, ...fileFilters } = filters;
  const files = new Set();
  for (let index = 0; index < ids.length; index += 200) {
    const { data } = await client.query({
      query: GET_FILE_IDS_FOR_SELECTED_PARTICIPANTS,
      variables: { ...fileFilters, ...defaultFilters.files,
        participant_id: ids.slice(index, index + 200), first: RESULT_WINDOW, offset: 0 },
      fetchPolicy: 'no-cache',
    });
    const rows = data?.participant_data_files;
    if (!Array.isArray(rows)) throw new Error('The file response did not contain files.');
    if (rows.length >= RESULT_WINDOW) throw new Error('Too many associated files. Select fewer therapies and try again.');
    rows.forEach((row) => { if (row.data_file_uuid) files.add(row.data_file_uuid); });
  }
  return [...files];
};
