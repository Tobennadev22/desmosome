# Desmosome website

Next.js (App Router) site for desmosomeresearch.com.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Where things are

| Folder | Contents |
| --- | --- |
| `src/app` | One folder per page, plus the shared layout and 404 page |
| `src/components` | Shared components, grouped by `layout`, `charts`, `services`, `impact` and `detail` |
| `src/data` | Site copy: services, projects, team, testimonials, legal pages, links |
| `src/lib` | Helpers for colours, icons, SVG geometry and mailto links |
| `src/styles` | Stylesheets, imported in order by `src/app/globals.css` |

To edit a service or impact project, change its summary (`services.js` or `impactProjects.js`)
and its detail page content (`serviceDetails.js` or `impactProjectDetails.js`).

The contact and newsletter forms open the visitor's email app; nothing is sent to a server.
