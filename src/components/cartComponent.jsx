import { useContext } from "react";
import { MyProducts } from "../context/ProductsContext";

const CartComponent = ({ cartItem }) => {
  const {IncreaseQuantity, DecreaseQuantity} = useContext(MyProducts);
  return (
    <div className="flex gap-5 rounded-xl bg-white p-5 shadow-sm">

      {/* Product Image */}
      <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-lg bg-gray-50 p-3">
        <img
          src={cartItem.image}
          alt={cartItem.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between">

        <div>
          <p className="text-sm capitalize text-gray-500">
            {cartItem.category}
          </p>

          <h2 className="mt-1 line-clamp-2 text-lg font-semibold text-gray-900">
            {cartItem.title}
          </h2>
        </div>

        <div className="mt-4 flex items-center justify-between">

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <button 
            onClick={()=>DecreaseQuantity(cartItem.id)}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100">
              −
            </button>

            <span className="font-medium">
              {cartItem.quantity}
            </span>

            <button 
            onClick={()=>IncreaseQuantity(cartItem.id)}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100">
              +
            </button>
          </div>

          {/* Price */}
          <p className="text-xl font-bold text-gray-900">
            ${cartItem.price}
          </p>

        </div>
      </div>

      {/* Remove */}
      <button className="self-start text-sm text-red-500 hover:text-red-700">
        Remove
      </button>

    </div>
  );
};

export default CartComponent;