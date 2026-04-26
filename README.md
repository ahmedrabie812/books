# Book Library System (React Learning Project)

This project is a beginner-friendly React app to learn:

- Functional components
- `useState` and `useEffect`
- Props and component communication
- Simple filtering, adding, and deleting data
- Basic layout and CSS organization

The app has two main pages:

1. **Library Dashboard**
   - Category sidebar
   - Add new book form
   - Book cards grouped by category
   - Delete book functionality
2. **Testing Page**
   - Click-to-open `useState` example
   - Click-to-open `useEffect` example

---

## 1) Clone and run

```bash
git clone <your-repo-url>
cd books
npm install
npm run dev
```

Then open the local URL shown in terminal (usually `http://localhost:5173`).

---

## 2) Available scripts

- `npm run dev` → Start development server
- `npm run build` → Create production build in `dist/`
- `npm run preview` → Preview production build locally
- `npm run lint` → Run ESLint checks

---

## 3) Project structure

```text
books/
|-- public/
|-- src/
|   |-- app/
|   |   `-- App.jsx
|   |-- components/
|   |   |-- books/
|   |   |   |-- BookCard.jsx
|   |   |   `-- BookList.jsx
|   |   |-- forms/
|   |   |   `-- AddBookForm.jsx
|   |   |-- layout/
|   |   |   `-- Sidebar.jsx
|   |   `-- testing/
|   |       `-- TestingPage.jsx
|   |-- data/
|   |   `-- books.js
|   |-- styles/
|   |   `-- global.css
|   |-- utils/
|   |   `-- bookHelpers.js
|   `-- index.jsx
|-- index.html
|-- Structure.html
|-- package.json
`-- README.md
```

---

## 4) Learning walkthrough

If you are new to React, follow this order:

1. `src/index.jsx`  
   Learn where React starts and mounts the app.

2. `src/app/App.jsx`  
   Learn the main state:
   - `books`
   - `selectedCategory`
   - `activePage`

3. `src/components/layout/Sidebar.jsx`  
   Learn how category filtering and page switching are triggered.

4. `src/components/forms/AddBookForm.jsx`  
   Learn controlled inputs, validation, and disabled submit button logic.

5. `src/components/books/BookList.jsx` and `BookCard.jsx`  
   Learn grouped rendering and delete actions.

6. `src/components/testing/TestingPage.jsx`  
   Learn simple `useState` and `useEffect` examples.

7. `src/utils/bookHelpers.js`  
   Learn how helper functions keep components clean.

8. `src/styles/global.css`  
   Learn how layout and component styles are organized.

---

## 5) Notes for learners

- All logic is intentionally simple and readable.
- Data is hardcoded in `src/data/books.js` to focus on React basics.
- No advanced state library is used (Redux, Zustand, etc.).
- This project is a starting point you can extend with:
  - Edit book feature
  - Search books
  - Local storage persistence
  - React Router navigation
