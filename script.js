const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

const dayLabel = document.querySelector("label[for='day']");
const monthLabel = document.querySelector("label[for='month']");
const yearLabel = document.querySelector("label[for='year']");

const dayError = document.getElementById("day-error");
const monthError = document.getElementById("month-error");
const yearError = document.getElementById("year-error");

let spans = document.querySelectorAll(".age-result h3 span");
const button = document.querySelector("button");

// Validate input value based on min and max range
function validateInput(input, label, errorElement, min, max) {
    const value = Number(input.value.trim());

    // Check if input is empty
    if (input.value.trim() === "") {
        label.classList.add("error-label");
        input.style.border = "1px solid #ff5959";
        errorElement.textContent = "This field is required";
        errorElement.style.display = "block";
        return false;

    // Check if value is not a number or out of range
    } else if (isNaN(value) || value < min || value > max) {
        label.classList.add("error-label");
        input.style.border = "1px solid #ff5959";
        errorElement.textContent = `Must be a valid value (${min}-${max})`;
        errorElement.style.display = "block";
        return false;

    // If input is valid
    } else {
        label.classList.remove("error-label");
        input.style.border = "1px solid #ccc";
        errorElement.style.display = "none";
        return true;
    }
}

// Check if the given date actually exists
function isValidDate(y, m, d) {
    const date = new Date(
        `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    );

    // Compare generated date with user input
    return (
        date.getFullYear() === y &&
        date.getMonth() === m - 1 &&
        date.getDate() === d
    );
}

// Handle button click event
button.addEventListener("click", () => {

    // Validate each input field
    const dayValid = validateInput(dayInput, dayLabel, dayError, 1, 31);
    const monthValid = validateInput(monthInput, monthLabel, monthError, 1, 12);
    const yearValid = validateInput(
        yearInput,
        yearLabel,
        yearError,
        1800,
        new Date().getFullYear()
    );

    // Stop execution if any input is invalid
    if (!dayValid || !monthValid || !yearValid) return;

    // Convert input values to numbers
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);

    // Check if the full date is valid (e.g. 31/02)
    if (!isValidDate(year, month, day)) {
        dayLabel.classList.add("error");
        dayInput.style.border = "1px solid #ff5959";
        dayError.textContent = "Must be a valid date";
        dayError.style.display = "block";
        return;
    }

    // Create birth date object
    const birthDate = new Date(
        `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    );

    // Get today's date
    const today = new Date();

    // Calculate initial age values
    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    // Adjust days if negative
    if (ageDays < 0) {
        ageMonths--;

        // Get number of days in the previous month
        const prevMonthDays = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        ageDays += prevMonthDays;
    }

    // Adjust months if negative
    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }

    // Display the final age result
    spans[0].textContent = ageYears;
    spans[1].textContent = ageMonths;
    spans[2].textContent = ageDays;
});
