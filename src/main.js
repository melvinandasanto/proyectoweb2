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


document.querySelectorAll("form[data-demo-form]:not([data-consultation-form])").forEach((form) => {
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

const consultationForm = document.querySelector("[data-consultation-form]");

if (consultationForm instanceof HTMLFormElement) {
    const storageKey = "insava.consultations.v1";
    const searchInput = document.querySelector("[data-consultation-search]");
    const table = document.querySelector("[data-consultation-table]");
    const tableBody = document.querySelector("[data-consultations]");
    const emptyMessage = document.querySelector("[data-consultation-empty]");
    const countMessage = document.querySelector("[data-consultation-count]");
    const storageMessage = document.querySelector("[data-consultation-storage-message]");
    const formMessage = consultationForm.querySelector("[data-form-message]");

    const showMessage = (element, text) => {
        if (element) {
            element.textContent = text;
        }
    };

    const loadConsultations = () => {
        const saved = window.localStorage.getItem(storageKey);

        if (saved === null) {
            return [];
        }

        const consultations = JSON.parse(saved);

        if (
            !Array.isArray(consultations) ||
            consultations.some((item) =>
                !item ||
                ["id", "createdAt", "name", "email", "subject", "message"].some(
                    (key) => typeof item[key] !== "string"
                ) ||
                !Number.isFinite(Date.parse(item.createdAt))
            )
        ) {
            throw new Error("Los datos guardados no tienen un formato válido.");
        }

        return consultations;
    };

    const renderConsultations = (consultations) => {
        if (!(tableBody instanceof HTMLTableSectionElement)) {
            return;
        }

        const query = searchInput instanceof HTMLInputElement
            ? searchInput.value.trim().toLocaleLowerCase()
            : "";
        const filteredConsultations = consultations.filter((consultation) =>
            [
                consultation.id,
                consultation.name,
                consultation.email,
                consultation.subject,
                consultation.message,
            ].some((value) => value.toLocaleLowerCase().includes(query))
        );

        tableBody.replaceChildren();

        filteredConsultations.forEach((consultation) => {
            const row = document.createElement("tr");
            const formattedDate = new Intl.DateTimeFormat("es-MX", {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(new Date(consultation.createdAt));

            [
                consultation.id,
                formattedDate,
                consultation.name,
                consultation.email,
                consultation.subject,
                consultation.message,
                "Pendiente",
            ].forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.append(cell);
            });

            tableBody.append(row);
        });

        if (table) {
            table.hidden = filteredConsultations.length === 0;
        }

        if (emptyMessage) {
            emptyMessage.hidden = filteredConsultations.length > 0;
            emptyMessage.textContent = consultations.length === 0
                ? "No hay solicitudes guardadas en este navegador."
                : "No se encontraron solicitudes con esa búsqueda.";
        }

        showMessage(
            countMessage,
            `Mostrando ${filteredConsultations.length} de ${consultations.length} solicitudes.`
        );
    };

    let consultations = [];

    try {
        consultations = loadConsultations();
        renderConsultations(consultations);
    } catch (error) {
        console.error("No se pudieron leer las consultas guardadas.", error);
        const submitButton = consultationForm.querySelector('button[type="submit"]');

        if (submitButton instanceof HTMLButtonElement) {
            submitButton.disabled = true;
        }

        showMessage(
            storageMessage,
            "No se pudo leer el historial guardado. Revisa el almacenamiento local de este navegador."
        );
    }

    searchInput?.addEventListener("input", () => {
        renderConsultations(consultations);
    });

    consultationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!consultationForm.reportValidity()) {
            return;
        }

        const formData = new FormData(consultationForm);
        const consultation = {
            id: `INS-${Date.now().toString(36).toUpperCase()}-${Math.random()
                .toString(36)
                .slice(2, 6)
                .toUpperCase()}`,
            createdAt: new Date().toISOString(),
            name: String(formData.get("name")).trim(),
            email: String(formData.get("email")).trim(),
            subject: String(formData.get("subject")),
            message: String(formData.get("message")).trim(),
        };

        if (!consultation.name || !consultation.message) {
            showMessage(formMessage, "Completa tu nombre y el mensaje antes de enviar.");
            return;
        }

        const updatedConsultations = [consultation, ...consultations];

        try {
            window.localStorage.setItem(storageKey, JSON.stringify(updatedConsultations));
            consultations = updatedConsultations;
            consultationForm.reset();
            renderConsultations(consultations);
            showMessage(
                formMessage,
                `Solicitud guardada en este navegador con folio ${consultation.id}.`
            );
            showMessage(storageMessage, "");
        } catch (error) {
            console.error("No se pudo guardar la consulta en el navegador.", error);
            showMessage(
                formMessage,
                "No se pudo guardar la solicitud. Revisa el espacio disponible y los permisos de almacenamiento del navegador."
            );
        }
    });
}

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
