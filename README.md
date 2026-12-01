# NOVA – E-commerce Application

## 1. Project Overview

NOVA is an e-commerce product management application built using React. The project focuses on fetching and displaying products from an external API, organizing products into categories, adding and deleting products, and navigating through product pages.

The application uses the DummyJSON API as its data source and TanStack Query to manage server data, caching, and API operations.

## 2. Technologies Used

The following technologies and libraries were used:

- **React:** Used to build reusable components and application pages.
- **Vite:** Used to create and run the React development environment.
- **JavaScript:** Used to implement the application functionality.
- **Tailwind CSS:** Used for styling and responsive layouts.
- **React Router DOM:** Used to navigate between different pages.
- **TanStack Query:** Used to fetch, cache, and manage API data.
- **TanStack Query Devtools:** Used to inspect queries during development.
- **Font Awesome:** Used to add icons.
- **DummyJSON API:** Used to retrieve and manage product data.

## 3. Project Development Process

### Step 1: Setting Up the Project

We started by preparing the React project using Vite.

The project dependencies were installed using npm. We also installed the libraries required for routing, data fetching, styling, and icons.

Main installation commands:


npm install
npm install @tanstack/react-query
npm install react-router-dom
npm install @fortawesome/fontawesome-free
npm install -D @tanstack/react-query-devtools
```

### Step 2: Organizing the Project Structure

We organized the application into folders to make the code easier to maintain and understand.

The `components` folder contains reusable interface elements.

The `pages` folder contains the main application pages.

The `hooks` folder contains custom hooks for fetching products and performing product operations.

The `services` folder contains the functions responsible for communicating with the API.

The `providers` folder was used for query provider organization.

### Step 3: Connecting to the DummyJSON API

We used the DummyJSON API as the source of product information.

The API service was created in:

`src/services/productApi.js`

This file contains the functions used to communicate with the API.

The main operations include:

- Fetching products.
- Fetching available product categories.
- Fetching products belonging to a selected category.
- Adding a product.
- Deleting a product.

The API base URL is:


https://dummyjson.com


### Step 4: Setting Up TanStack Query

After connecting the API, we configured TanStack Query to manage server data.

We created a QueryClient and configured the QueryClientProvider in `src/main.jsx`.

We also configured query options, including retry behavior and disabling automatic refetching when the browser window receives focus.

TanStack Query helped us manage:

- API requests.
- Loading and error states.
- Data caching.
- Query invalidation.
- Mutations.
- Prefetching the next product page.

We also added React Query Devtools to help inspect queries during development.

### Step 5: Creating Custom Hooks

We created custom hooks inside the `src/hooks` folder to separate API logic from the user interface.

**useProducts.js**

This hook handles product fetching, category fetching, pagination data, and prefetching the next page.

It uses TanStack Query to manage the fetched data and loading states.

**useProductMutations.js**

This hook handles product operations such as adding and deleting products.

It uses TanStack Query mutations to manage these operations and update the displayed data.

### Step 6: Building Reusable Components

We created reusable components to avoid repeating the same code across the application.

These included:

- `Navbar.jsx` – Displays the application logo and navigation links.
- `ProductCard.jsx` – Displays individual product information.
- `ProductGrid.jsx` – Arranges products in a responsive grid.
- `CategoryList.jsx` – Provides category-related interface functionality.
- `Pagination.jsx` – Allows users to navigate between product pages.
- `LoadingSkeleton.jsx` – Displays a loading layout while products are being fetched.
- `ErrorState.jsx` – Displays an error message when a request fails.
- `EmptyState.jsx` – Displays a message when no products are available.

### Step 7: Creating the Products Page

We developed the Products page to display products retrieved from the API.

The page uses the `useProducts` hook to fetch product data and the ProductGrid component to display the results.

We also included loading, error, and empty states to handle different API responses.

The page supports product deletion through the product mutation hook.

### Step 8: Implementing Pagination

We added pagination to make it easier to browse products in smaller groups instead of displaying everything on one page.

The application uses the page number and product limit to determine which products should be displayed.

The pagination component allows users to move between pages and keeps the first three page numbers visible.

We also implemented prefetching so that the next page can begin loading before the user navigates to it.

### Step 9: Creating the Categories Page

We created a separate Categories page to display the product categories provided by the API.

The page retrieves categories using the `useProducts` hook.

Each category is displayed as a clickable item. When a user selects a category, the application navigates to the Products page and displays products belonging to that category.

### Step 10: Creating the Add Product Page

We created a separate Add Product page with a form for entering product information.

The form collects details such as:

- Product title.
- Price.
- Category.
- Description.
- Thumbnail image.

When the form is submitted, the add product mutation sends the information to the DummyJSON API.

### Step 11: Implementing Product Deletion

We added a delete operation to allow products to be removed from the displayed product list.

The deletion functionality uses the `useProductMutations` hook.

TanStack Query manages the mutation and updates the relevant product data after the operation.

### Step 12: Setting Up Navigation

We installed and configured React Router DOM to move between the application pages without reloading the entire website.

We created routes for:

- `/products` – Displays all products.
- `/categories` – Displays available product categories.
- `/add-product` – Displays the form for adding products.

The Navbar was placed outside the Routes component so that it remains visible when users move between pages.

### Step 13: Styling the Application

We used Tailwind CSS to style the application.

The interface uses a beige and brown color palette to maintain a consistent appearance.

We also worked on responsive layouts so that the application can be viewed on different screen sizes.

Font Awesome was used for icons in the navigation and product interface.

### Step 14: Testing the Application

After implementing the features, we tested the application in the browser.

The testing focused on:

- Checking whether products load correctly from the API.
- Navigating between application pages.
- Opening different product categories.
- Moving between product pages.
- Submitting the Add Product form.
- Deleting products.
- Checking loading and error messages.
- Confirming that the navigation remains visible across pages.

## 4. Application Structure


e-commerce/
│
├── public/
│
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── providers/
│   ├── services/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md


## 5. Running the Project Locally

To run NOVA on your computer:

**1. Clone the repository**


git clone https://github.com/Ruth19703/e-commerce.git


**2. Enter the project directory**


cd e-commerce


**3. Install dependencies**


npm install


**4. Start the development server**


npm run dev


**5. Open the application**

Visit the local URL displayed in the terminal, usually:


http://localhost:5173/


## 6. Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |

## 7. Important Note About the API

DummyJSON is a demonstration API. Product additions and deletions are simulated by the API and are not permanently stored on its server.

API documentation: https://dummyjson.com/docs/products

GitHub: [Ruth19703](https://github.com/Ruth19703)