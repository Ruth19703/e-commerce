# E-Commerce Platform – Complete Project Documentation

## 1. Project Introduction

This project is an e-commerce web application built using React and Vite.

The application allows users to:
- Browse products.
- Search for products.
- Filter products by category.
- Navigate between application pages.
- Add new products.
- Delete products.
- Browse products using numbered pagination.

Product data is obtained from the DummyJSON API.

## 2. Development Tools

The following tools were used during development:

| Tool | Purpose |
|---|---|
| Visual Studio Code | Writing and editing code |
| Git Bash | Running commands |
| Node.js | JavaScript runtime |
| npm | Installing and managing packages |
| Vite | Development server and build tool |
| Git | Version control |
| GitHub | Hosting the project repository |
| Browser | Running and testing the application |

## 3. Project Initialization

The project was developed inside the `e-commerce` directory.

The main setup commands used for a Vite project are:

```bash
npm create vite@latest e-commerce -- --template react
```

Navigate into the project:

```bash
cd e-commerce
```

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The local development address is:

```text
http://localhost:5173/
```

## 4. Technologies and Packages

### Core technologies

**React**

Used to build the application interface using reusable components.

**Vite**

Used to initialize the project, run the development server and build the application.

**JavaScript**

Used for application logic, state management and API communication.

**HTML and CSS**

Used to structure and style the application.

**Tailwind CSS**

Used for responsive layouts, colors, spacing, typography and component styling.

### Installed packages used in the project

| Package | Purpose |
|---|---|
| `react` | Building user interfaces |
| `react-dom` | Rendering React components |
| `react-router-dom` | Page navigation and routing |
| `@tanstack/react-query` | Fetching, caching and managing server data |
| `@tanstack/react-query-devtools` | Inspecting React Query cache and queries |
| `tailwindcss` | Utility-based styling |
| `@tailwindcss/vite` | Tailwind CSS integration with Vite |
| `@fortawesome/fontawesome-free` | Icons |

### Development packages

| Package | Purpose |
|---|---|
| `vite` | Development and production build tool |
| `@vitejs/plugin-react` | React integration with Vite |
| `eslint` | Code quality checking |

## 5. Installing the Additional Packages

The main package installation commands were:

```bash
npm install react-router-dom
```

```bash
npm install @tanstack/react-query @tanstack/react-query-devtools
```

```bash
npm install tailwindcss @tailwindcss/vite
```

```bash
npm install @fortawesome/fontawesome-free
```

The packages are recorded in `package.json`, and npm manages their installed versions.

## 6. Project Structure

The application is organized into folders to separate components, pages, hooks and API services.

```text
e-commerce/
│
├── public/
│
├── src/
│   │
│   ├── api/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── Pagination.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── ErrorState.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── hooks/
│   │   ├── useProducts.js
│   │   └── useInfiniteProducts.js
│   │
│   ├── pages/
│   │   ├── Products.jsx
│   │   ├── Categories.jsx
│   │   └── AddProducts.jsx
│   │
│   ├── services/
│   │   └── productApi.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── NOTES.md
```

The structure represents the main files used during development. Additional files may exist in the project.

## 7. Connecting to the DummyJSON API

The application uses:

```text
https://dummyjson.com
```

The API service file is:

`src/services/productApi.js`

It contains functions for communicating with the API.

### Fetching products

```javascript
fetchProducts()
```

Retrieves products with pagination and optional category filtering.

### Fetching categories

```javascript
fetchCategories()
```

Retrieves the available product categories.

### Adding products

```javascript
addProduct()
```

Sends a POST request to the API to add a product.

### Deleting products

```javascript
deleteProduct()
```

Sends a DELETE request to the API to delete a product.

The API requests use JavaScript's built-in `fetch()` method.

**Note:** DummyJSON simulates product creation and deletion. These operations do not permanently change the original server database.

## 8. React Query and Data Management

TanStack Query was used to manage product data.

It provides:
- Fetching data from the API.
- Caching previously fetched data.
- Managing loading and error states.
- Refetching and invalidating queries.
- Managing mutations.
- Prefetching data.

### Query Provider

A Query Client is configured and made available to the application through `QueryClientProvider`.

### Product Hook

The file:

`src/hooks/useProducts.js`

