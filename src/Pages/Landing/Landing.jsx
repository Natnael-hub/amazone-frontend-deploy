import React from 'react'
 import Layout from '../../Components/Layout/Layout'
import CarouselEffect from '../../Components/Caraousel/CarouselEffect'
import Catagory from '../../Components/Catagory/Catagory'
import Product from '../../Components/Product/Product'
function Landing (){
  return (
    <>
    <Layout>
    <CarouselEffect/>
<Catagory/>
<Product/>
    </Layout>
    </>
  )
}
 
export default Landing