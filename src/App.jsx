
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import AddProduct from "./pages/AddProducts";
import LoadMore from "./pages/LoadMore";
import InfiniteScroll from "./pages/InfiniteScroll";

function AppContent() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route
          path="/"
          element={<Products search={search} />}
        />

        <Route
          path="/products"
          element={<Products search={search} />}
        />

        <Route
          path="/load-more"
          element={<LoadMore />}
        />

        <Route
          path="/infinite-scroll"
          element={<InfiniteScroll />}
        />

        <Route path="/categories" element={<Categories />} />

        <Route path="/add-product" element={<AddProduct />} />

        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
