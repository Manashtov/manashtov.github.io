const projectsData = [
    {
        id: 10,
        title: "Nexo",
        description: {
            es: "Software ERP",
            en: "ERP Software"
        },
        tech: ["Next.js", "React", "Tailwind CSS", "Supabase", "PostgreSQL", "Typescript", "Node.js"],
        link: "#",
        images: [
            "assets/projects/ERP/1.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
{
        id: 9,
        title: "Rima",
        description: {
            es: "Sintetizador wavetable centrado en la música urbana",
            en: "Wavetable Synthesizer for Urban Music"
        },
        tech: ["Rust", "Next.js", "React", "Tailwind CSS", "Supabase", "Python", "Flask", "Typescript", "Node.js"],
        link: "#",
        images: [
            "assets/projects/rima/1.png",
            "assets/projects/rima/2.png",
            "assets/projects/rima/3.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 8,
        title: "Controlalo",
        description: {
            es: "Sistema de gestión financiera de escritorio para registrar, visualizar y controlar ingresos, gastos y transacciones recurrentes de una pyme. Incluye paneles financieros interactivos, seguimiento por categorías personalizables y respaldos cifrados.",
            en: "Desktop financial management system to record, visualise, and control income, expenses, and recurring transactions for SMEs. Features interactive financial dashboards, customisable category tracking, and encrypted backups."
        },
        tech: ["Python", "PyQt6", "SQLite"],
        link: "#",
        images: [
            "assets/projects/controlalo/1.png",
            "assets/projects/controlalo/2.png",
            "assets/projects/controlalo/3.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 7,
        title: "Presupuestalo",
        description: {
            es: "Aplicación de escritorio para crear, calcular y emitir cotizaciones comerciales profesionales de forma autónoma y sin conexión a internet. Con generación de documentos PDF y códigos QR de verificación instantánea. Soporta múltiples monedas, temas claro/oscuro y exportación a planilla Excel.",
            en: "Desktop application to create, calculate, and issue professional commercial quotes completely offline. Features PDF document generation and instant QR code verification. Supports multiple currencies, light/dark themes, and Excel spreadsheet export."
        },
        tech: ["Python", "PySide6", "QtAwesome"],
        link: "#",
        images: [
            "assets/projects/presupuestalo/1.png",
            "assets/projects/presupuestalo/2.png",
            "assets/projects/presupuestalo/3.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 6,
        title: "ComparaCL",
        description: {
            es: "Plataforma web scraper para cotizar y comparar precios de hardware y componentes de PC en Chile. Automatiza la extracción de datos de múltiples tiendas, normalizando la información para servirla a través de una API REST propia hacia una interfaz moderna, categorizada y con filtros avanzados.",
            en: "Web scraper platform to quote and compare PC hardware prices in Chile. Automates data extraction from multiple stores, normalising information to serve it via a custom REST API to a modern, categorised interface with advanced filters."
        },
        tech: ["Python", "Flask", "Web Scraping", "JavaScript ES6+", "Tailwind CSS", "REST API", "CI/CD", "GitHub Actions"],
        link: "#",
        images: [
            "assets/projects/compara/1.png",
            "assets/projects/compara/2.png",
            "assets/projects/compara/3.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 1,
        title: "CLZip",
        description: {
            es: "Herramienta de compresión y archivado multiplataforma, alternativa open source a PeaZip. Diseñada con arquitectura por capas e incluye un instalador profesional con Inno Setup.",
            en: "Cross-platform compression and archiving tool, open-source alternative to PeaZip. Designed with layered architecture and includes a professional Inno Setup installer."
        },
        tech: ["Python 3", "PyQt6", "zipfile", "tarfile", "shutil", "CI/CD", "GitHub Actions", "Inno Setup 6", "PowerShell"],
        link: "https://github.com/Manashtov/CLZip",
        images: [
            "assets/projects/CLZip/clzip.png",
            "assets/projects/CLZip/clzip 2.png",
            "assets/projects/CLZip/clzip 3.png",
            "assets/projects/CLZip/clzip 4.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 5,
        title: "MouseHub",
        description: {
            es: "Software de escritorio que emula la funcionalidad de Logitech G Hub para ratones genéricos. Permite el mapeo avanzado de botones, perfiles por aplicación y macros.",
            en: "Desktop software emulating Logitech G Hub functionality for generic mice. Allows advanced button mapping, per-application profiles, and macro execution."
        },
        tech: {
            es: ["Python", "PyQt6", "pynput", "pywin32", "Hooks Nativos"],
            en: ["Python", "PyQt6", "pynput", "pywin32", "Native Hooks"]
        },
        link: "#",
        images: [
            "assets/projects/mousehub/mouse 1.png",
            "assets/projects/mousehub/mouse 2.png",
            "assets/projects/mousehub/mouse 3.png",
            "assets/projects/mousehub/mouse 4.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 2,
        title: "Conver6",
        description: {
            es: "Aplicación de escritorio para conversión de archivos de audio e imagen entre múltiples formatos. Cuenta con un pipeline de procesamiento desacoplado de la UI.",
            en: "Desktop application for audio and image file conversion across multiple formats. Features a processing pipeline decoupled from the UI."
        },
        tech: ["Python 3", "PyQt6", "pydub", "Pillow", "FFmpeg", "CI/CD", "GitHub Actions"],
        link: "https://github.com/Manashtov/conver6",
        images: [
            "assets/projects/conver6/conver6.png",
            "assets/projects/conver6/conver6_2.png"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 3,
        title: "Lira Converter",
        description: {
            es: "Aplicación móvil de conversión de divisas en tiempo real. Se integra con la API REST de ExchangeRate-API para mantener los valores actualizados.",
            en: "Real-time currency conversion mobile app. Integrates with ExchangeRate-API REST service to keep values updated."
        },
        tech: ["Ionic", "Vue.js", "TypeScript", "REST API", "JSON", "Node.js"],
        link: "#",
        images: [
            "assets/projects/lira/lira 1.jpeg",
            "assets/projects/lira/lira 2.jpeg",
            "assets/projects/lira/lira 3.jpeg",
            "assets/projects/lira/lira 4.jpeg"
        ],
        status: { es: "Completado", en: "Completed" }
    },
    {
        id: 4,
        title: {
            es: "Conversor de Temperatura",
            en: "Temperature Converter"
        },
        description: {
            es: "Aplicación móvil rápida y eficiente para la conversión instantánea entre diversas escalas térmicas (Celsius, Fahrenheit, Kelvin y Rankine).",
            en: "Fast and efficient mobile application for instant conversion between various thermal scales (Celsius, Fahrenheit, Kelvin, and Rankine)."
        },
        tech: ["Ionic", "Vue.js", "TypeScript"],
        link: "#",
        images: [
            "assets/projects/temp/temp 1.jpeg",
            "assets/projects/temp/temp 2.jpeg",
            "assets/projects/temp/temp 3.jpeg"
        ],
        status: { es: "Completado", en: "Completed" }
    }
];