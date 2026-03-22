# Marvels Fitness Website

A modern, responsive gym website for **Marvels Fitness**, inspired by the energetic visual style of cult.fit.

## Features

- Full-width hero section with dark image overlay
- Sections: About, Services, Class Schedule, Trainers, Plans, Gallery, Testimonials, Contact
- Dark modern theme with teal/violet accents and bold sans-serif typography
- Premium membership card gradient highlight
- Hover effects and smooth scroll-reveal transitions
- Mobile-friendly responsive layout

## Project Structure

- `index.html` - Main page and all sections
- `styles.css` - Complete styling and responsive design
- `script.js` - Mobile menu and reveal-on-scroll interactions
- `assets/gallery/` - Drop your 6 PNG gallery images here

## Gallery Image Setup (PNG)

Copy your images into:

- `assets/gallery/`

Use these exact file names so they reflect automatically on the website:

- `gallery-1.png`
- `gallery-2.png`
- `gallery-3.png`
- `gallery-4.png`
- `gallery-5.png`
- `gallery-6.png`

## How To Start The Server

### Option 1: Python (Recommended)

From the project folder, run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open:

- `http://127.0.0.1:8000`

### Option 2: Another Port (if 8000 is busy)

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Then open:

- `http://127.0.0.1:5500`

## Stop The Server

In the terminal where the server is running, press:

- `Ctrl + C`

## Troubleshooting

- If you see `ERR_CONNECTION_REFUSED`, ensure the server command is still running in the terminal.
- Try `127.0.0.1` instead of `localhost`.
- If needed, switch to a different port (`5500`, `8080`, etc.).

## Requirements

- Python 3.x installed
