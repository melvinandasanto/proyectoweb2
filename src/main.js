import "./less/style.less";
import pedidos from "./data/pages/pedidos.js";



// ==========================================
// NAVEGACIÓN Y MENÚ MÓVIL
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuToggle && navigation) {

    const dropdowns = Array.from(
        navigation.querySelectorAll(".dropdown-toggle")
    ).map((button) => ({
        button,
        menu: document.getElementById(
            button.getAttribute("aria-controls")
        )
    })).filter(({ menu }) => menu !== null);

    const setDropdownState = (dropdown, isOpen) => {
        dropdown.button.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        dropdown.menu.hidden = !isOpen;
    };

    const closeDropdowns = () => {
        dropdowns.forEach((dropdown) => {
            setDropdownState(dropdown, false);
        });
    };

    const setMenuState = (isOpen) => {
        navigation.classList.toggle("is-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );

        if (!isOpen) {
            closeDropdowns();
        }
    };

    menuToggle.addEventListener("click", () => {
        setMenuState(
            !navigation.classList.contains("is-open")
        );
    });

    dropdowns.forEach((dropdown) => {

        dropdown.button.addEventListener("click", () => {

            const isOpen =
                dropdown.button.getAttribute("aria-expanded") === "true";

            closeDropdowns();

            setDropdownState(dropdown, !isOpen);
        });
    });

    document.addEventListener("click", (event) => {

        dropdowns.forEach((dropdown) => {

            if (
                !dropdown.button.contains(event.target) &&
                !dropdown.menu.contains(event.target)
            ) {
                setDropdownState(dropdown, false);
            }
        });
    });

    document.addEventListener("keydown", (event) => {

        if (event.key !== "Escape") {
            return;
        }

        const openDropdown = dropdowns.find(
            (dropdown) =>
                dropdown.button.getAttribute("aria-expanded") === "true"
        );

        if (openDropdown) {
            setDropdownState(openDropdown, false);
            openDropdown.button.focus();
            return;
        }

        if (navigation.classList.contains("is-open")) {
            setMenuState(false);
            menuToggle.focus();
        }
    });
}



// ==========================================
// AÑO AUTOMÁTICO DEL FOOTER
// ==========================================

document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});


// ==========================================
// SEGUIMIENTO DE PEDIDOS
// ==========================================

const orderForm = document.querySelector("form[data-demo-form]");

if (orderForm instanceof HTMLFormElement) {

    const orderInput = orderForm.querySelector("#order");
    const orderMessage = orderForm.querySelector("[data-form-message]");

    const normalizeOrder = (value) => {
        return value.trim().replace(/^#/, "").toUpperCase();
    };

    orderForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!orderForm.reportValidity()) {
            return;
        }

        if (!(orderInput instanceof HTMLInputElement) || !orderMessage) {
            return;
        }

        const orderNumber = normalizeOrder(orderInput.value);

        if (!orderNumber) {
            orderMessage.textContent = "Introduce un número de pedido.";
            return;
        }

        const order = pedidos.orders.find(
            (item) => normalizeOrder(item.number) === orderNumber
        );

        if (!order) {
            orderMessage.textContent =
                "No se encontró ningún pedido con ese número.";
            return;
        }

        orderMessage.textContent =
            `Pedido ${order.number} | Estado: ${order.status} | Fecha: ${order.date} | Total: ${order.total}`;
    });

    orderInput?.addEventListener("input", () => {
        if (orderMessage) {
            orderMessage.textContent = "";
        }
    });
}


// ==========================================
// CONSULTAS Y REPORTES
// ==========================================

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

    // Recuperar consultas guardadas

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
            throw new Error(
                "Los datos guardados no tienen un formato válido."
            );
        }

        return consultations;
    };

    // Mostrar consultas en la tabla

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

    // Cargar historial inicial

    let consultations = [];

    try {

        consultations = loadConsultations();

        renderConsultations(consultations);

    } catch (error) {

        console.error(
            "No se pudieron leer las consultas guardadas.",
            error
        );

        const submitButton = consultationForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton instanceof HTMLButtonElement) {
            submitButton.disabled = true;
        }

        showMessage(
            storageMessage,
            "No se pudo leer el historial guardado. Revisa el almacenamiento local de este navegador."
        );
    }

    // Búsqueda dinámica

    searchInput?.addEventListener("input", () => {
        renderConsultations(consultations);
    });

    // Registrar una nueva consulta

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

            showMessage(
                formMessage,
                "Completa tu nombre y el mensaje antes de enviar."
            );

            return;
        }

        const updatedConsultations = [
            consultation,
            ...consultations
        ];

        try {

            window.localStorage.setItem(
                storageKey,
                JSON.stringify(updatedConsultations)
            );

            consultations = updatedConsultations;

            consultationForm.reset();

            renderConsultations(consultations);

            showMessage(
                formMessage,
                `Solicitud guardada en este navegador con folio ${consultation.id}.`
            );

            showMessage(storageMessage, "");

        } catch (error) {

            console.error(
                "No se pudo guardar la consulta en el navegador.",
                error
            );

            showMessage(
                formMessage,
                "No se pudo guardar la solicitud. Revisa el espacio disponible y los permisos de almacenamiento del navegador."
            );
        }
    });
}


