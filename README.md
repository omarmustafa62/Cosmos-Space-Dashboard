# Cosmos — Space Dashboard

A space dashboard built with vanilla JavaScript that brings live space data into one dark-themed interface: NASA's Astronomy Picture of the Day, the upcoming rocket launches, and a reference section for the eight planets.

## Highlights
- Astronomy Picture of the Day loaded automatically, falling back to yesterday's picture when today's is not published yet
- Date picker to open any earlier date, showing the picture, title, date, explanation and copyright
- Button to open the full-resolution image when NASA provides one
- Featured next launch with its provider, launch date and time in UTC, pad, country and mission description
- Launch grid for the following launches, with status, provider, rocket, date, time and location, and a placeholder image when a launch has no picture
- Planet explorer: click a planet to load its photo and description, with distance, radius, mass, density, orbital period, rotation, gravity, moons, volume, perihelion, aphelion, eccentricity, inclination, axial tilt, average temperature and escape velocity
- Static comparison table of all eight planets: distance, diameter, mass, orbital period, moons and type
- Sidebar navigation between the three sections

## Built With
- HTML5
- CSS3, compiled Tailwind CSS
- Vanilla JavaScript, fetch and async/await
- Font Awesome
- Google Fonts, Space Grotesk and Inter
- NASA APOD API, The Space Devs API and a public solar-system data endpoint

## Run Locally
Clone the repository, then open `index.html` in a browser.

## Project Structure
- `index.html` — page markup for the three sections
- `assets/css/style.css` — compiled Tailwind stylesheet
- `assets/js/index.js` — data fetching and rendering for all three sections
- `assets/images/` — planet images and placeholders

> All data comes from public space APIs at runtime; the dashboard has no backend of its own and needs an internet connection.

Created by **Omar Mustafa**.
