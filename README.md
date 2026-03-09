# E-Commerce Web App Setup Guide

This project is a React-based E-commerce application using Vite, Tailwind CSS, and a mock JSON server backend.

## Prerequisites

- Node.js (v16 or higher)
- npm (Node Package Manager)

## Quick Start
1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start the Backend (Mock API)**
    Open a terminal and run:
    ```bash
    npm run server
    ```
    This starts the JSON Server at `http://localhost:3001` watching `db.json`.

3.  **Start the Frontend**
    Open a second terminal and run:
    ```bash
    npm run dev
    ```
    Visit `http://localhost:3000`.

## Features

-   **Authentication**: Login/Register (simulated).
-   **Products**: Browse, search, filter by category, sort by price.
-   **Cart**: Add to cart, update quantity, remove items.
-   **Admin**:
    -   Login with any account (for demo purposes, functionality is role-based but registration defaults to 'user').
    -   To enable admin features, manually edit `db.json` and change a user's role to `"admin"`.
    -   Admin Dashboard allows adding, editing, and deleting products.
-   **Antigravity UI**: Smooth hover effects on product cards.

## Project Structure

-   `src/components`: Reusable UI components (Navbar, ProductCard, etc.)
-   `src/pages`: Page components (Home, Cart, Login, etc.)
-   `src/context`: React Context for state management (Auth, Cart, Product)
-   `src/services`: API calls using Axios
-   `src/hooks`: Custom hooks for consuming contexts
-   `db.json`: Database file for JSON Server

## Technologies

-   React 19
-   Vite
-   Tailwind CSS 4
-   React Router DOM 7
-   Axios
-   React Hot Toast
-   Lucide React (Icons)
-   Framer Motion (Animations)
-   JSON Server
