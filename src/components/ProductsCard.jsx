import { useContext } from "react";
import { MyProducts } from "../context/ProductsContext";

const ProductCard = ({ product, isInCart }) => {
  const { setCartItems, IncreaseQuantity, DecreaseQuantity } = useContext(MyProducts);

  const addToCard = () => {
    
      setCartItems((prev) => [...prev, {...product, quantity:1}]);
    
    alert("Product added into the cart");
  };

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="flex h-64 items-center justify-center bg-gray-50 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        {/* Category */}
        <p className="mb-2 text-sm capitalize text-gray-500">
          {product.category}
        </p>

        {/* Title */}
        <h2 className="mb-3 line-clamp-2 text-lg font-semibold text-gray-900">
          {product.title}
        </h2>

        {/* Description */}
        <p className="mb-4 line-clamp-2 text-sm text-gray-600">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-md bg-yellow-100 px-2 py-1 text-sm font-medium text-yellow-700">
            ⭐ {product.rating.rate}
          </span>

          <span className="text-sm text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>
          <div>
              {isInCart && isInCart.quantity >= 1 ? (
            <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
              {/* Decrease */}
              <button 
              onClick={()=>DecreaseQuantity(product.id)}
              className="flex h-5 w-5 items-center justify-center text-lg font-semibold text-gray-700 transition hover:bg-gray-100 active:bg-gray-200">
                −
              </button>

              {/* Quantity */}
              <span className="flex h-5 min-w-5 items-center justify-center border-x border-gray-300 px-3 text-sm font-semibold text-gray-900">
                {isInCart.quantity}
              </span>

              {/* Increase */}
              <button 
              onClick={()=>IncreaseQuantity(product.id)}
              className="flex h-5 w-5 items-center justify-center text-lg font-semibold text-gray-700 transition hover:bg-gray-100 active:bg-gray-200">
                +
              </button>
            </div>
          ) : (
            <button
              onClick={addToCard}
              className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Add to Cart
            </button>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
