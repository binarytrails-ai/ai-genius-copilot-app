---
applyTo: "workshop/**,docs/**,README.md"
---

# Workshop authoring guidelines

These rules apply to the workshop site (`docs/`) and lab content (`workshop/`), not to the todo app in `src/client/`.

## Agent notes

- Explore the project before generating content
- Do not generate summary markdown files when a task is done
- **Do not commit or push changes unless the user explicitly asks**

## Lab content

- Labs live in `workshop/`: `README.md` (overview), `00-prereqs.md`, and one file per lab (`lab-01.md`, `lab-02.md`, `lab-03.md`)
- Each file starts with front matter (`summary`, optional `level`, `duration`); the site shows these in the page's title band
- The first `# ` heading is the page title
- Keep each lab achievable in its stated time and end it with success criteria
- Use GitHub alerts (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]`) and put Copilot prompts in fenced `text` blocks so the site adds a Copy button
- Place images in `workshop/images/`

## Site

- `docs/index.html` is the landing page; its lab cards must match the labs in `workshop/`
- `docs/step.html` renders the markdown; update its `steps` array when adding, removing or renaming a lab
- The site deploys to GitHub Pages on push to `main`
