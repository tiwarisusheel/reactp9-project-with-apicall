import { useContext } from 'react'
import CartComponent from '../components/cartComponent'
import { MyProducts } from '../context/ProductsContext';

const Cart = () => {
  const {cartItems} = useContext(MyProducts);
  
  return (
    <div className='w-[40%] flex flex-col gap-3 p-5'>
        {
            cartItems.map((cartItem)=>{
               return  <CartComponent key={cartItem.id} cartItem={cartItem}/>
            })
        }
    </div>
  )
}

export default Cart