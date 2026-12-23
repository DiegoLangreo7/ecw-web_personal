```text
+--------------------------------------------------------------+
|                                                              |
|    +---------+    ___ ___ ___  ___  ___  _  _   _   _        |
|    | o o o   |   | _ \ __| _ \/ __|/ _ \| \| | /_\ | |       |
|    +---------+   |  _/ _||   /\__ \ (_) | .` |/ _ \| |__     |
|    |  < / >  |   |_| |___|_|_\|___/\___/|_|\_/_/ \_\____|    |
|    +---------+                                               |
|                                                              |
|   > Sitio web personal estatico en Astro (ES / EN / AST)     |
|                                                              |
+--------------------------------------------------------------+
```

---

## Qué es

Sitio web personal estático desarrollado con **Astro** siguiendo criterios de **estándares web, accesibilidad (WCAG), usabilidad y rendimiento**, con navegación multilingüe, buscador integrado y contenido multimedia accesible.

- **Web en producción:** [uo294255.netlify.app](https://uo294255.netlify.app/)
- **Soporte trilingüe:** Español (`/`), Inglés (`/en/`) y Asturiano (`/ast/`), con enlaces `hreflang` y cambio de idioma sincronizado página a página.
- **Accesibilidad y estándares:** HTML5 semántico (sin `div`/`span` innecesarios), enlace de salto al contenido principal, navegación por teclado, mapa del sitio, página de ayuda y vídeo con subtítulos `.vtt` en los tres idiomas.
- **Diseño responsive y buscador:** hojas de estilo CSS propias optimizadas para escritorio y móvil, más buscador interno en cliente.

```text
MIW-ECW-PW/
|-- astro.config.mjs          # Configuracion de Astro y URL de produccion
|-- package.json              # Astro 7 (Node >= 22.12)
|-- public/
|   |-- audios/               # Pistas de audio (.mp3)
|   |-- videos/               # Video y subtitulos accesibles (.vtt ES/EN/AST)
|   +-- web.config            # Configuracion de tipos MIME
+-- src/
    |-- layouts/Layout.astro  # Layout comun, navegacion, SEO hreflang y a11y
    |-- styles/global.css     # Estilos globales responsive
    |-- assets/               # Imagenes optimizadas por Astro
    +-- pages/
        |-- *.astro           # Version en espanol
        |-- en/               # Version en ingles
        +-- ast/              # Version en asturiano
```

---

## Tecnologías

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-ES%20%7C%20EN%20%7C%20AST-2ea44f?style=flat-square)
![Accessibility](https://img.shields.io/badge/A11y-WCAG-005A9C?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## Cómo probarlo

Requiere **Node.js 22.12 o superior**.

```bash
git clone https://github.com/DiegoLangreo7/MIW-ECW-PW.git
cd MIW-ECW-PW
npm install
npm run dev
```

Para generar y previsualizar el build estático de producción:

```bash
npm run build
npm run preview
```

---

## Autor

- **Diego García González** ([@DiegoLangreo7](https://github.com/DiegoLangreo7))
