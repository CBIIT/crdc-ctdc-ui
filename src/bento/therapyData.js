import gql from 'graphql-tag';

export const GET_THERAPIES_QUERY = gql`
query therapyRows(
  $participant_id: [String]
  $study_short_name: [String]
  $ctep_disease_term: [String]
  $stage_of_disease: [String]
  $tumor_grade: [String]
  $sex: [String]
  $race: [String]
  $ethnicity: [String]
  $carcinogen_exposure: [String]
  $therapy_name: [String]
  $therapy_type: [String]
  $therapy_category: [String]
  $best_response_to_therapy: [String]
  $anatomical_collection_site: [String]
  $tissue_category: [String]
  $assessment_timepoint: [String]
  $data_file_type: [String]
  $data_file_format: [String]
  $first: Int = 10, $offset: Int = 0,
  $order_by: String = "participant_id", $sort_direction: String = "asc"
) {
  therapyOverview(
    participant_id: $participant_id
    study_short_name: $study_short_name
    ctep_disease_term: $ctep_disease_term
    stage_of_disease: $stage_of_disease
    tumor_grade: $tumor_grade
    sex: $sex
    race: $race
    ethnicity: $ethnicity
    carcinogen_exposure: $carcinogen_exposure
    therapy_name: $therapy_name
    therapy_type: $therapy_type
    therapy_category: $therapy_category
    best_response_to_therapy: $best_response_to_therapy
    anatomical_collection_site: $anatomical_collection_site
    tissue_category: $tissue_category
    assessment_timepoint: $assessment_timepoint
    data_file_type: $data_file_type
    data_file_format: $data_file_format
    first: $first, offset: $offset, order_by: $order_by, sort_direction: $sort_direction
  ) {
    participant_id course_number therapy_name therapy_type therapy_category
    therapy_dose therapy_dose_units therapy_frequency
    current_response_to_therapy best_response_to_therapy dose_records therapy_record_id
  }
}`;
