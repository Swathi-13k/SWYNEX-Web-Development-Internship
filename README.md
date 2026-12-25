# Service Booking Website

## 1. Project Overview
This project is a responsive service booking website developed as part of the SWYNEX Technologies Web Development Internship.

The website displays fictional services with their service ID, duration, price, and available time slot.

## 2. Technologies Used
- HTML5
- CSS3
- JavaScript
- CSV for service data
- Visual Studio Code
- Google Chrome
- Live Server extension

## 3. Project Files
- `index.html` – Website structure.
- `style.css` – Website styling and responsive layout.
- `script.js` – Loads, validates, and displays service data.
- `data/practice-data.csv` – Original input dataset.
- `data/working-services.csv` – Separate working copy of the dataset.
- `data/validation-template.csv` – Validation test results.
- `evidence/` – Screenshots of validation tests.

## 4. Dataset Information
The dataset contains 24 fictional service records.

| Field | Description |
|---|---|
| service_id | Unique service identifier |
| name | Service name |
| duration_min | Service duration in minutes |
| price | Numeric price; currency not specified |
| available_slot | Available time slot |

The separate data dictionary file was not supplied. Field definitions were taken from the provided Dataset Guide.

## 5. Assumptions and Validation
- Service ID and name must not be empty.
- Duration must be a positive whole number.
- Price must be a non-negative number.
- Available slot must not be empty.
- Time values such as `9:00` are displayed as `09:00`.
- Invalid service records are excluded from the displayed service cards.

## 6. Setup and Execution
1. Open the project folder in Visual Studio Code.
2. Open `index.html`.
3. Right-click and select Open with Live Server.
4. The website loads service records from `data/working-services.csv`.

## 7. Validation Results
Three test cases were performed:
- Normal input: 24 valid service cards displayed.
- Empty input: No services available message displayed.
- Constraint violation: A zero-minute duration record was rejected.

Screenshots are available in the `evidence` folder. The temporary invalid test record was removed after testing.

## 8. Limitations
- This is a front-end practice project.
- No backend or database is connected.
- Actual service bookings and payments are not implemented.
- The website uses fictional sample data.
- The CSV reader expects simple comma-separated values without embedded commas in fields.

## 9. Conclusion
The project demonstrates responsive webpage development, CSV data loading, basic input validation, and documentation using HTML, CSS, and JavaScript.