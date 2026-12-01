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
