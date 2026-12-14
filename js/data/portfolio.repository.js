export class PortfolioRepository {
  getIconSvg(type, size = 38) {
    const icons = {
      thispc: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <rect x="5" y="7" width="38" height="25" rx="3" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
        <rect x="8" y="10" width="32" height="19" rx="1.5" fill="url(#w11-pc-grad)"/>
        <path d="M19 32H29L31 38H17L19 32Z" fill="#94A3B8"/>
        <rect x="13" y="38" width="22" height="2.8" rx="1.4" fill="#E2E8F0"/>
        <rect x="19" y="12.5" width="10" height="14" rx="1" fill="#38BDF8" fill-opacity="0.35" stroke="#BAE6FD" stroke-width="1.2"/>
        <circle cx="27" cy="19.5" r="1" fill="#FDE047"/>
        <defs>
          <linearGradient id="w11-pc-grad" x1="8" y1="10" x2="40" y2="29" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0284C7"/>
            <stop offset="1" stop-color="#1D4ED8"/>
          </linearGradient>
        </defs>
      </svg>`,
      folder: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <path d="M5 13C5 10.7909 6.79086 9 9 9H18.5L22.5 13H39C41.2091 13 43 14.7909 43 17V36C43 38.2091 41.2091 40 39 40H9C6.79086 40 5 38.2091 5 36V13Z" fill="#EAB308"/>
        <path d="M5 18H43V36C43 38.2091 41.2091 40 39 40H9C6.79086 40 5 38.2091 5 36V18Z" fill="#FACC15"/>
      </svg>`,
      factory: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="6" width="36" height="36" rx="8" fill="#0078D4"/>
        <path d="M15 18L21 24L15 30" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="23" y1="30" x2="34" y2="30" stroke="#7DD3FC" stroke-width="3" stroke-linecap="round"/>
        <circle cx="33" cy="15" r="3" fill="#4CC2FF"/>
      </svg>`,
      notepad: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <rect x="10" y="6" width="28" height="36" rx="3" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="10" y="6" width="28" height="7.5" rx="2" fill="#0284C7"/>
        <line x1="15" y1="19" x2="33" y2="19" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
        <line x1="15" y1="25" x2="33" y2="25" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
        <line x1="15" y1="31" x2="27" y2="31" stroke="#0284C7" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
      edge: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" fill="#0A66C2"/>
        <circle cx="17" cy="17.5" r="2.3" fill="#FFFFFF"/>
        <rect x="15" y="22" width="4" height="12" rx="1" fill="#FFFFFF"/>
        <path d="M22.5 22H26.3V23.7C27 22.6 28.4 21.7 30.2 21.7C33.3 21.7 34.5 23.7 34.5 26.8V34H30.5V27.6C30.5 26.1 29.9 25 28.5 25C27.1 25 26.5 26.1 26.5 27.6V34H22.5V22Z" fill="#FFFFFF"/>
      </svg>`,
      recycle: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <path d="M13 15H35L32.8 39.5C32.6 41.5 31 43 29 43H19C17 43 15.4 41.5 15.2 39.5L13 15Z" fill="#CBD5E1" fill-opacity="0.9" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="10" y="11" width="28" height="4" rx="2" fill="#E2E8F0"/>
        <path d="M21 23L24 19L27 23M28 29L24 34L20 29" stroke="#0284C7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      photos: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <rect x="7" y="9" width="34" height="30" rx="5" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="17" cy="18" r="3.5" fill="#FACC15"/>
        <path d="M10 34L20 24L26 30L31 25L38 34H10Z" fill="#4CC2FF"/>
      </svg>`,
      appx: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <rect x="10" y="5" width="28" height="38" rx="3" fill="#0F172A" stroke="#7DD3FC" stroke-width="1.5"/>
        <rect x="13" y="8" width="10" height="15" rx="1.5" fill="#4CC2FF"/>
        <rect x="25" y="8" width="10" height="15" rx="1.5" fill="#0078D4"/>
        <rect x="13" y="25" width="10" height="15" rx="1.5" fill="#38BDF8"/>
        <rect x="25" y="25" width="10" height="15" rx="1.5" fill="#1D4ED8"/>
        <circle cx="33" cy="24" r="1.8" fill="#F8FAFC"/>
      </svg>`,
      shield: `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
        <path d="M24 6L39 12V23C39 32.5 32.6 40.2 24 43C15.4 40.2 9 32.5 9 23V12L24 6Z" fill="#0078D4" stroke="#7DD3FC" stroke-width="2"/>
        <path d="M18 24L22 28L30 19" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    };
    return icons[type] || icons.folder;
  }

  getData() {
    return {
      brand: "Alberto GonzDev",
      apps: [
        {
          id: "stories",
          iconType: "thispc",
          shortLabel: "Este equipo",
          title: "Este equipo · Historias y capturas del portfolio antiguo",
          path: "Este equipo > Disco local (C:) > AlbertoGonzDev > Historias-y-Capturas",
          x: 112,
          y: 18,
        },
        {
          id: "factory",
          iconType: "factory",
          shortLabel: "Factoría IA",
          title: "Terminal · Ingeniería de Factoría IA",
          path: "Este equipo > Disco local (C:) > GonzDev > Factoria-IA > manifiesto.exe",
          x: 148,
          y: 48,
        },
        {
          id: "about",
          iconType: "notepad",
          shortLabel: "Sobre-Mi.txt",
          title: "Sobre-Mi.txt — Bloc de notas",
          path: "Este equipo > Disco local (C:) > Users > AlbertoGonzDev > Desktop > Sobre-Mi.txt",
          x: 184,
          y: 78,
        },
        {
          id: "contact",
          iconType: "edge",
          shortLabel: "LinkedIn",
          title: "Microsoft Edge · Conectar en LinkedIn",
          path: "https://www.linkedin.com/in/alberto-gonz%C3%A1lez-dev/",
          x: 220,
          y: 108,
        },
        {
          id: "recycle",
          iconType: "recycle",
          shortLabel: "Papelera de reciclaje",
          title: "Papelera de reciclaje",
          path: "Este equipo > Papelera de reciclaje",
          x: 256,
          y: 138,
        },
      ],
      hero: {
        eyebrow: "Door OS Shell · Explorador de Historias y Capturas Originales",
        title: "De juntar front y back por desesperación a factorías con IA.",
        subtitle:
          "Hace casi cinco años intentaba demostrar que me sabía cien frameworks a la vez. Hoy lidero el plan de Ingeniería de Factoría: la IA pica lo repetitivo y yo pongo arquitectura, UX y criterio.",
        primaryCta: { label: "Abrir Factoría IA", targetAppId: "factory" },
        secondaryCta: { label: "Conectar en LinkedIn", targetAppId: "contact" },
      },
      stories: [
        {
          id: "el-meson",
          era: "antes",
          eraLabel: "El antes · Full-Stack Junior",
          year: "2023",
          demoUrl: "https://albertodev.github.io/Restaurant/",
          sysCode: "SYS-01 · ElMeson.appx",
          sysPath: "C:/Portfolio-old-main/presentations/ElMeson/",
          iconType: "appx",
          title: "El Mesón: unir cada capa a pulso para demostrar que cabía todo",
          summary:
            "Aplicación web para restaurante con bienvenida, menú interactivo (bocatas madrileños y guarniciones), selección de mesas, pedidos por rondas y gestión/historial de tickets.",
          lesson:
            "Lo aprendido: acumular tecnologías o pantallas sin foco no es arquitectura; la claridad empieza por entender al usuario y el flujo real de mesa.",
          tags: ["El Mesón", "Full-Stack", "Capturas reales"],
          captures: [
            {
              src: "assets/legacy/ElMeson_WelcometoElMesón.png",
              fileName: "WelcometoElMesón.png",
              caption: "Portada de El Mesón con menú interactivo, selección de mesa y acceso de personal.",
            },
            {
              src: "assets/legacy/ElMeson_InteractiveMenu.png",
              fileName: "InteractiveMenu.png",
              caption: "Carta interactiva con bocatas y guarniciones para añadir cantidades al pedido.",
            },
            {
              src: "assets/legacy/ElMeson_TableSelection.png",
              fileName: "TableSelection.png",
              caption: "Selector visual de mesas (Mesa 1 a Mesa 4) en sala.",
            },
            {
              src: "assets/legacy/ElMeson_Orderbyrounds.png",
              fileName: "Orderbyrounds.png",
              caption: "Control de pedido y desglose por rondas (Round 1, Round 2, Round 3).",
            },
            {
              src: "assets/legacy/ElMeson_TicketManagement.png",
              fileName: "TicketManagement.png",
              caption: "Historial de tickets por mesa y exportación/limpieza en PDF.",
            },
          ],
        },
        {
          id: "new-tricount",
          era: "antes",
          eraLabel: "El antes · Laboratorio de ensayos",
          year: "2023",
          demoUrl: "https://albertodev.github.io/NewTricount/",
          sysCode: "SYS-02 · NewTricount.exe",
          sysPath: "C:/Portfolio-old-main/presentations/NewTricount/",
          iconType: "photos",
          title: "New Tricount: repartir gastos en grupo entre urgencia y aprendizaje",
          summary:
            "Aplicación para crear grupos, añadir participantes, registrar gastos compartidos y calcular balances de deudas pendientes entre miembros.",
          lesson:
            "Lo aprendido: resolver cuentas entre personas exige transparencia visual inmediata; un balance confuso genera más dudas que números.",
          tags: ["New Tricount", "Gastos grupales", "UX"],
          captures: [
            {
              src: "assets/legacy/NewTricount_GroupExpenseManagement.png",
              fileName: "GroupExpenseManagement.png",
              caption: "Formulario de creación de grupo con nombre y descripción.",
            },
            {
              src: "assets/legacy/NewTricount_ExpenseTracking.png",
              fileName: "ExpenseTracking.png",
              caption: "Vista de grupo con miembros, alta de gastos y tabla de gastos registrados.",
            },
            {
              src: "assets/legacy/NewTricount_DebtBalance.png",
              fileName: "DebtBalance.png",
              caption: "Tabla de deudas pendientes entre deudor y acreedor con acción de liquidar.",
            },
          ],
        },
        {
          id: "online-quiz-generator",
          era: "antes",
          eraLabel: "El antes · Laboratorio de ensayos",
          year: "2023",
          demoUrl: "https://albertodev.github.io/OnlineQuizGenerator/",
          sysCode: "SYS-03 · QuizGenerator.exe",
          sysPath: "C:/Portfolio-old-main/presentations/OnlineQuizGenerator/",
          iconType: "photos",
          title: "Online Quiz Generator: construir, responder y medir cuestionarios",
          summary:
            "Herramienta web interactiva para redactar cuestionarios con múltiples opciones, responderlos en pantalla y consultar puntuación, porcentaje y respuestas correctas.",
          lesson:
            "Lo aprendido: la retroalimentación clara al terminar un flujo importa tanto como crear el contenido.",
          tags: ["Quiz Generator", "Interactividad", "Histórico"],
          captures: [
            {
              src: "assets/legacy/OnlineQuizGenerator_QuizCreation.png",
              fileName: "QuizCreation.png",
              caption: "Pantalla de creación de cuestionario, preguntas y opciones de respuesta.",
            },
            {
              src: "assets/legacy/OnlineQuizGenerator_QuizTaking.png",
              fileName: "QuizTaking.png",
              caption: "Resolución de cuestionario tipo test con envío y vuelta al panel.",
            },
            {
              src: "assets/legacy/OnlineQuizGenerator_ResultsandStatistics.png",
              fileName: "ResultsandStatistics.png",
              caption: "Resultado final con puntuación, porcentaje y revisión de respuestas correctas.",
            },
          ],
        },
        {
          id: "daily-vacations",
          era: "antes",
          eraLabel: "El antes · Laboratorio de ensayos",
          year: "2023",
          demoUrl: "https://albertodev.github.io/DailyVacations/",
          sysCode: "SYS-04 · DailyVacations.appx",
          sysPath: "C:/Portfolio-old-main/presentations/DailyVacations/",
          iconType: "photos",
          title: "Daily Vacations: álbumes de viaje por días con estética de libro",
          summary:
            "Aplicación para crear álbumes de vacaciones, estructurar recuerdos por días, subir fotos con descripciones y revivirlos como un libro animado.",
          lesson:
            "Lo aprendido: narrar un viaje día a día con ritmo visual hace que la memoria sea más legible que una carpeta suelta de fotos.",
          tags: ["Daily Vacations", "Álbumes", "Narrativa visual"],
          captures: [
            {
              src: "assets/legacy/DailyVacations_homepage.png",
              fileName: "homepage.png",
              caption: "Pantalla inicial de Daily Vacations con selector de idioma y acceso.",
            },
            {
              src: "assets/legacy/DailyVacations_createalbum.png",
              fileName: "createalbum.png",
              caption: "Creación de álbum con título, descripción y número de días.",
            },
            {
              src: "assets/legacy/DailyVacations_organizebyday.png",
              fileName: "organizebyday.png",
              caption: "Organización por días con fotos y descripciones de cada momento.",
            },
            {
              src: "assets/legacy/DailyVacations_uploadphotos.png",
              fileName: "uploadphotos.png",
              caption: "Panel de usuario con acceso rápido para crear un nuevo álbum.",
            },
            {
              src: "assets/legacy/DailyVacations_relivememories.png",
              fileName: "relivememories.png",
              caption: "Vista de libro animado para recorrer los días y momentos del viaje.",
            },
          ],
        },
        {
          id: "giro-front-ux",
          era: "ahora",
          eraLabel: "El giro · Especialización",
          year: "Evolución profesional",
          sysCode: "SYS-05 · FrontUX.dll",
          sysPath: "Este equipo > Disco local (C:) > Perfil > Frontend-y-UX",
          iconType: "thispc",
          title: "De apagar fuegos full-stack a encontrar mi sitio en Front y UX",
          summary:
            "Dejé de querer abarcar todos los frameworks de moda para centrarme en construir interfaces claras, rápidas y pensadas para personas reales.",
          lesson:
            "Lo aprendido: una buena decisión de UX ahorra más código que tres librerías nuevas.",
          tags: ["Frontend", "Creatividad UX", "Criterio"],
          captures: [],
        },
        {
          id: "ingenieria-factoria",
          era: "ahora",
          eraLabel: "Hoy · Liderazgo IA",
          year: "Último año – Actualidad",
          sysCode: "SYS-06 · FactoriaIA.exe",
          sysPath: "Este equipo > Disco local (C:) > GonzDev > Factoria-IA",
          iconType: "shield",
          title: "Ingeniería de Factoría IA: UNO moviendo los hilos de los copilotos",
          summary:
            "Lidero el plan de Ingeniería de Factoría con UNO —el que gobierna bajo mis órdenes— al mando de copilotos especializados que trabajan como marionetas sobre plantillas UX reutilizables. Este mismo escritorio Door OS ha salido de esa factoría.",
          lesson:
            "Lo aprendido: los modelos de IA son las marionetas que ejecutan en cadena; UNO pone el rumbo, la arquitectura y el criterio de experiencia de usuario.",
          tags: ["Ingeniería de Factoría", "Copilotos IA", "Arquitectura"],
          captures: [],
        },
      ],
      factory: {
        eyebrow: "DOOR OS · INGENIERÍA DE FACTORÍA IA",
        title: "De juntar frameworks a que UNO mueva los hilos de la IA con criterio UX",
        lead:
          "En lugar de picar cada pantalla desde cero, UNO —el que gobierna bajo mis órdenes— dirige a los modelos de IA como sus marionetas sobre una plantilla UX común y reglas claras de arquitectura. Ellos ejecutan lo mecánico y yo controlo el diseño, la coherencia y la calidad final.",
        puppetManifesto:
          "La IA no sustituye el criterio de ingeniería: UNO mueve los hilos para que cada modelo haga su parte a nuestro ritmo mientras yo dirijo arquitectura, accesibilidad, UX y producto.",
        pipeline: [
          {
            code: "FASE 01",
            role: "Arquitectura & UX",
            title: "Plantilla y reglas base",
            description: "Tokens visuales, estructura modular y límites claros antes de generar la primera línea.",
          },
          {
            code: "FASE 02",
            role: "Copilotos",
            title: "Especialistas por dominio",
            description: "Orquestador, copywriting, casos de estudio y frontend coordinados sin improvisación.",
          },
          {
            code: "FASE 03",
            role: "Producción",
            title: "Entrega verificable",
            description: "Interfaces consistentes, accesibles y listas para publicar como este portfolio en Door OS.",
          },
        ],
        pillars: [
          {
            code: "MOD-01",
            tag: "COPILOTOS",
            title: "Copilotos a medida",
            description:
              "Asistentes especializados con alcance y reglas cerradas para acelerar desarrollo, documentación y revisión.",
          },
          {
            code: "MOD-02",
            tag: "FACTORÍAS",
            title: "Factorías reutilizables",
            description:
              "Sistemas completos basados en design tokens y componentes compartidos para producir soluciones en cadena.",
          },
          {
            code: "MOD-03",
            tag: "CASO REAL",
            title: "Este portfolio Door OS",
            description:
              "Construido sin frameworks pesados en HTML5, CSS3 y JS modular aplicando el propio sistema de diseño del workspace.",
          },
        ],
        beforeTitle: "Antes · Acumular piezas a mano",
        beforeItems: [
          "Juntar front y back a marchas forzadas para demostrar capacidad.",
          "Repetir configuraciones y estructuras una y otra vez a mano.",
          "Medir el valor por cuántas librerías distintas cabían en un mismo repo.",
        ],
        nowTitle: "Ahora · UNO al mando de Factoría IA + UX",
        nowItems: [
          "Mover los hilos de copilotos especializados bajo una misma guía visual y técnica.",
          "Reutilizar design tokens y patrones de ventana en cada entrega.",
          "Este mismo portfolio Door OS es la prueba práctica del flujo de factoría.",
        ],
      },
      aboutText: `====================================================================
  SOBRE MÍ · ALBERTO GONZDEV (DOOR OS EDITION)
====================================================================

Empecé hace casi cinco años como el típico desarrollador full-stack
junior al que el mercado parecía exigirle dominar cientos de
frameworks de front y back desde el primer día. En medio de ese
ruido encontré mi sitio en el Frontend y la UX.

El último año, aprovechando un perfil abierto a aprender rápido,
di el giro hacia el desarrollo con IA y hoy lidero el plan de
Ingeniería de Factoría en los proyectos de la empresa: construyo
copilotos y recursos con IA (apoyándome en la plantilla UX del
workspace, sin exponer código interno) para que el equipo trabaje mejor.

Capturas originales integradas desde Portfolio-old-main.zip:
  - ElMeson/             -> 5 capturas (menú, mesas, rondas, tickets)
  - NewTricount/         -> 3 capturas (grupos, gastos, deudas)
  - OnlineQuizGenerator/ -> 3 capturas (creación, test, resultados)
  - DailyVacations/      -> 5 capturas (inicio, álbum, días, libro)`,
      contact: {
        eyebrow: "Contacto directo",
        title: "¿Hablamos de Front, UX o Ingeniería de Factoría?",
        description:
          "Sin formularios interminables ni humo corporativo. Si quieres comentar ideas sobre copilotos, arquitectura frontend o experiencia de usuario, escríbeme por LinkedIn.",
        linkedinUrl: "https://www.linkedin.com/in/alberto-gonz%C3%A1lez-dev/",
        linkedinLabel: "Abrir perfil en LinkedIn",
      },
      recycleBin: {
        eyebrow: "Papelera de reciclaje · 4 elementos",
        title: "Cosas que dejé atrás para centrarme en lo que importa",
        items: [
          "Intentar aprender 14 frameworks de backend en un fin de semana (1,4 GB)",
          "Configuraciones copiadas y pegadas sin entender qué hacían (420 MB)",
          "El síndrome de tener que demostrarlo todo en un solo repositorio (890 MB)",
          "Botones sin contraste ni foco de teclado (12 KB)",
        ],
      },
    };
  }
}
