document.getElementById('ageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get input values
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);
    
    // Validate inputs
    if (!isValidDate(day, month, year)) {
        showError('Please enter a valid date!');
        return;
    }
    
    // Calculate age
    const birthDate = new Date(year, month - 1, day); // month is 0-indexed in JS
    const today = new Date();
    
    // Check if birth date is in the future
    if (birthDate > today) {
        showError('Birth date cannot be in the future!');
        return;
    }
    
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    
    // Adjust for negative days/months
    if (days < 0) {
        months--;
        // Get days in previous month
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }
    
    if (months < 0) {
        years--;
        months += 12;
    }
    
    // Display result
    displayResult(years, months, days);
});

function isValidDate(day, month, year) {
    // Check if values are within reasonable bounds
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        return false;
    }
    
    if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > new Date().getFullYear()) {
        return false;
    }
    
    // Create a date and check if it's valid (e.g., Feb 30th would become Mar 2nd)
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function displayResult(years, months, days) {
    const resultDiv = document.getElementById('result');
    resultDiv.className = 'result';
    resultDiv.innerHTML = `
        <p>You are <span style="color: #667eea; font-size: 1.4rem;">${years}</span> years, 
        <span style="color: #667eea; font-size: 1.4rem;">${months}</span> months, and 
        <span style="color: #667eea; font-size: 1.4rem;">${days}</span> days old.</p>
    `;
}

function showError(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.className = 'result error';
    resultDiv.textContent = message;
}