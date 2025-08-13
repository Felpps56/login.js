document.addEventListener('DOMContentLoaded', function () {

    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const username = usernameInput.value;
        const password = passwordInput.value;

        errorMessage.textContent = '';

        if (username.trim() === '' || password.trim() === '') {
            errorMessage.textContent = 'Por favor, preencha todos os campos.';
            return;

        }

        if (password.lenght < 4) {
            errorMessage.textContent = 'A senha deve ter pelo menos 4 caracteres.';
            return;
        }

        const usuarioValido = 'Felippe';
        const senhaValida = '1234';

        if (username === usuarioValido && password === senhaValida) {
            alert('Login bem-sucedido!');
            window.location.href = 'principal.html';
        } else {
            errorMessage.textContent = 'Usuário ou senha inválidos.';
        }
    })
})