document.addEventListener('DOMContentLoaded', function() {
    const display = document.querySelector('.current-operand');
    const previousDisplay = document.querySelector('.previous-operand');
    const numberButtons = document.querySelectorAll('.number');
    const operatorButtons = document.querySelectorAll('.operator');
    const equalsButton = document.querySelector('.equals');
    const clearButton = document.querySelector('.clear');
    const percentageButton = document.querySelector('.percentage');
    
    let currentOperand = '0';
    let previousOperand = '';
    let operation = null;
    let resetDisplay = false;
    
    // Update display
    function updateDisplay() {
        display.textContent = currentOperand;
        if (operation != null) {
            previousDisplay.textContent = `${previousOperand} ${getOperationSymbol(operation)}`;
        } else {
            previousDisplay.textContent = '';
        }
    }
    
    // Get symbol for operation
    function getOperationSymbol(op) {
        switch(op) {
            case '+': return '+';
            case '−': return '−';
            case '×': return '×';
            case '÷': return '÷';
            default: return '';
        }
    }
    
    // Add number to display
    function appendNumber(number) {
        if (currentOperand === '0' || resetDisplay) {
            currentOperand = number;
            resetDisplay = false;
        } else {
            currentOperand += number;
        }
    }
    
    // Add decimal point
    function addDecimal() {
        if (resetDisplay) {
            currentOperand = '0.';
            resetDisplay = false;
            return;
        }
        
        if (!currentOperand.includes('.')) {
            currentOperand += '.';
        }
    }
    
    // Choose operation
    function chooseOperation(op) {
        if (currentOperand === '') return;
        
        if (previousOperand !== '') {
            calculate();
        }
        
        operation = op;
        previousOperand = currentOperand;
        resetDisplay = true;
    }
    
    // Calculate result
    function calculate() {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch(operation) {
            case '+':
                computation = prev + current;
                break;
            case '−':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        currentOperand = computation.toString();
        operation = null;
        previousOperand = '';
        resetDisplay = true;
    }
    
    // Calculate percentage
    function calculatePercentage() {
        if (currentOperand === '') return;
        
        const current = parseFloat(currentOperand);
        currentOperand = (current / 100).toString();
        resetDisplay = true;
    }
    
    // Clear display
    function clear() {
        currentOperand = '0';
        previousOperand = '';
        operation = null;
    }
    
    // Event listeners for number buttons
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (button.textContent === '.') {
                addDecimal();
            } else {
                appendNumber(button.textContent);
            }
            updateDisplay();
        });
    });
    
    // Event listeners for operator buttons
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            chooseOperation(button.textContent);
            updateDisplay();
        });
    });
    
    // Event listener for equals button
    equalsButton.addEventListener('click', () => {
        calculate();
        updateDisplay();
    });
    
    // Event listener for clear button
    clearButton.addEventListener('click', () => {
        clear();
        updateDisplay();
    });
    
    // Event listener for percentage button
    percentageButton.addEventListener('click', () => {
        calculatePercentage();
        updateDisplay();
    });
    
    // Keyboard support
    document.addEventListener('keydown', (event) => {
        if (event.key >= '0' && event.key <= '9') {
            appendNumber(event.key);
        } else if (event.key === '.') {
            addDecimal();
        } else if (event.key === '+' || event.key === '-') {
            chooseOperation(event.key === '+' ? '+' : '−');
        } else if (event.key === '*' || event.key === 'x') {
            chooseOperation('×');
        } else if (event.key === '/') {
            chooseOperation('÷');
        } else if (event.key === 'Enter' || event.key === '=') {
            calculate();
        } else if (event.key === 'Escape' || event.key === 'Delete') {
            clear();
        } else if (event.key === '%') {
            calculatePercentage();
        }
        updateDisplay();
    });
    
    // Initialize display
    updateDisplay();
});