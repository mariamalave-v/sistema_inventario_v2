import { post } from './api.js';

const loginForm = document.getElementById('login-form');
const errorAlert = document.getElementById('error-alert');
const errorMessage = document.getElementById('error-message');
const submitBtn = document.getElementById('submit-btn');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    errorAlert.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Verificando...';

    const identifier = document.getElementById('identifier').value;
    const password = document.getElementById('password').value;

    try {
        const result = await post('/auth/login', { identifier, password });

        // Success
        window.location.href = '/dashboard.html';
    } catch (error) {
        // Show error
        errorMessage.textContent = error.message;
        errorAlert.classList.remove('hidden');
    } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Ingresar';
    }
});
