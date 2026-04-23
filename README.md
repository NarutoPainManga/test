# Task Tracker

A lightweight task app built with plain HTML, CSS, and JavaScript. It is designed as a simple starter project for testing GitHub and Codex workflows.

## Features

- Add tasks
- Assign low, medium, or high priority
- Add optional due dates
- Mark tasks complete
- Filter by all, active, or completed
- Delete tasks
- Clear all completed tasks
- Persist tasks in `localStorage`

## Run locally

Open [index.html](./index.html) in a browser.

If you want a tiny local server, you can also run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Suggested GitHub flow

```bash
git init
git add .
git commit -m "Initial commit: add task tracker app"
```

After that, create a GitHub repository and push the branch.

## Example branch workflow

```bash
git checkout -b codex/my-feature
git add .
git commit -m "Add my feature"
git push -u origin codex/my-feature
```
