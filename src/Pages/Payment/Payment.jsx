import React, { useContext, useState } from 'react'
import classes from './payment.module.css'
import Layout from '../../Components/Layout/Layout'
import { DataContext } from '../../Components/DataProvider/DataProvider'
import ProductCard from '../../Components/Product/ProductCard'
import {useStripe, useElements, CardElement} from '@stripe/react-stripe-js';
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat'
import { axiosInstance } from '../../Api/axios'
import { ClipLoader } from 'react-spinners'
import { db } from '../../Utility/firbase'
import {doc,setDoc,collection} from 'firebase/firestore'
import {useNavigate} from 'react-router-dom'
import { Type } from '../../Utility/action.type'

function Payment() {
  const [{user, basket}, dispatch] = useContext(DataContext);
  console.log(user);
const total = basket.reduce((amount, item)=>{
   return item.price * item.amount +  amount
  },0)
  const totalItem = basket?.reduce((amount,item)=>{
    return item.amount + amount;
  }, 0);
  const[cardError,setCardError] = useState(null)
const [processing , setProcessing] = useState(false)


const stripe = useStripe();
const elements= useElements();

const navigate = useNavigate();
const handleChange=(e)=>{
e?.error?.message? setCardError(e?.error?.message):setCardError("")
};
const handlePayment= async(e)=>{
  e.preventDefault()
  try{
    setProcessing(true)
     // step:1 backend || functions ---> contact to the client secret
    const response = await axiosInstance({
      method: "POST", 
      url: `/payment/create?total=${total*100}`,
    })

const clientSecret = response.data?.clientSecret;

// step 2 client side (react side confirmation)
const {paymentIntent} = await stripe.confirmCardPayment(
  clientSecret,
  {
 payment_method:{
    card: elements.getElement(CardElement),
  },
  });
 // step 3 after the confirmation --> order firestore database save, clear basker

await setDoc(
  doc(collection(db, "users", user.uid, "orders"), paymentIntent.id),
  {
    basket,
    amount: paymentIntent.amount,
    created: paymentIntent.created,
  }
);

//empyt basket after payment
dispatch({type:Type.EMPTY_BASKET})

 setProcessing(false)

 navigate("/orders", {state:{msg:"You have placed new order"}})
  }catch (error){
console.log(error);
setProcessing(false)
  }
 

  

}
  return (
    <Layout>
      {/* header */}
      <div className={classes.payment_Header}>
      Checkout ({totalItem}) items
      </div>
      {/* payment Method */}
      <section className={classes.payment}>
        {/* address */}
        <div className={classes.flex}>
<h3>Delivery Address</h3>
<div>
  <div>{user?.email}</div>
  <div>123 Reacet</div>
  <div>chicago il</div>
      </div>
      </div>
        <hr />
        {/* product */}
        <div className={classes.flex}>
          <h3>Review items and delivery</h3>
          <div>
            {
              basket?.map((item)=>(
              <ProductCard product={item} flex={true}/>
            ))
            }
          </div>
        </div>
        <hr />
        {/* card form */}
        <div className={classes.flex}>
          <h3>Payment Methods</h3>
          <div className={classes.payment_card_container}>
<div className={classes.payment_details}>
  <form onSubmit={handlePayment}>
    {
      // error
      cardError && <small style={{color:"red"}}>{cardError}</small>
    }
<CardElement onChange={handleChange}/>
{/* price */}
<div className={classes.payment_price}> 

  <div>
    <span style={{display:"flex", gap:"10px"}}>
<p>Total Order |</p> <CurrencyFormat amount={total}/>
    </span>
  </div>
  <button type='submit'>
    {
processing?(
<div className={classes.loading}>
  <ClipLoader color='gray' size={12}/>
  <p>Please wait ...</p>
</div>
):"Pay now"
}
</button>
</div>
  </form>
</div>
          </div>
        </div>

      </section>


    </Layout>
  )
}

export default Payment