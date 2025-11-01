let display = document.getElementById('result');

function appendToDisplay(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '0';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    if (display.value === '') {
        display.value = '0';
    }
}

function calculate() {
    try {
        // Заменяем × на * для корректного вычисления
        let expression = display.value.replace(/×/g, '*');
        
        // Безопасное вычисление выражения
        if (/^[0-9+\-*/.() ]+$/.test(expression)) {
            let result = eval(expression);
            
            // Проверка на деление на ноль
            if (!isFinite(result)) {
                throw new Error('Деление на ноль');
            }
            
            // Округление для избежания ошибок с плавающей точкой
            display.value = Math.round(result * 100000000) / 100000000;
        } else {
            throw new Error('Некорректное выражение');
        }
    } catch (error) {
        display.value = 'Ошибка';
        setTimeout(() => {
            display.value = '0';
        }, 1500);
    }
}

// Обработка клавиатуры
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+') {
        appendToDisplay('+');
    } else if (key === '-') {
        appendToDisplay('-');
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault();
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});