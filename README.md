# Interactive Personal Blog Platform

## Description
A client-side blog/journal app. Create, view, edit, and delete posts. All data is stored in the browser's `localStorage`, so no backend is needed and posts persist across refreshes and browser restarts.

## How to Run
No build step. Open `index.html` in any modern browser (or use VS Code Live Server).

## Features
- Create posts with title and content (validated, custom error messages)
- Posts rendered dynamically with JavaScript (newest first, with timestamp)
- Edit posts (form is populated; validation applies; "Cancel Edit" available)
- Delete posts (with confirmation), removed from the page and localStorage
- Persistence via `localStorage` (`JSON.stringify` / `JSON.parse`)
- User text is HTML-escaped to prevent injection

## Reflection
<!-- Replace with your own words -->
**Process:** I started by planning the state (an array of post objects with id, title, content, timestamp), then built the HTML, then wrote the JavaScript in small steps: load/save, render, create, delete, edit.

**Challenges:** The main challenge was reusing one form for both creating and editing. I solved this with an `editingPostId` variable: when it is `null` the form creates a post, otherwise it updates the matching one. Another challenge was attaching listeners to buttons that are created dynamically, which I solved with event delegation on the posts container.

**What I'd do differently:** Add search, a modal editor, and tests.

## Known Issues / Not Implemented
- Data is per-browser and per-device; clearing browser data removes posts.
- No search, categories, or rich-text formatting.
