const registrationForm = document.getElementById('registration-form');
const registrationStatus = document.getElementById('registration-status');
const passwordInput = document.getElementById('password');
const showPassword = document.getElementById('show-password');
const registrationFields = ['first-name', 'last-name', 'nim', 'phone', 'email', 'password'];

function validateRegistration(id) {
    const input = document.getElementById(id);
    const value = id === 'password' ? input.value : input.value.trim();
    let error = '';
    if (!value) {
        error = 'This field is required.';
    } else if (id === 'first-name' || id === 'last-name') {
        if (input.value.length > 40) {
            error = 'Maximum 40 characters.';
        }
    } else if (id === 'nim') {
        if (!/^\d{1,7}$/.test(input.value)) {
            error = 'Enter 1–7 digits only.';
        }
    } else if (id === 'phone') {
        if (!/^\d{1,15}$/.test(input.value)) {
            error = 'Enter 1–15 digits only.';
        }
    } else if (id === 'email') {
        if (!/^[a-z0-9]+(?:\.[a-z0-9]+)*@unai\.edu$/i.test(input.value)) {
            error = 'Use a valid @unai.edu email with letters, numbers or periods.';
        }
    } else if (id === 'password') {
        if (value.length < 8 || value.length > 16) {
            error = 'Use 8–16 characters.';
        } else if (!/^[A-Za-z0-9]+$/.test(value)) {
            error = 'No symbols or spaces allowed.';
        } else if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/[0-9]/.test(value)) {
            error = 'Include uppercase, lowercase and a number.';
        }
    }
    setError(id, error);
    return error === '';
}

registrationForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let valid = true;
    for (const id of registrationFields) {
        if (!validateRegistration(id)) {
            valid = false;
        }
    }
    if (!valid) {
        registrationStatus.textContent = 'Please correct the highlighted fields.';
        registrationForm.querySelector('[aria-invalid="true"]').focus();
        return;
    }
    alert("Registration Successful");
    registrationForm.reset();
    registrationStatus.textContent = 'Registration Successful';
});

registrationForm.addEventListener('input', function (event) {
    if (registrationFields.includes(event.target.id)) {
        if (event.target.getAttribute('aria-invalid') === 'true') {
            validateRegistration(event.target.id);
        }
        registrationStatus.textContent = '';
    }
});
showPassword.addEventListener('change', function () {
    passwordInput.type = showPassword.checked ? 'text' : 'password';
});
registrationForm.addEventListener('reset', function () {
    registrationFields.forEach(id => setError(id));
    passwordInput.type = 'password';
    registrationStatus.textContent = '';
});
