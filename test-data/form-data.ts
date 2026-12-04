import path from 'path';
import type { ContactDetails, DayName } from '../pages/automation-practice/components/DataEntryForm';

export const MAJOR_SECTION_HEADINGS = [
  'Data Entry Form',
  'Upload Files',
  'Static Web Table',
  'Dynamic Web Table',
  'Pagination Web Table',
  'Tabs',
  'Dynamic Button',
  'Alerts & Popups',
  'Mouse Hover',
  'Double Click',
  'Drag and Drop',
  'Slider',
  'Scrolling DropDown',
  'Labels And Links',
  'Form',
] as const;

export const FORM_TEST_DATA = {
  singleFields: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '9876543210',
    multilineAddress: '123 Main Street\nApt 4B\nSpringfield, IL 62701',
  },
  validContactDetails: {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '9876543210',
    address: '42 Oak Avenue\nSuite 100',
  } satisfies ContactDetails,
  allDays: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ] as readonly DayName[],
  selectedDays: ['Monday', 'Wednesday', 'Friday'] as readonly DayName[],
  deselectedDay: 'Wednesday' as DayName,
  country: {
    label: 'India',
    value: 'india',
  },
  color: {
    label: 'Blue',
    value: 'blue',
  },
  sortedListOption: {
    label: 'Fox',
    value: 'fox',
  },
};

export const DATE_PICKER_TEST_DATA = {
  picker1Day: '15',
  picker1Pattern: /^(0[1-9]|1[0-2])\/15\/\d{4}$/,
  picker2Day: '20',
  picker2Pattern: /^20\/(0[1-9]|1[0-2])\/\d{4}$/,
  validRange: {
    start: '2026-01-10',
    end: '2026-01-20',
    expectedMessage: 'You selected a range of 10 days.',
  },
  invalidRange: {
    rawInvalidText: 'invalid-date',
    startAfterEnd: '2026-02-15',
    endBeforeStart: '2026-02-01',
    expectedError: 'End date must be after start date.',
  },
};

const filesDir = path.resolve(__dirname, 'files');

export const UPLOAD_TEST_DATA = {
  singleFile: {
    path: path.join(filesDir, 'sample-upload.txt'),
    name: 'sample-upload.txt',
    mimeType: 'text/plain',
  },
  multipleFiles: [
    {
      path: path.join(filesDir, 'sample-upload.txt'),
      name: 'sample-upload.txt',
    },
    {
      path: path.join(filesDir, 'sample-upload-2.txt'),
      name: 'sample-upload-2.txt',
    },
  ],
};
