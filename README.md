# SWYNEX-Task-01
Responsive Service Pages - SWYNEX Web Development Internship Task 01

# ServiceHub – SWYNEX Internship Task 01

## 1. Project Overview

ServiceHub is a responsive service listing website developed as part of SWYNEX Web Development Internship Task 01.

The website displays service information from a JSON file and allows users to search, filter, view service details, and validate service information.

## 2. Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Python HTTP Server
- GitHub Codespaces

## 3. Project Structure

```text
SWYNEX-Task-01/
│
├── index.html
├── service-details.html
├── validation.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── data/
    └── mock-input.json
```

## 4. Features

- Responsive service listing page.
- Search services by name or service ID.
- Filter services by available time slot.
- View individual service details.
- Validate service ID, name, duration, price, and available slot.
- Display validation success and error messages.
- Load service records from a JSON file.

## 5. How to Run the Project

1. Open the project in GitHub Codespaces.
2. Open the terminal.
3. Run the command:

   `python3 -m http.server 8000`

4. Open port 8000 in the browser.
5. The homepage will be displayed.

## 6. Input Data

The project uses `data/mock-input.json`.

The dataset contains synthetic sample service records.

Fields include:

- service_id
- name
- duration_min
- price
- available_slot

## 7. Validation Testing

The following test cases were used to check the validation form.

Test ID	Test Case	Expected Result	Observed Result
T01	Valid service details	Validation success	Validation success displayed
T02	Invalid service ID	Validation error	Validation error displayed
T03	Negative duration	Validation error	Validation error displayed

Screenshots of the actual test results should be included as evidence.

## 8. Assumptions and Limitations

### Assumptions
- The supplied JSON file contains synthetic service data.
- Available slots are limited to the values provided in the sample dataset.
- Prices are displayed using the supplied numeric values.

### Limitations
- The project does not use a database or backend server.
- Service information is loaded from a local JSON file.
- The validation form checks inputs but does not save new services.
- The website does not provide user authentication or online booking.

## 9. Conclusion

ServiceHub demonstrates responsive web page development, JSON data handling, service searching and filtering, individual service details, and client-side input validation using HTML, CSS, and JavaScript.
