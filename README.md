# Interactive Personal Blog Platform
## Reflection

**Process:** I started by planning the state (an array of post objects with id, title, content, timestamp), then built the HTML, then wrote the JavaScript in small steps: load/save, render, create, delete, edit.

**Challenges:** The main challenge was reusing one form for both creating and editing. I solved this with an `editingPostId` variable: when it is `null` the form creates a post, otherwise it updates the matching one. Another challenge was attaching listeners to buttons that are created dynamically, which I solved with event delegation on the posts container.

**What I'd do differently:** Add search, a modal editor, and tests.

## Known Issues / Not Implemented
- Data is per-browser and per-device; clearing browser data removes posts.
- No search, categories, or rich-text formatting.
