import { sortType, InputTypes } from '@bento-core/facet-filter';
import { DEFAULT_VALUE, ENABLE_LOCAL_FIND } from './siteWideConfig';

const CASES = 'Filter by Participants';
const THERAPIES = 'Filter by Therapies';
const SAMPLES = 'Filter by Biospecimens';
const FILES = 'Filter by Data Files';
const GROUP = 'group';
const COUNT = 'subjects';

// --------------- Facet resetIcon link configuration --------------
// Ideal size for resetIcon is 16x16 px
export const resetIcon = {
  src: 'https://raw.githubusercontent.com/CBIIT/datacommons-assets/main/bento/images/icons/svgs/Clear-icon.svg',
  alt: 'Reset icon',
  size: '12 px',
};

// --------------- Dashboard Sidebar Sections styling --------------
export const facetSectionVariables = {
  'Filter by Participants': {
    isExpanded: true,
    hasSearch: ENABLE_LOCAL_FIND,
    hasArrowDropDownIcon: false,
  },
  'Filter by Therapies': { isExpanded: true },
  'Filter by Biospecimens': {
    isExpanded: true,
  },
  'Filter by Data Files': {
    isExpanded: true,
  },
};

export const facetsConfig = [
    {
    section: CASES,
    label: 'Study',
    apiPath: 'participantCountByStudyShortName',
    apiForFiltering: 'filterParticipantCountByStudyShortName',
    datafield: 'study_short_name',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: CASES,
    label: 'Diagnosis',
    apiPath: 'participantCountByCtepDiseaseTerm',
    apiForFiltering: 'filterParticipantCountByCtepDiseaseTerm',
    datafield: 'ctep_disease_term',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    facetClasses: {
      border: '10px solid red'
    },
    defaultValue: DEFAULT_VALUE,
  },
  // {
  //   section: CASES,
  //   label: 'Disease Stage',
  //   apiPath: 'participantCountByStageOfDisease',
  //   apiForFiltering: 'filterParticipantCountByStageOfDisease',
  //   datafield: 'stage_of_disease',
  //   field: GROUP,
  //   count: COUNT,
  //   type: InputTypes.CHECKBOX,
  //   sort_type: sortType.ALPHABET,
  //   show: true,
  //   defaultValue: DEFAULT_VALUE,
  // },
  // {
  //   section: CASES,
  //   label: 'Tumor Grade',
  //   apiPath: 'participantCountByTumorGrade',
  //   apiForFiltering: 'filterParticipantCountByTumorGrade',
  //   datafield: 'tumor_grade',
  //   field: GROUP,
  //   count: COUNT,
  //   type: InputTypes.CHECKBOX,
  //   sort_type: sortType.ALPHABET,
  //   show: true,
  //   defaultValue: DEFAULT_VALUE,
  // },
  {
    section: CASES,
    label: 'Sex',
    apiPath: 'participantCountBySex',
    apiForFiltering: 'filterParticipantCountBySex',
    datafield: 'sex',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.RANGE,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: CASES,
    label: 'Race',
    apiPath: 'participantCountByRace',
    apiForFiltering: 'filterParticipantCountByRace',
    datafield: 'race',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: CASES,
    label: 'Ethnicity',
    apiPath: 'participantCountByEthnicity',
    apiForFiltering: 'filterParticipantCountByEthnicity',
    datafield: 'ethnicity',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: CASES,
    label: 'Carcinogen Exposure',
    apiPath: 'participantCountByCarcinogenExposure',
    apiForFiltering: 'filterParticipantCountByCarcinogenExposure',
    datafield: 'carcinogen_exposure',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: THERAPIES,
    label: 'Therapy',
    apiPath: 'therapyCountByTherapy',
    apiForFiltering: 'filterTherapyCountByTherapy',
    datafield: 'therapy_string',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,

    displayFacetCount: true,
  },
  {
    section: THERAPIES,
    label: 'Therapy Type',
    apiPath: 'therapyCountByTherapyType',
    apiForFiltering: 'filterTherapyCountByTherapyType',
    datafield: 'therapy_type',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
    displayFacetCount: true,
  },
  {
    section: THERAPIES,
    label: 'Therapy Category',
    apiPath: 'therapyCountByTherapyCategory',
    apiForFiltering: 'filterTherapyCountByTherapyCategory',
    datafield: 'therapy_category',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
    displayFacetCount: true,
  },
  {
    section: THERAPIES,
    label: 'Best Response',
    apiPath: 'therapyCountByBestResponseToTherapy',
    apiForFiltering: 'filterTherapyCountByBestResponseToTherapy',
    datafield: 'best_response_to_therapy',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
    displayFacetCount: true,
  },
  {
    section: SAMPLES,
    label: 'Anatomical Collection Site',
    apiPath: 'specimenCountByAnatomicalCollectionSite',
    apiForFiltering: 'filterSpecimenCountByAnatomicalCollectionSite',
    datafield: 'anatomical_collection_site',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: SAMPLES,
    label: 'Tissue Category',
    apiPath: 'specimenCountByTissueCategory',
    apiForFiltering: 'filterSpecimenCountByTissueCategory',
    datafield: 'tissue_category',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: SAMPLES,
    label: 'Collection Timepoint',
    apiPath: 'participantCountByAssessmentTimepoint',
    apiForFiltering: 'filterParticipantCountByAssessmentTimepoint',
    datafield: 'assessment_timepoint',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: FILES,
    label: 'File Type',
    apiPath: 'dataFileCountByDataFileType',
    apiForFiltering: 'filterDataFileCountByDataFileType',
    datafield: 'data_file_type',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
  {
    section: FILES,
    label: 'File Format',
    apiPath: 'dataFileCountByDataFileFormat',
    apiForFiltering: 'filterDataFileCountByDataFileFormat',
    datafield: 'data_file_format',
    field: GROUP,
    count: COUNT,
    type: InputTypes.CHECKBOX,
    sort_type: sortType.ALPHABET,
    show: true,
    defaultValue: DEFAULT_VALUE,
  },
];

// --------------- Dashboard Widgets configuration --------------
// Sunburst chart color scheme
export const SUNBURST_COLORS_LEVEL_1 = [
  '#0A8B8B',
  '#6AC6B6',
  '#C33B27',
  '#FDB915',
  '#381F5F',
  '#007EA5',
  '#8B5996',
];

export const SUNBURST_COLORS_LEVEL_2 = [
  '#8B5996',
  '#6AC6B6',
  '#007EA5',
  '#C33B27',
  '#FDB915',
  '#381F5F',
  '#007EA5',
  '#0A8B8B',
];

// A maximum of 6 widgets are allowed
// for donuts only the following are required: type, title, dataName
//
// type: 'sunburst' | 'donut'
// title: string
// dataName: string
// datatable_level1_field: string
// datatable_level1_colors: string[]
// datatable_level2_field: string
// datatable_level2_colors: string[]
// sliceTitle: string (optional)
export const widgetConfig = [
  {
    type: 'donut',
    title: 'Diagnosis',
    sliceTitle: "Participants",
    dataName: 'participantCountByCtepDiseaseTerm',
  },
  {
    type: 'donut',
    title: 'Sex',
    sliceTitle: "Participants",
    dataName: 'participantCountBySex',
  },
  {
    type: 'donut',
    title: 'Race',
    sliceTitle: "Participants",
    dataName: 'participantCountByRace',
  },
  {
    type: 'donut',
    title: 'Therapy',
    sliceTitle: "Participants",
    dataName: 'participantCountByTherapy',
  },
  {
    type: 'sunburst',
    title: 'Biospecimens & Timepoints',
    sliceTitle: "Biospecimens",
    dataName: 'timepointsAndBiospecimensTypes',
    datatable_level1_field: 'program',
    datatable_level1_colors: SUNBURST_COLORS_LEVEL_1,
    datatable_level2_field: 'arm',
    datatable_level2_colors: SUNBURST_COLORS_LEVEL_2,
    resetSunburstOnMouseOut: true, // Reset emphasis on mouse out
  },
  {
    type: 'donut',
    title: 'Files',
    sliceTitle: "Files",
    dataName: 'dataFileCountByDataFileType',
  },
];
