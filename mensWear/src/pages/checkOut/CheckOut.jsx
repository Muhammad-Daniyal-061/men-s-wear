import React, { useState } from 'react'
import useCartStore from '../../store/useCartStore'
import paymentOptions from '../../Data/payymentOptions.js'

function CheckOut() {
    const cart = useCartStore((state)=> state.cart)
    const TotalAmount = useCartStore((state)=> state.totalAmount())
    const totalEachItem = useCartStore((state)=> state.totalOFeachItem)
    const clearCart = useCartStore((state) => state.clearCart)
    const [address,setAddress] = useState("")
    const [paymentMethod, setPaymentMethod] =useState("")
    const storedUser = localStorage.getItem("user") || "{}";
    const order = {
        user: storedUser._id || null,
        address,
        paymentMethod,
        cart
    }

    const handleCheckOut = () => {
        const token = localStorage.getItem("token")
        if(paymentMethod === "cash_on_delivery"){
            console.log(order);
            
            alert("Order placed ! ")
            clearCart()
            setAddress("")
        }
        if(!token){
         alert("User not logged in")
            return
        }else{
            alert("Proceeding to checkout")
        }
    }

  return (
    <div className='flex flex-col gap-4 p-4'>
        <div className='text-2xl text-center p-2 bg-blue-600 text-white shadow-lg rounded-lg focus:outline-none '>Check Out</div>

            {/* address */}
        <div className='flex flex-col gap-2 '>
            <label htmlFor="address" 
            
            className='mr-2 text-2xl'>Address</label>
            <input type="text" name='address'
                className='border rounded-lg p-2 w-[90%] mt-2'
                autoComplete="street-address"
            value={address} onChange={(e) => setAddress(e.target.value)}  />
        </div>


            {/* payment method */}

       <div className='flex flex-wrap gap-2'>
          <label htmlFor="paymentMethod" className='mr-2 text-2xl'>Payment Method</label>
        <div className='flex flex-wrap gap-4 mt-2'> 
            {paymentOptions.map(((option,index) =>(  
            <div key={index} className=''>
                    <input type="radio" name='paymentMethod' value={option.id} onChange={(e) => setPaymentMethod(e.target.value)}  />
                    <label htmlFor="paymentMethod" className='ml-1' >{option.label} </label> 
            </div>
        )))}
        </div>
       </div>
        
            {/* cart items */}
        <div className='flex flex-col gap-2'>
            {cart.map((item,index)=>(
                <div key={index} className='flex justify-between gap-7 flex-wrap border rounded-lg p-2 shadow-lg' >
                    <p><strong>Title:</strong> {item.title}</p>
                    <p><strong>Price:</strong> {item.price}</p>
                    <p><strong>Qty:</strong> {item.qty}</p>
                    <p><strong>Total:</strong> {totalEachItem(item.id)}</p>
                    <img className='h-[30px] w-[30px] rounded' src={item.image} alt="Image"/>
                </div>
            ))}
        </div>
        
       <div>
         <p> <strong>Total Amount:</strong> {TotalAmount}</p>
        {(!paymentMethod || !address) && (
            <p className='text-red-500'>Please provide address and payment method</p>
            )}

        {(paymentMethod && address) && (
            paymentMethod === "cash_on_delivery" ? (
            <button onClick={handleCheckOut} className='bg-green-600 text-white px-4 py-2 rounded cursor-pointer shadow-lg hover:scale-102'>
                Place Order
            </button>
            ) : (
            <button onClick={handleCheckOut} className='bg-blue-600 text-white px-4 py-2 rounded cursor-pointer shadow-lg hover:scale-102'>
                Pay Now
            </button>
            )
        )}
        
       </div>
    </div>
    
  )
}

export default CheckOut