import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import { MemoryRouter } from 'react-router-dom';
import { useApolloClient } from '@apollo/client';
import Tabs from './TabsView';
import { tabContainers } from '../../../bento/dashboardTabData';

jest.setTimeout(20000);

jest.mock('@apollo/client', () => ({
  ...jest.requireActual('@apollo/client'),
  useApolloClient: jest.fn(),
}));
jest.mock('../../../utils/graphqlClient', () => ({ client: { query: jest.fn() } }));
// Exercise the real Therapies table and tab controls without loading other tables.
jest.mock('./TabPanel', () => () => null);
jest.mock('../components/dashboard-tabs-store', () => {
  const React = require('react');
  return () => {
    const [currentTab, changeCurrentTab] = React.useState(0);
    return [{ currentTab }, { changeCurrentTab }];
  };
});

const client = { query: jest.fn() };
const store = createStore(() => ({ cartReducer: { filesId: [] } }));
const dashboardStats = Object.fromEntries(tabContainers.map((tab) => [tab.count, 60]));
const view = (activeFilters = {}) => (
  <Provider store={store}>
    <MemoryRouter>
      <Tabs activeFilters={activeFilters} dashboardStats={dashboardStats} />
    </MemoryRouter>
  </Provider>
);
const openTab = (name) => fireEvent.click(screen.getByRole('tab', { name: new RegExp(`^${name}`) }));
const rows = () => screen.getAllByRole('checkbox', { name: 'Select this row' });

beforeEach(() => {
  client.query.mockReset().mockImplementation(({ variables: { offset = 0, first = 10 } }) => Promise.resolve({
    data: { therapyOverview: Array.from({ length: Math.min(first, 60 - offset) }, (_, index) => ({
      participant_id: `test-participant-${offset + index}`,
      therapy_name: 'Test therapy', course_number: offset + index + 1,
      therapy_category: 'Targeted', therapy_dose: 10, therapy_dose_units: 'mg',
      therapy_frequency: 'Daily', current_response_to_therapy: 'Stable Disease',
      best_response_to_therapy: 'Stable Disease', dose_records: 1,
    })) },
  }));
  useApolloClient.mockReturnValue(client);
});

it('retains therapy selection, pagination, sorting and columns when switching tabs', async () => {
  const { container } = render(view());
  expect(client.query).not.toHaveBeenCalled();
  openTab('Therapies');
  await waitFor(() => expect(rows()).toHaveLength(10));

  fireEvent.mouseDown(container.querySelector('[aria-haspopup="listbox"]'));
  fireEvent.click(screen.getByRole('option', { name: '25' }));
  await waitFor(() => expect(rows()).toHaveLength(25));
  fireEvent.click(container.querySelector('th.course_number [role="button"]'));
  await waitFor(() => expect(rows()).toHaveLength(25));
  fireEvent.click(container.querySelector('th.course_number [role="button"]'));
  await waitFor(() => expect(rows()).toHaveLength(25));
  fireEvent.click(screen.getAllByTitle('Next page')[0]);
  await screen.findAllByText('26-50 of 60');
  await waitFor(() => expect(rows()).toHaveLength(25));

  fireEvent.click(screen.getByRole('button', { name: 'View Columns' }));
  const frequency = Array.from(document.querySelectorAll('.viewColumnListItem'))
    .find((item) => item.textContent === 'Frequency');
  fireEvent.click(frequency.querySelector('input'));
  fireEvent.click(document.querySelector('.closeIcon'));
  expect(container.querySelector('th.therapy_frequency')).toBeNull();
  fireEvent.click(container.querySelector('thead input[type="checkbox"]'));
  expect(screen.getByText('25 row(s) selected')).toBeInTheDocument();
  expect(rows().every((row) => row.checked)).toBe(true);

  const requestCount = client.query.mock.calls.length;
  openTab('Participants');
  expect(screen.queryByText('25 row(s) selected')).not.toBeInTheDocument();
  expect(client.query).toHaveBeenCalledTimes(requestCount);
  openTab('Therapies');
  await screen.findByText('25 row(s) selected');
  await waitFor(() => expect(rows()).toHaveLength(25));
  expect(rows().every((row) => row.checked)).toBe(true);
  expect(screen.getAllByText('26-50 of 60')).toHaveLength(2);
  expect(container.querySelector('th.therapy_frequency')).toBeNull();
  expect(client.query.mock.calls[client.query.mock.calls.length - 1][0].variables).toMatchObject({
    first: 25, offset: 25, order_by: 'course_number', sort_direction: 'desc',
  });
  expect(screen.getByRole('button', { name: 'Add Files for Selected Therapies' })).toBeEnabled();
  fireEvent.click(container.querySelector('thead input[type="checkbox"]'));
  expect(screen.queryByText('25 row(s) selected')).not.toBeInTheDocument();
  expect(rows().every((row) => !row.checked)).toBe(true);
});

it('keeps the existing filter-change reset and waits to load an inactive therapy tab', async () => {
  const { rerender } = render(view({ study_short_name: ['study-a'] }));
  openTab('Therapies');
  await waitFor(() => expect(rows()).toHaveLength(10));
  fireEvent.click(rows()[0]);
  expect(screen.getByText('1 row(s) selected')).toBeInTheDocument();
  openTab('Participants');
  const requestCount = client.query.mock.calls.length;
  rerender(view({ study_short_name: ['study-b'] }));
  expect(client.query).toHaveBeenCalledTimes(requestCount);
  openTab('Therapies');
  await waitFor(() => expect(rows()).toHaveLength(10));
  expect(screen.queryByText('1 row(s) selected')).not.toBeInTheDocument();
  expect(rows().every((row) => !row.checked)).toBe(true);
  expect(client.query.mock.calls[client.query.mock.calls.length - 1][0].variables).toMatchObject({
    study_short_name: ['study-b'], first: 10, offset: 0,
  });
});
