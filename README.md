# Random Cat Viewer

A simple browser app that fetches and displays random cat images using the [FreeAPI](https://freeapi.app) public cats endpoint.

## Features

- Loads a random cat image on page load
- "Generate New Cat" button to fetch a new image on demand
- Smooth fade transition between images
- Loading spinner while fetching
- Error overlay with retry button if the request fails

## Project Structure

```
free_api_random_cat_viewer/
├── index.html        # Main HTML and layout (Tailwind CSS via CDN)
├── js/
│   ├── app.js        # Application entry point, orchestrates modules
│   ├── api.js        # Fetches random cat data from FreeAPI
│   └── ui.js         # DOM manipulation and UI state
└── README.md
```

## Usage

Open `index.html` directly in a browser — no build step or server required.

> Note: The app uses ES modules (`type="module"`), so opening via `file://` may be blocked by CORS in some browsers. Serve it with a local server for best results:
>
> ```bash
> npx serve .
> # or
> python -m http.server
> ```

## API

Endpoint: `GET https://api.freeapi.app/api/v1/public/cats/cat/random`

Returns a JSON object with a `data.url` field containing the cat image URL.
