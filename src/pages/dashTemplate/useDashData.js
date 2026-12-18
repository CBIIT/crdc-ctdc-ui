import { useEffect, useMemo, useState } from 'react';
import { useApolloClient } from '@apollo/client';
import { getFilters } from '@bento-core/facet-filter';
import { DASHBOARD_QUERY_NEW, THERAPY_QUERY } from '../../bento/dashboardTabData';
import { splitDrugBuckets, expandDrugNames, cleanTherapyFacets } from '../../utils/therapy';
import { ExploreResponseError, getExploreErrorMessage } from './exploreErrors';

export const buildParticipantIdFilter = (upload, autocomplete) => [...new Set([
  ...(upload || []).map((item) => item.subject_id),
  ...(autocomplete || []).map((item) => item.title),
])];

const useDashData = ({ filterState, localFindUpload, localFindAutocomplete }) => {
  const client = useApolloClient();
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState(null);
  const baseFilters = useMemo(() => {
    const { therapy_string = [], ...filters } = getFilters(filterState);
    return {
      ...filters,
      // therapy_string is the existing saved UI key for individual drug selections.
      therapy_name: filters.therapy_name || therapy_string,
      participant_id: buildParticipantIdFilter(localFindUpload, localFindAutocomplete),
    };
  }, [filterState, localFindUpload, localFindAutocomplete]);
  const requestKey = JSON.stringify(baseFilters);

  useEffect(() => {
    let active = true;
    setError(null);
    const load = async () => {
      let filters = baseFilters;
      if (baseFilters.therapy_name?.length) {
        // PR #214 indexes submitted names. Resolve individual drugs to the matching
        // submitted names, including combinations, without changing display names.
        const { data } = await client.query({
          query: THERAPY_QUERY, variables: { ...baseFilters, therapy_name: [] },
        });
        const buckets = data?.searchParticipants?.filterTherapyCountByTherapy;
        if (!Array.isArray(buckets)) throw new Error('Missing therapy filter values.');
        filters = { ...baseFilters, therapy_name: expandDrugNames(baseFilters.therapy_name, buckets) };
      }
      const { data } = await client.query({
        query: DASHBOARD_QUERY_NEW,
        variables: { ...filters, files_association: ['biospecimen', 'participant'], study_association: ['study'] },
      });
      const search = data?.searchParticipants;
      if (!search || !Array.isArray(search.therapyCountByTherapy)) {
        throw new ExploreResponseError('Missing therapy aggregations.', 'The Backend Service did not return the Therapy information needed to display Explore.');
      }
      if (active) setDashboard({ key: requestKey, filters, data: {
        ...search,
        ...cleanTherapyFacets(search),
        therapyCountByTherapy: splitDrugBuckets(search.therapyCountByTherapy),
        filterTherapyCountByTherapy: splitDrugBuckets(search.filterTherapyCountByTherapy),
        numberOfFiles: data.filesTabCount?.numberOfFiles ?? search.numberOfFiles,
        numberOfStudyFiles: data.studyFilesTabCount?.numberOfStudyFiles ?? search.numberOfStudyFiles,
      } });
    };
    load().catch((err) => {
      if (active) setError({ key: requestKey, message: getExploreErrorMessage(err) });
    });
    return () => { active = false; };
  }, [client, baseFilters, requestKey]);

  return {
    dashData: dashboard?.data,
    activeFilters: dashboard?.filters || baseFilters,
    loading: dashboard?.key !== requestKey,
    error: error?.key === requestKey ? error.message : null,
  };
};
export default useDashData;
