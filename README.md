# Taskflow — Personal Todo App

Taskflow is a clean, responsive task manager built with **HTML, CSS and vanilla JavaScript**. It helps users organize everyday work, track progress and keep tasks saved between visits.

## Features

- Add tasks with Normal, High or Low priority.
- Mark tasks as completed or active.
- Filter the list by All tasks, In progress and Completed.
- Delete individual tasks or clear all completed tasks.
- View live task counts and a completion progress bar.
- Persist tasks in the browser with `localStorage`.
- Responsive layout for desktop, tablet and mobile.

## Tech stack

- HTML5 for semantic structure.
- CSS3 for layout, styling and responsive behavior.
- Vanilla JavaScript for task management and DOM interactions.
- Browser `localStorage` for local persistence.

## Run locally

1. Clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in your browser, or use the VS Code Live Server extension.

No package installation or build step is required.

## Project structure

```text
taskflow-todo/
├── index.html
├── styles.css
├── script.js
├── README.md
├── PROJECT-SPEC.md
└── .github/
    └── workflows/
        └── pages.yml
```

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`. Every push to `main` automatically deploys the site to GitHub Pages.

After the first successful deployment, the website is available at:

https://seydinandiaye60-ux.github.io/taskflow-todo/

## Data and privacy

Tasks are stored in the current browser using `localStorage`. They are not uploaded to a server and will not automatically sync between devices. Clearing browser storage may remove saved tasks.

## Author

Created as a mini-app project to practice front-end development and AI-assisted coding.
