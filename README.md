# Muestras Plantas: Herbario Azuay specimen explorer

A custom Drupal module that powers the public plant specimen catalog of the **Herbario Azuay** (Universidad del Azuay, Ecuador).

It lets visitors search the herbarium's specimens and open a detail page for each one, with photos, a location map, taxonomy and related specimens. Each page is built to be indexed by search engines and shared on social media.

🔗 **Live:** [herbario.uazuay.edu.ec](https://herbario.uazuay.edu.ec)

<!-- Add a screenshot: save it as docs/screenshot.png and uncomment the next line -->
<!-- ![Specimen search](docs/screenshot.png) -->

## Features

- **Instant search.** A Vue.js search UI queries the herbarium REST API by scientific or common name, with no page reloads.
- **Specimen detail pages.** Twig templates show taxonomy (family, genus, species), collection data, altitude, conservation status, uses and a photo gallery, organized in tabs.
- **Location map.** A Google Maps view shows where each specimen was collected.
- **Related specimens.** Up to 4 specimens of the same genus or family are suggested on every detail page.
- **SEO-friendly URLs.** Readable slugs such as `/muestras/espeletia-pycnophylla-1234`. Legacy numeric URLs redirect with a **301** so existing rankings are kept.
- **Dynamic SEO metadata.** Each specimen gets its own `<title>`, meta description, canonical URL, **Open Graph** and **Twitter Card** tags, including the specimen photo. These replace the generic tags set by the Metatag module on those routes.
- **Local business metadata.** Location and contact tags for the herbarium.

## Tech stack

| Layer | Technology |
|---|---|
| CMS | Drupal 8, 9, 10 and 11 (`core_version_requirement: ^8 \|\| ^9 \|\| ^10 \|\| ^11`) |
| Backend | PHP, Drupal controllers and routing, `hook_page_attachments_alter`, `hook_preprocess_html` |
| Templates | Twig |
| Frontend | Vue.js, Axios, jQuery UI (tabs) |
| Data | External REST API (`herbario-admin.uazuay.edu.ec/api`) |
| Maps | Google Maps JavaScript API |

## Routes

| Path | Description |
|---|---|
| `/home` | Specimen search page |
| `/muestras/{slug}-{id}` | Specimen detail page |
| `/muestras/{id}` | Redirects (301) to the slug URL |
| `/muestras/detalle/{id}` | Legacy URL, redirects (301) to the slug URL |

## Project structure

```
muestras_plantas/
├── muestras_plantas.info.yml        # Module definition
├── muestras_plantas.routing.yml     # Routes and redirects
├── muestras_plantas.libraries.yml   # CSS/JS libraries (Vue, Axios, Maps)
├── muestras_plantas.module          # Theme hooks, API client, SEO metadata
├── src/Controller/
│   ├── MuestrasController.php        # Search page
│   └── MuestrasDetalleController.php # Detail page, slugs, related specimens
├── templates/
│   ├── muestra.html.twig             # Search UI
│   └── muestra-detalle.html.twig     # Specimen detail
├── js/                               # Vue app and tabs
└── css/style.css
```

## Installation

1. Copy the module into your Drupal site:
   ```bash
   cd web/modules/custom
   git clone https://github.com/cesar878/muestras-plantas.git muestras_plantas
   ```
2. Enable it:
   ```bash
   drush en muestras_plantas -y
   drush cr
   ```
3. Visit `/home` to open the search page.

## Configuration

- **API endpoint:** the module reads data from `https://herbario-admin.uazuay.edu.ec/api`. To use another data source, change the URLs in `muestras_plantas.module`, `src/Controller/MuestrasDetalleController.php` and `js/index.js`.
- **Google Maps:** set your own API key in `muestras_plantas.libraries.yml`, and restrict it by HTTP referrer in the Google Cloud Console.

## Author

**César Vele**: Drupal developer and DevOps engineer.
[cesarvele.me](https://www.cesarvele.me) · [LinkedIn](https://www.linkedin.com/in/cesar-vele) · [GitHub](https://github.com/cesar878)
