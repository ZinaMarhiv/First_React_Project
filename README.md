# React Product Collection

A small React application built to practice the fundamentals of React and component-based development.

## Features

- Reusable `ProductCard` component
- Product list rendered using `.map()`
- Search products by title
- Add or remove products from favorites
- Conditional message when no products match
- Modular component structure
- Accessible favorite toggle buttons

## Project Structure

```text
src/
├── components/
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   └── SearchBar.jsx
├── data/
│   └── products.js
├── App.jsx
├── main.jsx
└── index.css
```

## Technologies

- React
- JavaScript
- Vite
- CSS

## Run the Project Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local URL shown by Vite.

## What I Learned

This project helped me practice:

- JSX
- Components
- Props
- State with `useState`
- Event handling
- Rendering lists with `.map()`
- Filtering arrays
- Conditional rendering
- Updating arrays without mutating state
- Organizing React code into modules

## Planned Improvements

- Add product images
- Add product categories
- Filter products by category
- Save favorites in local storage