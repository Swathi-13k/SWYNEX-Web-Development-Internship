# Task 2 – Service Booking Form

## Project Description
This project is a responsive Service Booking Form developed as part of the SWYNEX Web Development Internship.

Users can select a service, view its details, enter their name and email address, and submit a booking.

## Technologies Used
- HTML
- CSS
- JavaScript
- JSON
- Visual Studio Code
- Live Server

## Project Files
- `index.html` – Booking form structure.
- `style.css` – Styling and responsive layout.
- `script.js` – Service loading and form validation.
- `services.json` – Synthetic sample service data.
- `validation-report.csv` – Test cases and results.
- `evidence/` – Screenshots of validation tests.

## Setup Instructions
1. Download or clone the project repository.
2. Open the `Task-2` folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Select a service and enter the required details.
7. Submit the form to see the booking confirmation or validation errors.

## Validation and Testing
The following test cases were performed:

- T01 – Normal input: Valid booking displays a confirmation.
- T02 – Missing or empty input: Required fields display error messages.
- T03 – Constraint violation: Invalid email addresses are rejected.

Test results and screenshots are available in `validation-report.csv` and the `evidence` folder.

## Assumptions
- The service data is synthetic sample data provided for practice.
- Each service has a predefined available slot.
- Name and email address are required to submit a booking.

## Limitations
- This is a front-end demonstration project.
- No backend or database is connected.
- Booking details are not permanently stored.
- No real email or booking confirmation is sent.
- Service availability is based on the supplied sample JSON data.

## Conclusion
The project demonstrates a responsive booking form with dynamic service details, input validation, actionable error messages, and booking confirmation.
