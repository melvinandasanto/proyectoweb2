const routes = {
    inicio: "index.html",
    nosotros: "pages/nosotros.html",
    semillas: "pages/semillas.html",
    insumos: "pages/insumos.html",
    frutos: "pages/frutos.html",
    maquila: "pages/maquila.html",
    consultas: "pages/consultas-reportes.html",
    login: "pages/login.html",
    pedidos: "pages/pedidos.html",
    seguimiento: "pages/seguimiento-pedidos.html",
    usuario: "pages/informacion-usuario.html"
};

const navigation = {
    headerLinks: [
        {
            label: "Inicio",
            url: routes.inicio
        },
        {
            label: "Nosotros",
            url: routes.nosotros
        },
        {
            label: "Productos",
            url: routes.semillas,
            children: [
                { label: "Semillas", url: routes.semillas },
                { label: "Insumos", url: routes.insumos },
                { label: "Frutos", url: routes.frutos }
            ]
        },
        {
            label: "Maquila",
            url: routes.maquila
        },
        {
            label: "Consultas",
            url: routes.consultas
        },
        {
            label: "Ingresar",
            url: routes.login,
            className: "nav-action"
        }
    ],

    footerGroups: [
        {
            title: "Explora",
            links: [
                { label: "Inicio", url: routes.inicio },
                { label: "Nosotros", url: routes.nosotros },
                { label: "Insumos", url: routes.insumos },
                { label: "Semillas", url: routes.semillas },
                { label: "Frutos", url: routes.frutos }
            ]
        },
        {
            title: "Servicios y portal",
            links: [
                { label: "Maquila", url: routes.maquila },
                { label: "Consultas y reportes", url: routes.consultas },
                { label: "Iniciar sesión", url: routes.login },
                { label: "Pedidos", url: routes.pedidos },
                { label: "Seguimiento", url: routes.seguimiento }
            ]
        }
    ]
};

export { routes };

export default navigation;