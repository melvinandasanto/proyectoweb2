import navigation from "./shared/navigation.js";
import inicio from "./pages/inicio.js";
import insumos from "./pages/insumos.js";
import semillas from "./pages/semillas.js";
import frutos from "./pages/frutos.js";
import maquila from "./pages/maquila.js";
import nosotros from "./pages/nosotros.js";
import consultas from "./pages/consultas.js";
import pedidos from "./pages/pedidos.js";

const getPageContext = (pagePath) => {
    switch (pagePath) {
        case "/index.html":
            return {
                ...navigation,
                ...inicio
            };

        case "/pages/insumos.html":
            return {
                ...navigation,
                ...insumos
            };

        case "/pages/semillas.html":
            return {
                ...navigation,
                ...semillas
            };

        case "/pages/frutos.html":
            return {
                ...navigation,
                ...frutos
            };

        case "/pages/maquila.html":
            return {
                ...navigation,
                ...maquila
            };

        case "/pages/nosotros.html":
            return {
                ...navigation,
                ...nosotros
            };

        case "/pages/consultas-reportes.html":
            return {
                ...navigation,
                ...consultas
            };
        case "/pages/pedidos.html":
            return {
                ...navigation,
                ...pedidos
            };

        default:
            return {
                ...navigation
            };
    }
};

export default getPageContext;