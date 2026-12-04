# Test Cases for https://testautomationpractice.blogspot.com/

## Scope
This document covers the main interactive elements and content areas on the Automation Testing Practice page:
- Data Entry Form
- Upload Files
- Static and Dynamic Tables
- Tabs
- Dynamic Button
- Alerts and Popups
- Mouse Hover
- Double Click
- Drag and Drop
- Slider
- Scrolling DropDown
- Labels and Links
- Form sections
- Footer and Shadow DOM

## Assumptions
- The page is accessible in a desktop browser.
- External links may navigate away from the site.
- Some sections such as dynamic table, pagination table, SVG, and Shadow DOM may require browser-specific handling in automation.

## Test Cases

| TC ID | Area | Test Case | Steps | Expected Result |
|---|---|---|---|---|
| TAP-001 | Page load | Verify homepage loads successfully | Open the URL | Page loads without errors and main headings/sections are visible |
| TAP-002 | Page content | Verify all major sections are present | Check headings for Data Entry Form, Upload Files, tables, alerts, drag and drop, slider, and footer links | All expected sections are displayed |
| TAP-003 | Form | Verify Name field is visible and editable | Locate Name input and click/type text | Name field accepts input |
| TAP-004 | Form | Verify Email field is visible and editable | Locate Email input and type a valid email | Email field accepts input |
| TAP-005 | Form | Verify Phone field is visible and editable | Locate Phone input and type numeric text | Phone field accepts input |
| TAP-006 | Form | Verify Address field is visible and editable | Enter multiline or sample address text | Address field accepts input |
| TAP-007 | Form | Verify gender radio buttons work | Select Male, then Female | Only one gender option remains selected at a time |
| TAP-008 | Form | Verify day checkboxes work | Select multiple day checkboxes | Multiple selections are allowed |
| TAP-009 | Form | Verify Country dropdown opens and allows selection | Open Country select and choose a valid option | Selected country is shown in the field |
| TAP-010 | Form | Verify Colors dropdown opens and allows selection | Open Colors select and choose a valid option | Selected color is shown in the field |
| TAP-011 | Form | Verify Sorted List dropdown options are accessible | Open Sorted List select | Options are visible and selectable in sorted order |
| TAP-012 | Form | Verify form accepts valid text input lengths | Enter typical valid values in text fields | Values are accepted without truncation or validation errors |
| TAP-013 | Date Picker | Verify Date Picker 1 accepts a date in mm/dd/yyyy format | Select or type a valid date | Date is accepted and displayed correctly |
| TAP-014 | Date Picker | Verify Date Picker 2 accepts a date in dd/mm/yyyy format | Select or type a valid date | Date is accepted and displayed correctly |
| TAP-015 | Date Picker | Verify Date Picker 3 start and end dates can be set | Enter start date and end date | Both dates are accepted and displayed correctly |
| TAP-016 | Date Picker | Verify invalid date format is rejected or handled | Enter an invalid date format | Invalid input is prevented, corrected, or clearly flagged |
| TAP-017 | Date Picker | Verify date range submission works | Enter start and end dates and click Submit | Date range is submitted successfully or proper validation is shown |
| TAP-018 | Upload | Verify single file upload control is visible | Locate upload input for single file | File input is visible and enabled |
| TAP-019 | Upload | Verify single file can be selected and uploaded | Choose a valid file and click Upload Single File | File uploads successfully |
| TAP-020 | Upload | Verify multiple file upload control is visible | Locate upload input for multiple files | File input is visible and enabled |
| TAP-021 | Upload | Verify multiple files can be selected and uploaded | Choose multiple valid files and click Upload Multiple Files | Files upload successfully |
| TAP-022 | Upload | Verify invalid file path or unsupported type is handled | Attempt unsupported file or invalid selection | Appropriate error or rejection occurs |
| TAP-023 | Static Table | Verify static web table headers are correct | Check column headers | Headers match BookName, Author, Subject, Price |
| TAP-024 | Static Table | Verify static table row count | Count visible data rows | Expected rows are present |
| TAP-025 | Static Table | Verify table data values are correct | Compare sample row values | Data matches expected values |
| TAP-026 | Static Table | Verify sorting/filtering behavior if present | Interact with any table control | Table updates correctly if features exist |
| TAP-027 | Dynamic Table | Verify dynamic table loads | Scroll or inspect dynamic table section | Table data appears and is readable |
| TAP-028 | Pagination Table | Verify pagination table loads | Navigate to pagination section | Table displays records and pagination controls |
| TAP-029 | Pagination Table | Verify next page navigation works | Click next page control | Table changes to the next set of rows |
| TAP-030 | Tabs | Verify tab navigation works | Click each tab option | Correct content appears for the selected tab |
| TAP-031 | Tabs | Verify tab content changes on selection | Switch between tabs | Displayed content updates correctly |
| TAP-032 | Dynamic Button | Verify START button is visible and clickable | Locate START and click it | Button responds and expected state change occurs |
| TAP-033 | Dynamic Button | Verify dynamic button loading behavior | Click START and observe | Button appears/changes according to page behavior |
| TAP-034 | Alerts | Verify simple alert appears | Click Simple Alert | Browser alert opens with expected message |
| TAP-035 | Alerts | Verify confirmation alert accepts OK | Click Confirmation Alert and choose OK | Alert closes and confirmation behavior is shown |
| TAP-036 | Alerts | Verify confirmation alert accepts Cancel | Click Confirmation Alert and choose Cancel | Alert closes and cancel behavior is shown |
| TAP-037 | Alerts | Verify prompt alert accepts text input | Click Prompt Alert, enter text, and submit | Prompt accepts input and displays it correctly |
| TAP-038 | New Tab | Verify new tab opens correctly | Click New Tab | A new browser tab/window opens with expected content |
| TAP-039 | Popup Windows | Verify popup window opens correctly | Click Popup Windows | Popup window opens with expected behavior |
| TAP-040 | Mouse Hover | Verify hover menu appears | Hover over Point Me | Dropdown menu becomes visible |
| TAP-041 | Mouse Hover | Verify hover menu links are clickable | Hover and click Mobile or Laptops | Corresponding submenu item is selectable |
| TAP-042 | Double Click | Verify copy text action works | Enter text in Field1 and double click Copy Text | Field2 is populated with Field1 value |
| TAP-043 | Double Click | Verify double click without input is handled | Double click Copy Text with empty Field1 | Field2 stays empty or validation is shown |
| TAP-044 | Drag and Drop | Verify draggable element can be moved to target | Drag source to Drop here | Source is dropped into target successfully |
| TAP-045 | Slider | Verify slider is visible and movable | Drag the slider handle | Slider value changes accordingly |
| TAP-046 | Slider | Verify slider updates within expected bounds | Move slider to minimum and maximum positions | Slider stays within valid range |
| TAP-047 | Scrolling Dropdown | Verify scrolling dropdown is usable | Open dropdown and scroll through options | Options are visible and selectable |
| TAP-048 | Scrolling Dropdown | Verify item selection updates field | Select an item from dropdown | Field shows selected item |
| TAP-049 | Labels | Verify mobile labels display correctly | Inspect Samsung, Real Me, and Moto labels | Labels are visible and readable |
| TAP-050 | Links | Verify laptop links navigate correctly | Click Apple, Lenovo, and Dell links | Links open the correct destination URLs |
| TAP-051 | Broken Links | Verify broken link section is present | Inspect error code links | Broken links are listed on the page |
| TAP-052 | Broken Links | Verify broken links return expected HTTP status | Open each broken link URL | Response status matches the listed error code |
| TAP-053 | Form Section 1 | Verify section 1 input and submit work | Enter text in Section 1 and click Submit | Input is accepted and submission is handled |
| TAP-054 | Form Section 2 | Verify section 2 input and submit work | Enter text in Section 2 and click Submit | Input is accepted and submission is handled |
| TAP-055 | Form Section 3 | Verify section 3 input and submit work | Enter text in Section 3 and click Submit | Input is accepted and submission is handled |
| TAP-056 | Footer | Verify footer links are visible | Inspect Home, Hidden Elements & AJAX, Download Files | Footer links are present and clickable |
| TAP-057 | Shadow DOM | Verify Shadow DOM section is accessible | Inspect ShadowDOM area and interact with element inside | Shadow DOM content is visible or reachable through automation |
| TAP-058 | Responsiveness | Verify page layout on smaller screens | Open page in a narrow viewport | Content remains usable without major overlap or clipping |
| TAP-059 | Validation | Verify required fields behavior if applicable | Submit form with missing mandatory values | Validation message or prevention occurs |
| TAP-060 | Accessibility | Verify keyboard navigation works on controls | Use Tab/Shift+Tab and Enter/Space | Focus moves logically and controls are operable |

## Suggested Automation Priority
1. Page load, form controls, and uploads
2. Alerts, tabs, hover, drag and drop, double click
3. Tables, links, slider, and date pickers
4. Shadow DOM and browser-specific edge cases

