let display = document.getElementById('result');
let currentInput = '';
let shouldResetDisplay = false;

function appendToDisplay(value) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    
    // Prevent multiple decimal points in a number
    if (value === '.' && display.value.includes('.') && 
        !['+', '-', '*', '/'].some(op => display.value.includes(op))) {
        return;
    }
    
    // Prevent operators at the beginning (except minus for negative numbers)
    if (['+', '*', '/'].includes(value) && display.value === '') {
        return;
    }
    
    // Handle negative numbers
    if (value === '-' && display.value === '') {
        display.value = '-';
        return;
    }
    
    // Prevent multiple operators in a row
    const lastChar = display.value.slice(-1);
    if (['+', '-', '*', '/'].includes(value) && ['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + value;
        return;
    }
    
    display.value += value;
    currentInput = display.value;
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    shouldResetDisplay = false;
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    currentInput = display.value;
}

function calculate() {
    try {
        if (display.value === '') return;
        
        // Replace × with * for evaluation
        let expression = display.value.replace(/×/g, '*');
        
        // Basic validation - only allow numbers, operators, and decimal points
        if (!/^[-+*/.0-9]+$/.test(expression)) {
            throw new Error('Invalid expression');
        }
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Handle division by zero
        if (!isFinite(result)) {
            throw new Error('Division by zero');
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 100000000) / 100000000;
        
        display.value = result;
        currentInput = result.toString();
        shouldResetDisplay = true;
        
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});

// Prevent default behavior for calculator keys
document.addEventListener('keydown', function(event) {
    if (['+', '-', '*', '/', '=', 'Enter', '.', 'Escape', 'Delete', 'Backspace'].includes(event.key)) {
        event.preventDefault();
    }
});