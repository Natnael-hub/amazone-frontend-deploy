import React, { useState, useEffect } from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import ProductCard from '../../Components/Product/ProductCard'
import {productUrl} from '../../Api/endPoints.js'
import Loader from '../../Components/Loader/Loader.jsx'

function ProductDetail() {
const {productId}= useParams()
const [product, setProduct]= useState({})
const [isLoading,setisLoading] = useState(false)
useEffect(()=>{
  setisLoading(true)
axios.get(`${productUrl}/products/${productId}`) 
.then((res)=>{
  setProduct(res.data)
  setisLoading(false)

})
.catch((err)=>{
  console.log(err);
  setisLoading(false)
})
}, []);
  return (
    <Layout>
      {isLoading?(<Loader/>):( <ProductCard 
      product={product}    
       flex={true}
       renderDescription ={true}
        renderAdd={true}
       />)}

    </Layout>
  )
}
 
export default ProductDetail