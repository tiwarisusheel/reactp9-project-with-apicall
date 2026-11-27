import axios from 'axios';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductsCard';
import { useContext, useEffect, useState } from 'react';
import Cart from './pages/Cart';
import { MyProducts } from './context/ProductsContext';

const App = () => {
  const {isCartOpen, cartItems} = useContext(MyProducts)
  const [products, setProducts] = useState([]);

  // console.log("cartItems:", cartItems)

  const getProductsData = async () => {
    try {
      let res = await axios.get('https://fakestoreapi.com/products');
      setProducts(res.data)
      console.log("res:", res.data)
    } catch (error) {
      console.log("Error in api:", error)
    }
  }

  useEffect(()=>{
    getProductsData();
  }, [])

  return (
    <div>
      <Navbar />

     {
      isCartOpen ? (
        <div className='grid grid-cols-3 p-10 gap-4'>
      {
        products.map((product)=>{
          let isInCart = cartItems.find((cartItem)=> cartItem.id === product.id);
          console.log(isInCart);

         return <ProductCard 
         key={product.id} 
         product={product} 
         isInCart={isInCart}
         />
        })
      }
      </div>

      ):(
        <div>
        <Cart />
      </div>
      )
     }
    </div>
  )
}

export default App