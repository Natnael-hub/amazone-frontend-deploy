import React, {useContext, useEffect, useState} from 'react'
import classes from './orders.module.css'
import Layout from '../../Components/Layout/Layout'
import { db } from '../../Utility/firbase'
import { DataContext } from '../../Components/DataProvider/DataProvider'
import { collection, doc, query, orderBy, onSnapshot } from "firebase/firestore";
import ProductCard from '../../Components/Product/ProductCard'

function Orders() {

  const[{user}, dispatch] = useContext(DataContext)
  const [orders, setOrders] = useState([]) 

  useEffect(()=>{
     if(user){
  const ordersRef = collection(db, "users", user.uid, "orders");
const q = query(ordersRef, orderBy("created", "desc"));
onSnapshot(q, (snapshot) => {
  setOrders(
    snapshot.docs.map((doc) => ({
      id: doc.id,
      data: doc.data()
    }))
  );
});
     }else{


     }
  },[])
  return (
    <Layout>
      <section className={classes.container}>
      <div className={classes.orders_container}>
        <h2>Your Orders</h2>
        {
          orders?.length==0 &&
        <div style={{padding: "20px"}}>
          You don't have orders yet
        </div>
        }
        {/* ordered-items */}
        <div>
{
  orders?.map((eachOrder, i)=>{
    return (
       <div key={i}>
        <hr />
        <p>Order ID:{eachOrder.id}</p>
        {
          eachOrder?.data?.basket?.map(order=>
           (
              <ProductCard
            flex={true}
            product={order}
            key={order.id}
            />
           ))
        }
       </div>
    )
  })
}
        </div>
      </div>
      </section>
      </Layout>
  )
}

export default Orders