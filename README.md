# MyCare: Urine Test Strip Reader Web Portal

A static website presenting a proposed AI-enabled urine test strip reader for CityCare Hospital. It explains the testing process and analytes, shows a sample patient report and provides a patient registration form.

## Features

- Nine linked pages with a shared navigation bar
- Descriptions of 10 urine analytes, the testing procedure, abbreviations and stakeholder roles
- Sample diagnostic report table with values and normal ranges
- Patient registration form with JavaScript validation
- Healthcare awareness video and audio advisory

## Built With

HTML5, CSS3 and JavaScript

## Pages

| File | Content |
|---|---|
| `index.html` | Home page and system overview |
| `test-information.html` | Parameters, units, instructions and medical disclaimer |
| `about-system.html` | Objectives, working principle and benefits |
| `test-parameters.html` | Procedure, analytes, stakeholders and glossary |
| `urine-strip.html` | Test strip image and analyte details |
| `patient-report.html` | Sample urinalysis report |
| `patient-registration.html` | Patient intake form |
| `media.html` | Video and audio resources |
| `navigation.html` | All internal and external links |

## Project Structure

```
.
├── *.html          # The nine pages listed above
├── styles.css      # Shared stylesheet
├── validation.js   # Registration form validation
└── imgs/           # Images, video and audio
```

## Getting Started

1. Download or clone the project folder.
2. Keep `styles.css`, `validation.js` and `imgs/` alongside the HTML files.
3. Open `index.html` in a web browser. No installation or server is needed.

## Form Validation Rules

- All text fields, gender and test date are required.
- Patient name must have at least 3 characters.
- Age must be between 1 and 120.
- Mobile number must be 10 characters long and numeric.
- Email must contain `@` and `.`
- Test date cannot be in the future.
- At least one symptom must be selected.

A successful submission shows a confirmation alert.

## Future Improvements

- Camera-based strip scanning and colour analysis
- Backend and database for patient records
- Stricter mobile number and email validation
- Clickable reagent pads on the test strip image
