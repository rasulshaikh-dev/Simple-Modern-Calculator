
// Select display
let display = document.querySelector("#display");

// Select all buttons
let buttons = document.querySelectorAll(".btn");

// Store current input
let input = "";

// Add click event to every button

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        let value = button.getAttribute("data-value");

        // Clear
        if (value === "C") {
            input = "";
            display.value = "";
        }

        // Delete
        else if (value === "DEL") {
            input = input.slice(0, -1);
            display.value = input;
        }

        // Equal
        else if (value === "=") {

            if (input === "") {
                return;
            }

            try {

                input = eval(input).toString();
                display.value = input;

            } catch {

                display.value = "Error";
                input = "";

            }

        }

        // Positive / Negative
        else if (value === "+/-") {

            if (input !== "") {

                if (input.charAt(0) === "-") {
                    input = input.slice(1);
                } else {
                    input = "-" + input;
                }

                display.value = input;

            }

        }

        // Percentage
        else if (value === "%") {

            if (input !== "") {

                input = (Number(input) / 100).toString();
                display.value = input;

            }

        }

        // Numbers and Operators
        else {

            input += value;
            display.value = input;

        }

    });

});