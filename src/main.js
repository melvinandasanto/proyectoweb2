import "./less/style.less";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
    const isOpen = navigation?.classList.toggle("is-open") ?? false;

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );
});


document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});


document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const message = form.querySelector("[data-form-message]");

        if (message) {
            message.textContent =
                "Gracias. Hemos recibido tu solicitud.";
        }

        form.reset();
    });
});

const loginForm = document.querySelector('[data-auth-form="login"]');
const registerForm = document.querySelector('[data-auth-form="register"]');
const authTitle = document.querySelector("[data-auth-title]");

if (loginForm instanceof HTMLFormElement && registerForm instanceof HTMLFormElement) {
    const accounts = [];
    const loginMessage = loginForm.querySelector("[data-form-message]");
    const registerMessage = registerForm.querySelector("[data-form-message]");
    const registerPassword = registerForm.elements.namedItem("password");
    const confirmPassword = registerForm.elements.namedItem("password-confirm");

    const showMessage = (element, text) => {
        if (element) {
            element.textContent = text;
        }
    };

    const showForm = (mode) => {
        const registering = mode === "register";
        loginForm.hidden = registering;
        registerForm.hidden = !registering;

        if (authTitle) {
            authTitle.textContent = registering ? "Crear cuenta" : "Iniciar sesión";
        }

        showMessage(loginMessage, "");
        showMessage(registerMessage, "");

        const activeForm = registering ? registerForm : loginForm;
        activeForm.querySelector("input")?.focus();
    };

    const validatePasswordConfirmation = () => {
        if (
            registerPassword instanceof HTMLInputElement &&
            confirmPassword instanceof HTMLInputElement
        ) {
            confirmPassword.setCustomValidity(
                confirmPassword.value === registerPassword.value
                    ? ""
                    : "Las contraseñas no coinciden."
            );
        }
    };

    registerPassword?.addEventListener("input", validatePasswordConfirmation);
    confirmPassword?.addEventListener("input", validatePasswordConfirmation);

    document.querySelector("[data-show-register]")?.addEventListener("click", () => {
        showForm("register");
    });

    document.querySelector("[data-show-login]")?.addEventListener("click", () => {
        showForm("login");
    });

    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
        validatePasswordConfirmation();

        if (!registerForm.reportValidity()) {
            return;
        }

        const name = registerForm.elements.namedItem("name").value.trim();
        const email = registerForm.elements.namedItem("email").value.trim().toLowerCase();
        const password = registerPassword.value;

        if (!name) {
            showMessage(registerMessage, "Escribe tu nombre para crear la cuenta.");
            return;
        }

        if (accounts.some((account) => account.email === email)) {
            showMessage(registerMessage, "Ya existe una cuenta con ese correo en esta sesión.");
            return;
        }

        accounts.push({ name, email, password });
        registerForm.reset();
        showForm("login");
        loginForm.elements.namedItem("email").value = email;
        showMessage(
            loginMessage,
            "Te registraste correctamente. Ya puedes iniciar sesión. La cuenta solo se conserva mientras esta página esté abierta."
        );
    });

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!loginForm.reportValidity()) {
            return;
        }

        const email = loginForm.elements.namedItem("email").value.trim().toLowerCase();
        const password = loginForm.elements.namedItem("password").value;
        const account = accounts.find(
            (registeredAccount) =>
                registeredAccount.email === email && registeredAccount.password === password
        );

        showMessage(
            loginMessage,
            account
                ? `Inicio de sesión correcto. Bienvenido/a, ${account.name}.`
                : "Correo o contraseña incorrectos. Si aún no tienes cuenta, regístrate primero."
        );
    });
}
