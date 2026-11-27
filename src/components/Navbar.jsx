import { useContext } from "react";
import { MyProducts } from "../context/ProductsContext";


const Navbar = () => {
  const {setIsCartOpen} = useContext(MyProducts);
  
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      
        <div className="text-2xl font-bold text-gray-900">
          MyStore
        </div>

      
        <div className="flex items-center gap-8">
          <a
            onClick={()=>setIsCartOpen(true)}
            className="text-gray-700 hover:text-black transition cursor-pointer"
          >
            Home
          </a>

          <a
            onClick={()=>setIsCartOpen(false)}
            className="text-gray-700 hover:text-black transition cursor-pointer"
          >
            Cart
          </a>

          <button
            className="px-5 py-2 rounded-lg bg-black text-white hover:bg-gray-800 transition"
          >
            Login
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;