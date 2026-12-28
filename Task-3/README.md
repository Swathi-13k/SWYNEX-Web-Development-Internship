# Task 3 – Mock API Integration

## Project Overview
This project is a simulated Service Booking Website. It integrates mock API functions to load service details and process bookings.

## Technologies Used
- HTML
- CSS
- JavaScript
- CSV practice data
- Visual Studio Code
- Live Server extension

## Project Structure
- `input/` – Original practice data and data dictionary.
- `output/` – Website files and mock API implementation.
- `validation/` – Validation test results.
- `evidence/` – Screenshots of test results.
- `README.md` – Project documentation.

## API Integration
Two simulated API endpoints are implemented in `mock-api.js`:

1. **GET Services:** Loads service records from `practice-data.csv`.
2. **POST Booking:** Validates booking details and returns a synthetic booking confirmation.

Loading delays are added to demonstrate loading states.

## Setup Instructions
1. Open the Task 3 folder in Visual Studio Code.
2. Install and enable the Live Server extension.
3. Right-click `output/index.html`.
4. Select **Open with Live Server**.
5. The website loads service information from `input/practice-data.csv`.

## Validation Results
Three test cases were performed:

- T01 – Normal booking: PASS.
- T02 – Missing name: PASS.
- T03 – Invalid slot: PASS.

Screenshots are saved in the `evidence/` folder. Detailed results are available in `validation/validation-template.csv`.

## Assumptions and Decisions
- All practice records are synthetic.
- Original service IDs and values are preserved.
- Service IDs and available slots are treated as text.
- Loading delays are simulated using JavaScript.
- The booking confirmation is generated locally.

## Limitations
- These are simulated API functions, not a real backend server.
- Bookings are not stored permanently.
- No real payment or customer information is processed.
- The CSV parser expects simple comma-separated or tab-separated records.

## Conclusion
The website successfully loads 24 synthetic services, displays loading states, validates booking inputs, and generates booking confirmations through simulated API functions.