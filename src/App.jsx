import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

import Specifications from "./pages/Specifications";
import Features from "./pages/Features";
import Reviews from "./pages/Reviews";
import RecommendedProducts from "./pages/RecommendedProducts";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const isLoggedIn = false;

  return (
    <div>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        {/* Nested Routing */}

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        >

          <Route
            path="specifications"
            element={<Specifications />}
          />

          <Route
            path="features"
            element={<Features />}
          />

          <Route
            path="reviews"
            element={<Reviews />}
          />

          <Route
            path="recommended"
            element={<RecommendedProducts />}
          />

        </Route>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
            >
              <Cart />
            </ProtectedRoute>
          }
        />
<Route
        path="*"
        element={<NotFound />}
      />

      </Routes>

    </div>
  );
}

export default App;