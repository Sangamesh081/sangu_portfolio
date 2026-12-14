# Sangamesh Naganur — React Portfolio

A responsive personal portfolio built with React and Vite, based on the supplied resume.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code or a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Customize

- Main portfolio content: `src/App.jsx`
- Styling and responsive layout: `src/styles.css`
- Profile photo: `src/assets/profile-photo.jpg`
- Resume PDF: `public/resume.pdf`

The project cards intentionally use only project information present in the supplied resume; add repository/demo URLs in `src/App.jsx` when you have public links available.
