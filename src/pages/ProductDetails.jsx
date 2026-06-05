import {
  useParams,
  useNavigate,
  Link,
  Outlet,
} from "react-router-dom";

function ProductDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  function handleBuy() {
    alert("Product Added To Cart");

    navigate("/cart");
  }

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        Product Details
      </h1>

      <p className="my-4 text-xl">
        Product ID: {id}
      </p>

      <button
        onClick={handleBuy}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Buy Now
      </button>

      {/* Nested Links */}

      <div className="flex gap-4 my-6">

        <Link
          to="specifications"
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Specifications
        </Link>

        <Link
          to="features"
          className="bg-purple-500 text-white px-3 py-1 rounded"
        >
          Features
        </Link>

        <Link
          to="reviews"
          className="bg-pink-500 text-white px-3 py-1 rounded"
        >
          Reviews
        </Link>

        <Link
          to="recommended"
          className="bg-orange-500 text-white px-3 py-1 rounded"
        >
          Recommended
        </Link>

      </div>

      {/* Child Routes Render Here */}

      <Outlet />

    </div>
  );
}

export default ProductDetails;