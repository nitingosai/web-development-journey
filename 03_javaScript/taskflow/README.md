# Taskflow — Task Management App

A task management application built using HTML, CSS and JavaScript.

This project was created as a JavaScript practice project to explore DOM manipulation, event handling, data attributes, conditional rendering and other core JavaScript concepts through a functional task management interface.

## 🚀 Features

- Create new tasks with a title, description and priority
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Filter tasks by All, Pending, Completed and High Priority
- Search tasks by name
- Sort tasks by newest, oldest and priority
- Dashboard with total, completed and pending task statistics
- Dynamic task rendering based on user interactions
- Conditional styling for task priorities and completion status
- Empty state UI when no matching tasks are found
- Unique ID generation for individual tasks
- Local storage integration to persist tasks across page reloads
- Modal-based interface for creating and editing tasks

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Browser Local Storage
- Google Fonts (Inter)
- Font Awesome
- UUID library via CDN

## 📚 JavaScript Concepts Practiced

1. Textarea — Collecting multi-line task descriptions through a textarea element.
2. NOT Operator ("!") — Validating task input and checking falsy conditions.
3. ".forEach()" — Iterating over task arrays to generate and update UI elements.
4. CDNs — Integrating external libraries and resources into the project.
5. Data Attributes — Using custom HTML data attributes to identify user interactions and perform task operations.
6. Icons — Integrating Font Awesome icons into the interface.
7. Conditional Styling — Applying CSS classes dynamically based on task priority and completion status.
8. UUID Generation — Generating unique identifiers for individual tasks using the UUID library.

## ⚙️ How It Works

### Task Management:

Users can create, edit and delete tasks. Each task contains a title, optional description, priority and completion status.

### Event Handling:

Uses event listeners and event delegation to handle user interactions such as button clicks, search input and task status changes.

### Dynamic Rendering:

Uses JavaScript functions to generate task elements dynamically and update the interface whenever the application state changes.

### Filtering and Sorting:

Filters tasks according to their status and priority. Search functionality helps users find tasks, while sorting options organize them by creation order or priority.

### Conditional Styling:

Applies different CSS classes based on task priority and completion status to visually distinguish tasks.

### Local Storage:

Uses browser Local Storage to save task data so that tasks remain available after refreshing the page.

### Unique Identifiers:

Uses the UUID library to generate unique IDs for individual tasks, allowing task operations to identify specific tasks reliably.

## 📁 Project Structure

Taskflow/
│
├── index.html
├── styles.css
│
└── js/
    ├── app.js
    ├── data.js
    └── ui.js

## 🔗 Live Demo

View Live Demo: [YOUR_NETLIFY_LINK_HERE](https://taskflow-nitin.netlify.app/)

## 💡 What I Learned

This project helped me understand how JavaScript concepts work together to build an interactive web application.

I practiced DOM manipulation, event delegation, array methods, data attributes, conditional rendering and unique ID generation.

I also gained practical experience working with Local Storage, separating JavaScript code into modules and managing user interactions through a task management interface.

---

## Status

Completed — HTML, CSS & JavaScript Practice Project