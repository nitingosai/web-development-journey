# ReelVault — Personal Movie Collection Tracker

A responsive, interactive movie collection and watchlist manager built with **Vanilla JavaScript (ES6+)** and **Modular CSS3**.

This project was created to practice core JavaScript concepts, DOM manipulation, multi-criteria array filtering, and modular code organization with one-way data flow.

## 🚀 Features

- **Live Collection Dashboard:** Dynamically calculates and updates Total Movies, Watchlist count, Watched count, and Average Rating.
- **Synced Navigation & Filters:** Sidebar navigation tabs (`All movies`, `Watchlist`, `Watched`) stay synchronized with collection radio filters.
- **Multi-Criteria Filtering:** Filter movies simultaneously by collection status, multiple genres (checkboxes), minimum star rating, and real-time title search, with a one-click **Clear filters** reset.
- **Add Movie Modal:** Accessible `<dialog>` modal with HTML5 form validation, genre selection chips, and collection status toggles.
- **Interactive Movie Cards:** Toggle any movie between `Watched` and `Watchlist` or delete entries from the collection using event delegation.
- **Keyboard & Screen Reader Accessible:** Includes `:focus-visible` focus rings on custom inputs and descriptive `aria-label` attributes on action buttons.

## 🛠️ Technologies Used

- **HTML5** (Semantic layout, native `<dialog>`, & accessible form controls)
- **CSS3** (Flexbox, CSS Grid, custom form controls, utility classes)
- **JavaScript (ES6+)** (ES Modules, DOM APIs, Array methods)

## 📚 JavaScript & Frontend Concepts Practiced

- **ES6 Modules (`import` / `export`):** Splitting data, filtering logic, UI helpers, and app orchestration into separate modules.
- **Array Methods:** `.filter()`, `.includes()`, `.findIndex()`, `.some()`, and `.splice()`.
- **Loops & Iteration:** `for...of` loops for DOM queries and dynamic HTML rendering.
- **DOM Selection & Manipulation:** `querySelector`, `querySelectorAll`, `getElementsByClassName`, and `classList` (`add` / `remove`).
- **Form & Input Handling:** Reading `radio` and `checkbox` states, `FormData`, and constraint validation (`reportValidity()`).
- **Event Delegation:** Handling card status updates and deletions through a single parent container listener.

## 🗂️ Project Structure

```text
ReelVault/
├── index.html        # Semantic markup & modal structure
├── styles.css        # Utility classes, layout & custom input styles
├── images/           # Movie posters & fallback assets
└── js/
    ├── app.js        # Main controller, event listeners & rendering
    ├── data.js       # Initial movie dataset, genres & unique ID generator
    ├── filter.js     # Pure filtering & search logic
    └── ui.js         # Tab highlight & modal state helpers
```

## 🔗 Live Demo

View Live Demo: `https://reelvault-movie-collector.netlify.app/#movie-sec`

## 💡 What I Learned

Building ReelVault taught me how to structure a frontend app beyond a single script file—separating pure filtering logic from DOM updates, avoiding circular module dependencies, handling edge cases in event delegation, and keeping UI state synchronized with the underlying data array.

---

## Status

Completed — JavaScript & Frontend Practice Project (v1.0)