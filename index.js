const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
} // <--- You were missing this closing brace!

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // Use "=" to replace the text with the result, not "+="
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
