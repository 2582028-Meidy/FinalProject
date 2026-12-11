const gradeForm = document.getElementById('grade-form');
const report = document.getElementById('grade-report');
const gradeStatus = document.getElementById('grade-status');
const gradeFields = ['student-name', 'student-id', 'assignment-1', 'assignment-2', 'assignment-3'];

// UNAI Academic Handbook 2023–2028, section 8.1.5, page 56.
function convertGrade(average) {
    const score = Math.round(average);
    if (score >= 96) {
        return ['A', 4.00];
    }
    if (score >= 90) {
        return ['A-', 3.67];
    }
    if (score >= 86) {
        return ['B+', 3.33];
    }
    if (score >= 80) {
        return ['B', 3.00];
    }
    if (score >= 76) {
        return ['B-', 2.67];
    }
    if (score >= 70) {
        return ['C+', 2.33];
    }
    if (score >= 65) {
        return ['C', 2.00];
    }
    if (score >= 60) {
        return ['C-', 1.67];
    }
    if (score >= 55) {
        return ['D+', 1.33];
    }
    if (score >= 50) {
        return ['D', 1.00];
    }
    return ['F', 0.00];
}

function addHistory(name, nim, average, letter, point) {
    const row = document.createElement('tr');
    row.className = 'border-b border-line';
    const values = [name, nim, average.toFixed(2), letter, point.toFixed(2)];
    for (const value of values) {
        const cell = document.createElement('td');
        cell.className = 'px-3 py-3';
        cell.textContent = value;
        row.appendChild(cell);
    }
    document.getElementById('history-rows').prepend(row);
    document.getElementById('history-table').hidden = false;
    document.getElementById('empty-history').hidden = true;
}

gradeForm.addEventListener('submit', function (event) {
    event.preventDefault();
    gradeFields.forEach(id => setError(id));
    const name = document.getElementById('student-name').value.trim();
    const nim = document.getElementById('student-id').value.trim();
    let valid = true;
    if (!name) {
        setError('student-name', 'Enter the student name.');
        valid = false;
    }
    if (!nim) {
        setError('student-id', 'Enter the student ID.');
        valid = false;
    }
    const scores = [];
    for (let i = 1; i <= 3; i++) {
        const id = 'assignment-' + i;
        const input = document.getElementById(id);
        const score = Number(input.value);
        if (input.value.trim() === '' || !Number.isFinite(score) || score < 0 || score > 100) {
            setError(id, 'Enter a score from 0 to 100.');
            valid = false;
        }
        scores.push(score);
    }
    if (!valid) {
        report.hidden = true;
        gradeStatus.textContent = 'Please correct the highlighted fields.';
        gradeForm.querySelector('[aria-invalid="true"]').focus();
        return;
    }
    const average = (scores[0] + scores[1] + scores[2]) / 3;
    const [letter, point] = convertGrade(average);
    document.getElementById('report-name').textContent = name;
    document.getElementById('report-id').textContent = nim;
    document.getElementById('report-average').textContent = average.toFixed(2);
    document.getElementById('report-letter').textContent = letter;
    document.getElementById('report-point').textContent = point.toFixed(2);
    report.hidden = false;
    gradeStatus.textContent = 'Grade calculated successfully.';
    addHistory(name, nim, average, letter, point);
});

gradeForm.addEventListener('input', function (event) {
    if (gradeFields.includes(event.target.id)) {
        setError(event.target.id);
    }
    report.hidden = true;
    gradeStatus.textContent = '';
});
gradeForm.addEventListener('reset', function () {
    gradeFields.forEach(id => setError(id));
    report.hidden = true;
    gradeStatus.textContent = '';
});
