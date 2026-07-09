// Theme toggle logic
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('themeToggle');
    const htmlTag = document.documentElement;
    
    // Check local storage for theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlTag.setAttribute('data-bs-theme', savedTheme);
    updateToggleIcon(savedTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const currentTheme = htmlTag.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            htmlTag.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateToggleIcon(newTheme);
        });
    }

    function updateToggleIcon(theme) {
        if(!toggleBtn) return;
        if (theme === 'dark') {
            toggleBtn.innerHTML = '<i class="bi bi-sun"></i>';
        } else {
            toggleBtn.innerHTML = '<i class="bi bi-moon-stars"></i>';
        }
    }
});

// Calculator Logic
let currentExpression = '';
let displayValue = '0';

function updateDisplay() {
    const mainDisplay = document.getElementById('main-display');
    if(mainDisplay) {
        mainDisplay.innerText = displayValue;
    }
}

function appendNum(num) {
    if (displayValue === '0' && num !== '.') {
        displayValue = num;
    } else {
        displayValue += num;
    }
    currentExpression += num;
    updateDisplay();
}

function appendOp(op) {
    // Map visual operators to JS math
    let jsOp = op;
    if (op === '×') jsOp = '*';
    if (op === '÷') jsOp = '/';
    if (op === '−') jsOp = '-';
    
    let visualOp = op;
    
    if (displayValue === '0' && (op !== '(' && op !== 'sin(' && op !== 'cos(' && op !== 'tan(' && op !== 'log(' && op !== 'sqrt(' && op !== 'pi' && op !== 'e')) {
        displayValue = jsOp;
        currentExpression = jsOp;
    } else {
        displayValue += visualOp;
        currentExpression += jsOp;
    }
    updateDisplay();
}

function clearDisplay() {
    displayValue = '0';
    currentExpression = '';
    const historyDisplay = document.getElementById('history-display');
    if(historyDisplay) historyDisplay.innerText = '';
    updateDisplay();
}

function deleteLast() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
        currentExpression = currentExpression.slice(0, -1);
    } else {
        displayValue = '0';
        currentExpression = '';
    }
    updateDisplay();
}

// Simple evaluator for scientific functions
function evaluateExpression(expr) {
    try {
        // Replace math constants and functions
        let parsed = expr
            .replace(/sin/g, 'Math.sin')
            .replace(/cos/g, 'Math.cos')
            .replace(/tan/g, 'Math.tan')
            .replace(/log/g, 'Math.log10')
            .replace(/sqrt/g, 'Math.sqrt')
            .replace(/pi/g, 'Math.PI')
            .replace(/e(?!x)/g, 'Math.E')
            .replace(/\^/g, '**');

        // Evaluate using Function (safer than eval but still need caution)
        // Since we only allow specific chars, it's relatively safe
        const result = new Function('return ' + parsed)();
        
        if (isNaN(result) || !isFinite(result)) {
            return 'Error';
        }
        
        // Round to 8 decimal places to avoid floating point issues
        return Math.round(result * 100000000) / 100000000;
    } catch (error) {
        return 'Error';
    }
}

function calculate() {
    if (!currentExpression) return;
    
    const result = evaluateExpression(currentExpression);
    
    const histDisplay = document.getElementById('history-display');
    if(histDisplay) {
        histDisplay.innerText = displayValue + ' =';
    }
    
    if (result !== 'Error' && typeof csrfToken !== 'undefined') {
        // Save to backend
        fetch('/calculator/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-CSRFToken': csrfToken
            },
            body: `expression=${encodeURIComponent(displayValue)}&result=${encodeURIComponent(result)}`
        });
    }

    displayValue = String(result);
    currentExpression = String(result);
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('main-display')) return;
    
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        appendNum(e.key);
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        let op = e.key;
        if(e.key === '*') op = '×';
        if(e.key === '/') op = '÷';
        appendOp(op);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});
