# Task 4 - Test and Deploy

## Project Overview
This project is a simulated Service Booking Website developed using HTML, CSS and JavaScript.

The website displays available services and allows users to select a service, enter their name and book an available slot.

## Tools Used
- Visual Studio Code
- HTML
- CSS
- JavaScript
- Google Chrome
- Live Server extension

## Input Files
The input folder contains:

- practice-data.csv - Contains 24 synthetic service records.
- data-dictionary.csv - Explains the fields used in the practice data.
- mock-input.json - Contains 24 synthetic service records in JSON format.

The website loads service information from practice-data.csv using a local mock API.

## Project Setup
1. Open the Task 4 folder in Visual Studio Code.
2. Open the output folder.
3. Right-click index.html.
4. Select Open with Live Server.
5. The website loads the service information from the input folder.

## Testing Performed

| Test ID | Test Case | Result |
|---|---|---|
| T01 | Mobile responsiveness | PASS |
| T02 | Keyboard navigation | PASS |
| T03 | Failed data request | PASS |
| T04 | Normal booking | PASS |
| T05 | Missing name | PASS |
| T06 | Invalid slot | PASS |

All six tests were performed locally. Screenshots are available in the evidence folder.

## Assumptions and Decisions
- All service records and booking details used for testing are fictional.
- The supplied practice data was used without introducing real customer information.
- The website uses a local mock API to load service data.
- The Task 3 website files were copied into the Task 4 output folder for testing.
- An unavailable CSV file was used to test the failed-request response.

## Limitations
- This is a simulated booking website, not a production application.
- No real database or backend server is connected.
- Bookings are not saved to a permanent database.
- No online payment feature is available.
- Testing was performed locally in Google Chrome.

## Conclusion
The Service Booking Website was tested for mobile responsiveness, keyboard navigation, failed data requests, normal bookings, missing inputs and invalid slots.

The observed results are recorded in the validation folder, and screenshots are provided as evidence.