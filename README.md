# Design and Development of a GUI-Based Calculator Using HTML, CSS, and JavaScript

## Objective
This repository contains the source code for a fully functional Graphical User Interface (GUI) Calculator built using HTML, CSS, and JavaScript. The project demonstrates interactive web design, DOM manipulation, event handling, and arithmetic logic.

## Features
- **Basic Arithmetic Operations:** Addition, Subtraction, Multiplication, Division, and Percentage.
- **Decimal Calculations:** Accurate floating-point arithmetic with prevention of multiple decimals in a single operand.
- **Error Handling:** Graceful handling of invalid operations like division by zero (displays "Cannot divide by zero").
- **Responsive Layout:** Built with CSS Grid and Flexbox to ensure adaptability across both mobile and desktop screens.

### Bonus Features Implemented
- **Dark/Light Mode Toggle:** Seamless theme switching using CSS variables and a custom toggle switch.
- **Keyboard Support:** Full support for Numpad and standard keyboard inputs (Enter for equals, Backspace for delete, Escape for clear).

## Technologies Used
- **HTML5:** Semantic structure and interface building.
- **CSS3:** Styling, Flexbox, Grid, responsive design, and CSS Variables for theming.
- **JavaScript (ES6):** Object-oriented approach (Classes), DOM manipulation, Event Listeners, and logical error checking.

## Setup & Execution
1. Download the source code as a ZIP file.
2. Extract the files and open the `index.html` file in any modern web browser.

## Testing Report
The calculator application has been completely tested against the assignment's required scenarios.

| Input Case     | Expected Output | Actual Output | Status |
| -------------- | --------------- | ------------- | ------ |
| `10 + 20`      | 30              | 30            | ✅ Pass |
| `50 - 15`      | 35              | 35            | ✅ Pass |
| `25 * 4`       | 100             | 100           | ✅ Pass |
| `100 / 5`      | 20              | 20            | ✅ Pass |
| `10 / 0`       | Error Message   | Cannot divide by zero | ✅ Pass |
| `12.5 + 7.5`   | 20              | 20            | ✅ Pass |
| `5 % 2`        | 1               | 1             | ✅ Pass |
| `10 . . 5`     | Prevent 2nd `.` | 10.5          | ✅ Pass |

## Submission Details
- **Assignment Type:** Practical Programming Assignment
- **Submitted by:** Anupam Sharma
- **Email:** anupamsharma12102004@gmail.com
