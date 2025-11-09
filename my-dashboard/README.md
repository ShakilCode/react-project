# My Dashboard — React + Tailwind (Codespaces ready)

## Overview
A small dashboard UI demo built with React and Tailwind CSS. The project demonstrates reusable components (Navbar, Widget, MetricCard), routing across 5 pages, and a development environment configured for GitHub Codespaces using Docker.

## Pages
- Home
- Dashboard
- Analytics
- Settings
- Profile

## How to run (GitHub Codespaces)
1. Open this repository in GitHub.
2. Click the **Code** button → **Open with Codespaces** → **New codespace**.
3. Codespaces will automatically build the container (using `.devcontainer/Dockerfile`) and run the app.
4. Once the container starts, open the forwarded port `5173` in the Codespaces preview or open the port in the browser.

## Running locally (optional)
If you want to run it locally:
```bash
npm install
npm run dev
# Open http://localhost:5173