// ==========================================
// REGISTRO E INICIO DE SESIÓN
// ==========================================

const loginForm = document.querySelector('[data-auth-form="login"]');
const registerForm = document.querySelector('[data-auth-form="register"]');
const authTitle = document.querySelector("[data-auth-title]");

if (
    loginForm instanceof HTMLFormElement &&
    registerForm instanceof HTMLFormElement
) {

    // Cuentas temporales de demostración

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

    // Alternar entre inicio de sesión y registro

    const showForm = (mode) => {

        const registering = mode === "register";

        loginForm.hidden = registering;

        registerForm.hidden = !registering;

        if (authTitle) {

            authTitle.textContent = registering
                ? "Crear cuenta"
                : "Iniciar sesión";
        }

        showMessage(loginMessage, "");
        showMessage(registerMessage, "");

        const activeForm = registering
            ? registerForm
            : loginForm;

        activeForm.querySelector("input")?.focus();
    };

    // Validar coincidencia de contraseñas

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

    registerPassword?.addEventListener(
        "input",
        validatePasswordConfirmation
    );

    confirmPassword?.addEventListener(
        "input",
        validatePasswordConfirmation
    );

    document.querySelector("[data-show-register]")?.addEventListener(
        "click",
        () => {
            showForm("register");
        }
    );

    document.querySelector("[data-show-login]")?.addEventListener(
        "click",
        () => {
            showForm("login");
        }
    );

    // Registro de usuarios

    registerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        validatePasswordConfirmation();

        if (!registerForm.reportValidity()) {
            return;
        }

        const name = registerForm.elements
            .namedItem("name").value.trim();

        const email = registerForm.elements
            .namedItem("email").value.trim().toLowerCase();

        const password = registerPassword.value;

        if (!name) {

            showMessage(
                registerMessage,
                "Escribe tu nombre para crear la cuenta."
            );

            return;
        }

        if (accounts.some((account) => account.email === email)) {

            showMessage(
                registerMessage,
                "Ya existe una cuenta con ese correo en esta sesión."
            );

            return;
        }

        accounts.push({
            name,
            email,
            password
        });

        registerForm.reset();

        showForm("login");

        loginForm.elements.namedItem("email").value = email;

        showMessage(
            loginMessage,
            "Te registraste correctamente. Ya puedes iniciar sesión. La cuenta solo se conserva mientras esta página esté abierta."
        );
    });

    // Inicio de sesión

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!loginForm.reportValidity()) {
            return;
        }

        const email = loginForm.elements
            .namedItem("email").value.trim().toLowerCase();

        const password = loginForm.elements
            .namedItem("password").value;

        const account = accounts.find(
            (registeredAccount) =>
                registeredAccount.email === email &&
                registeredAccount.password === password
        );

        showMessage(
            loginMessage,
            account
                ? `Inicio de sesión correcto. Bienvenido/a, ${account.name}.`
                : "Correo o contraseña incorrectos. Si aún no tienes cuenta, regístrate primero."
        );
    });
}


// ==========================================
// INFORMACIÓN DE USUARIO
// ==========================================

const profileForm = document.querySelector("[data-profile-form]");

if (profileForm instanceof HTMLFormElement) {

    const profileMessage = profileForm.querySelector("[data-form-message]");

    const phoneInput = profileForm.elements.namedItem("phone");

    let profile = Object.fromEntries(new FormData(profileForm));

    profileForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!profileForm.reportValidity()) {
            return;
        }

        const formData = new FormData(profileForm);

        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();

        if (!profileMessage) {
            return;
        }

        if (!name) {

            profileMessage.textContent =
                "Introduce un nombre válido.";

            return;
        }

        const phonePattern = /^(?:\+504[\s-]?)?\d{4}[\s-]?\d{4}$/;

        if (!phonePattern.test(phone)) {

            profileMessage.textContent =
                "Introduce un teléfono válido de 8 dígitos.";

            return;
        }

        profile = {
            name,
            email,
            phone
        };

        profileForm.elements.namedItem("name").value = profile.name;

        profileForm.elements.namedItem("email").value = profile.email;

        phoneInput.value = profile.phone;

        profileMessage.textContent =
            `Cambios guardados temporalmente. Gracias, ${profile.name}.`;
    });

    profileForm.addEventListener("input", () => {

        if (profileMessage) {
            profileMessage.textContent = "";
        }
    });
}