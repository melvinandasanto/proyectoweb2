import { routes } from "../shared/navigation.js";

const inicio = {
    products: [
        {
            number: "01",
            image: "./src/assets/producto-semillas.jpg",
            alt: "Variedad de semillas agrícolas",
            category: "PRODUCTOS AGRÍCOLAS",
            title: "Semillas",
            description: "Encuentra semillas para diferentes cultivos y necesidades de producción.",
            linkText: "Explorar semillas",
            url: routes.semillas
        },
        {
            number: "02",
            image: "./src/assets/producto-insumos.jpg",
            alt: "Insumos utilizados en la producción agrícola",
            category: "CUIDADO Y NUTRICIÓN",
            title: "Insumos",
            description: "Productos destinados al cuidado, nutrición y desarrollo de los cultivos.",
            linkText: "Explorar insumos",
            url: routes.insumos
        },
        {
            number: "03",
            image: "./src/assets/producto-frutos.jpg",
            alt: "Frutos frescos de producción agrícola",
            category: "PRODUCCIÓN NATURAL",
            title: "Frutos",
            description: "Conoce nuestra oferta de frutos y productos disponibles de origen agrícola.",
            linkText: "Explorar frutos",
            url: routes.frutos
        }
    ],

    services: [
        {
            number: "01",
            category: "SERVICIOS AGRÍCOLAS",
            image: "./src/assets/servicio-compost.jpg",
            alt: "Producción de compost y abonos orgánicos",
            title: "Compost y abonos orgánicos",
            description: "Producción de compost y abonos orgánicos de alta calidad, orientados a mejorar la fertilidad del suelo y favorecer el crecimiento vegetal.",
            linkText: "Conocer más",
            url: routes.insumos
        },
        {
            number: "02",
            category: "SERVICIOS AGRÍCOLAS",
            image: "./src/assets/servicio-maquila.jpg",
            alt: "Plántulas cultivadas en bandejas de vivero",
            title: "Maquila de plántulas",
            description: "Servicio especializado en el maquilado de plántulas, acompañando las primeras etapas del desarrollo de los cultivos.",
            linkText: "Conocer más",
            url: routes.maquila
        }
    ],

    exploreGroups: [
        {
            title: "Conoce INSAVA",
            cards: [
                {
                    icon: "🌿",
                    title: "Nosotros",
                    description: "Conoce nuestra empresa y compromiso agrícola.",
                    linkText: "Explorar",
                    url: routes.nosotros
                },
                {
                    icon: "🌱",
                    title: "Insumos",
                    description: "Descubre nuestros insumos y abonos orgánicos.",
                    linkText: "Explorar",
                    url: routes.insumos
                },
                {
                    icon: "🌾",
                    title: "Semillas",
                    description: "Conoce las opciones disponibles para tus cultivos.",
                    linkText: "Explorar",
                    url: routes.semillas
                },
                {
                    icon: "🍃",
                    title: "Frutos",
                    description: "Explora nuestra sección de frutos.",
                    linkText: "Explorar",
                    url: routes.frutos
                },
                {
                    icon: "🪴",
                    title: "Maquila",
                    description: "Conoce nuestro servicio de maquilado de plántulas.",
                    linkText: "Explorar",
                    url: routes.maquila
                },
                {
                    icon: "📋",
                    title: "Consultas y reportes",
                    description: "Consulta información y reportes del portal.",
                    linkText: "Explorar",
                    url: routes.consultas
                }
            ]
        },
        {
            title: "Acceso al portal",
            groupClass: "portal-group",
            gridClass: "portal-grid",
            cards: [
                {
                    icon: "🔐",
                    title: "Iniciar sesión",
                    description: "Accede al área de usuario.",
                    linkText: "Ingresar",
                    url: routes.login
                },
                {
                    icon: "👤",
                    title: "Información de usuario",
                    description: "Consulta la información de tu perfil.",
                    linkText: "Explorar",
                    url: routes.usuario
                },
                {
                    icon: "📦",
                    title: "Pedidos",
                    description: "Consulta la sección de pedidos.",
                    linkText: "Explorar",
                    url: routes.pedidos
                },
                {
                    icon: "🚚",
                    title: "Seguimiento de pedidos",
                    description: "Consulta la sección de seguimiento.",
                    linkText: "Explorar",
                    url: routes.seguimiento
                }
            ]
        }
    ]
};

export default inicio;