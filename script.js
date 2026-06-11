class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.expression = '0';
        this.previousExpression = '';
        this.error = false;
        this.isResult = false;
    }

    delete() {
        if (this.error) return this.clear();
        
        this.isResult = false; 
        this.previousExpression = '';

        if (this.expression.length > 1) {
            this.expression = this.expression.toString().slice(0, -1);
        } else {
            this.expression = '0';
        }
    }

    appendChar(char) {
        if (this.error) this.clear();
        
        const isOperator = ['+', '-', '×', '÷', '%'].includes(char);

        if (this.isResult) {
            this.previousExpression = '';
            if (isOperator) {
                this.isResult = false; 
            } else {
                this.expression = '0';
                this.isResult = false;
            }
        }

        if (char === '.') {
            const parts = this.expression.split(/[\+\-\×\÷\%]/);
            const currentPart = parts[parts.length - 1];
            if (currentPart.includes('.')) return;
        }

        if (this.expression === '0' && !isOperator && char !== '.') {
            this.expression = char.toString();
            return;
        }

        const lastChar = this.expression.slice(-1);
        if (isOperator && ['+', '-', '×', '÷', '%'].includes(lastChar)) {
            this.expression = this.expression.slice(0, -1) + char;
            return;
        }

        this.expression += char.toString();
    }

    triggerError(message) {
        this.error = true;
        this.expression = message;
        this.previousExpression = '';
    }

    compute() {
        if (this.error || (this.expression === '0' && !this.isResult)) return;

        let evalString = this.expression;
        
        const lastChar = evalString.slice(-1);
        if (['+', '-', '×', '÷', '%'].includes(lastChar)) {
            evalString = evalString.slice(0, -1);
        }

        const expressionToSave = evalString;
        let safeString = evalString.replace(/×/g, '*').replace(/÷/g, '/');

        try {
            if (safeString.includes('/0') && !safeString.includes('/0.')) {
                return this.triggerError("Cannot divide by zero");
            }

            let result = new Function('return ' + safeString)();

            if (!isFinite(result) || isNaN(result)) {
                return this.triggerError("Cannot divide by zero");
            }

            this.previousExpression = expressionToSave + ' =';
            this.expression = (Math.round(result * 1e8) / 1e8).toString();
            this.isResult = true;
        } catch (e) {
            this.triggerError("Syntax Error");
        }
    }

    updateDisplay() {
        if (this.error) {
            this.currentOperandElement.classList.add('error-text');
        } else {
            this.currentOperandElement.classList.remove('error-text');
        }
        
        this.currentOperandElement.innerText = this.expression;
        this.previousOperandElement.innerText = this.previousExpression;

        const length = this.expression.length;
        if (length > 18) {
            this.currentOperandElement.style.fontSize = '1.1rem';
        } else if (length > 14) {
            this.currentOperandElement.style.fontSize = '1.4rem';
        } else if (length > 10) {
            this.currentOperandElement.style.fontSize = '1.8rem';
        } else {
            this.currentOperandElement.style.fontSize = '2.5rem';
        }

        this.currentOperandElement.scrollLeft = this.currentOperandElement.scrollWidth;
        this.previousOperandElement.scrollLeft = this.previousOperandElement.scrollWidth;
    }
}

const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.getElementById('equals');
const deleteButton = document.getElementById('delete');
const clearButton = document.getElementById('clear');

const calculator = new Calculator(previousOperandElement, currentOperandElement);

numberButtons.forEach(button => button.addEventListener('click', () => {
    calculator.appendChar(button.dataset.number);
    calculator.updateDisplay();
}));

operationButtons.forEach(button => button.addEventListener('click', () => {
    calculator.appendChar(button.dataset.operator);
    calculator.updateDisplay();
}));

equalsButton.addEventListener('click', () => { calculator.compute(); calculator.updateDisplay(); });
clearButton.addEventListener('click', () => { calculator.clear(); calculator.updateDisplay(); });
deleteButton.addEventListener('click', () => { calculator.delete(); calculator.updateDisplay(); });

const toggleThemeBtn = document.getElementById('toggle-theme-btn');

toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleThemeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

window.addEventListener('keydown', (e) => {
    if ((e.key >= 0 && e.key <= 9) || e.key === '.') calculator.appendChar(e.key);
    if (e.key === '=' || e.key === 'Enter') { e.preventDefault(); calculator.compute(); }
    if (e.key === 'Backspace') calculator.delete();
    if (e.key === 'Escape') calculator.clear();
    if (e.key === '+') calculator.appendChar('+');
    if (e.key === '-') calculator.appendChar('-');
    if (e.key === '*') calculator.appendChar('×');
    if (e.key === '/') { e.preventDefault(); calculator.appendChar('÷'); }
    if (e.key === '%') calculator.appendChar('%');
    calculator.updateDisplay();
});