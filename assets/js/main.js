const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('nav');

function toggleMenu() {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('hidden', isOpen);
    navigation.classList.toggle('flex', !isOpen);
}

menuButton.addEventListener('click', toggleMenu);
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        toggleMenu();
        menuButton.focus();
    }
});

document.getElementById('year').textContent = new Date().getFullYear();

const filterButtons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');

filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const category = button.dataset.filter;
        filterButtons.forEach(function (item) {
            item.setAttribute('aria-pressed', String(item === button));
        });
        projects.forEach(function (project) {
            project.hidden = category !== 'all' && project.dataset.category !== category;
        });
    });
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('message').value.trim();
        const body = `From: ${name} (${email})\n\n${message}`;
        location.href = 'mailto:2582028@unai.edu?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(body);
    });
}

function setError(id, message = '') {
    const input = document.getElementById(id);
    const output = document.getElementById(id + '-error');
    if (input) {
        input.setAttribute('aria-invalid', String(message !== ''));
        input.classList.toggle('border-error', message !== '');
    }
    if (output) {
        output.textContent = message;
    }
}