contains the `useProducts` custom hook.

It manages:
- Product fetching.
- Pagination.
- Category filtering.
- Loading and error states.
- Keeping previous data while a new page loads.
- Prefetching the next page.

### Infinite Product Hook

The file:

`src/hooks/useInfiniteProducts.js`

contains the `useInfiniteProducts` hook, which uses `useInfiniteQuery` for fetching products in multiple pages.

### React Query Devtools

React Query Devtools helps inspect:
- Query keys.
- Cached product data.
- Query status.
- Fetching activity.

## 9. Application Navigation

React Router DOM is used to navigate between pages.

The application includes:

**Products page**

Displays products and provides search, category filtering and numbered pagination.

**Categories page**

Displays available product categories.

**Add Product page**

Contains a form for entering product information.

The navigation component is:

`src/components/Navbar.jsx`

The routes are configured in:

`src/App.jsx`

## 10. Reusable Components

The application uses reusable components to avoid repeating code.

| Component | Responsibility |
|---|---|
| `Navbar.jsx` | Application navigation |
| `ProductCard.jsx` | Displays an individual product |
| `ProductGrid.jsx` | Displays products in a grid |
| `Pagination.jsx` | Displays numbered pagination controls |
| `LoadingSkeleton.jsx` | Displays a loading placeholder |
| `ErrorState.jsx` | Displays errors |
| `EmptyState.jsx` | Displays an empty product state |

## 11. Product Management

The application includes an Add Product form with fields for:

- Product name.
- Price.
- Category.
- Description.
- Product image URL.

The product API includes the functions needed to add and delete products.

The product mutation hook is intended to connect these API functions to TanStack Query and update cached product data after mutations.

## 12. Numbered Pagination Implementation

Numbered pagination is the browsing method used on the main Products page.

The implementation includes:

- 12 products per page.
- Previous and Next controls.
- Numbered page buttons.
- Ellipses for large page ranges.
- `keepPreviousData`.
- Page-specific React Query cache keys.
- Page number stored in the URL.
- Browser Back navigation.
- Automatic scrolling to the top when changing pages.
- Prefetching the next page.
- A product count showing the current range and total products.

### Pagination calculation

The API uses `skip` and `limit`.

```javascript
const skip = (page - 1) * limit;
```

The total number of pages is calculated using:

```javascript
Math.ceil(total / limit);
```

The reusable pagination component is:

`src/components/Pagination.jsx`

## 13. Application Design

Tailwind CSS was used for styling the application.

The design uses a beige and brown color palette, including:

| Color | Hex code |
|---|---|
| Light beige | `#F3E9DC` |
| Off-white | `#FFFCF8` |
| Beige | `#E9D8C5` |
| Brown | `#8B6246` |
| Dark brown | `#493326` |
| Background | `#FAF7F2` |

The layout uses responsive Tailwind CSS classes to support different screen sizes.

Font Awesome is used for icons.

## 14. Running and Building the Application

### Start the development server

```bash
npm run dev
```

### Build the application

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

The production build is generated in the `dist` directory.

## 15. Git and GitHub Version Control

Git was used to track changes throughout development.

The project was maintained on the `main` branch.

The general commands used to save changes were:

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "Describe the changes"
```

GitHub was used to host the remote repository.

Repository:

https://github.com/Ruth19703/e-commerce

## 16. Current Implementation Status

The main Products page is intended to retain numbered pagination only.

The project includes product fetching, category filtering, search, routing, reusable components and product forms.

The following items still require verification or completion:

- Restore the missing `src/hooks/useProductMutations.js` file because the Products and Add Product pages currently import it.
- Confirm that adding and deleting products work.
- Test numbered pagination and browser Back navigation.
- Inspect the page-specific cache entries in React Query Devtools.
- Test the responsive layout on a phone-sized screen.
- Confirm that the production build succeeds.

The `useInfiniteProducts.js` hook remains in the hooks folder, but Load More and Infinite Scroll are not part of the main Products page.

## 17. Conclusion

Building this e-commerce application provided practical experience with React, Vite, JavaScript, Tailwind CSS, React Router DOM, TanStack Query and API integration.

The project demonstrates how to organize a React application, create reusable components, fetch external data, manage loading and error states, implement product operations and build numbered pagination for a product collection.