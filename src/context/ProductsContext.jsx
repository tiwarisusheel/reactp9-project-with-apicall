import { createContext, useState } from "react";

export const MyProducts = createContext();

export const ProductsProvider = ({children}) =>{
  const [isCartOpen, setIsCartOpen] = useState(true);
  const [cartItems, setCartItems] = useState([]);

  console.log("cartitems with quantity:", cartItems);

  const IncreaseQuantity = (id) =>{
    setCartItems((prev)=>{
      return prev.map((cartItem)=>{
        return cartItem.id === id ? {...cartItem, quantity: cartItem.quantity + 1} : cartItem;
      })
    })
  }

  const DecreaseQuantity = (id) =>{
    setCartItems((prev)=>{
      return prev.map((cartItem)=>{
        return cartItem.id === id ? {...cartItem, quantity: cartItem.quantity - 1} : cartItem;
      }).filter((cartItem)=> cartItem.quantity > 0);
    })
  }


   return <MyProducts.Provider value={{
    isCartOpen,
    setIsCartOpen,
    cartItems,
    setCartItems,
    IncreaseQuantity,
    DecreaseQuantity
    }}>
            {children}
          </MyProducts.Provider>
}