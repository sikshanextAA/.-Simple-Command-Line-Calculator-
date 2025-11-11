// This is the JavaScript code for the calculator.

// Get the HTML elements we need to work with from the HTML file.
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operatorSelect = document.getElementById('operator');
const calculateButton = document.getElementById('calculateBtn');
const resultSpan = document.getElementById('result');

// This function will run when the "Calculate" button is clicked.
calculateButton.addEventListener('click', function() {
    
    // Get the values from the input boxes and convert them from text to numbers.
    const first = parseFloat(num1Input.value);
    const second = parseFloat(num2Input.value);
    const operator = operatorSelect.value;
    
    let result;

    // Check if the inputs are valid numbers. If not, show an error.
    if (isNaN(first) || isNaN(second)) {
        resultSpan.textContent = 'Please enter both numbers.';
        resultSpan.style.color = 'red';
        return; // Stop the function
    }

    // Use a switch statement to perform the correct calculation.
    switch (operator) {
        case '+':
            result = first + second;
            break;
        case '-':
            result = first - second;
            break;
        case '*':
            result = first * second;
            break;
        case '/':
            // Check for division by zero.
            if (second === 0) {
                resultSpan.textContent = "Cannot divide by zero";
                resultSpan.style.color = 'red';
                return; // Stop the function
            }
            result = first / second;
            break;
        default:
            result = "Error";
            break;
    }

    // Display the final result on the web page.
    resultSpan.textContent = result;
    resultSpan.style.color = '#333'; // Set color back to normal
});