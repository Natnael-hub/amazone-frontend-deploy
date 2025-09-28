import React, { useContext } from 'react'
import classes from './header.module.css'
import {Link} from 'react-router-dom'
import { SlLocationPin } from "react-icons/sl";
import { BsSearch } from "react-icons/bs";
import {BiCart} from "react-icons/bi"
import LowerHeader from './LowerHeader';
import { DataContext } from '../DataProvider/DataProvider';
import { auth } from '../../Utility/firbase';
const Header = () => {

  const [{user, basket},dispatch]=useContext(DataContext)
const totalItem = basket?.reduce((amount, item)=>{
  return item.amount+amount
},0)
   return (
  <section className={classes.fixed}>
    <section>
        <div className={classes.header_container}>
            {/* logo */}
            <div className={classes.logo_container}>
           <Link to="/"> 
          <img   src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" alt="Amazon logo"/></Link>

           <div className={classes.delivery}>
            <Link to ="">
             <span>
                <SlLocationPin/>
             </span>
             <div>
                <p>Delivered to</p>
                <span> Ethiopia </span>

                </div>                 </Link>

</div>
 </div>
        <div className={classes.search}>
            
            <select name="" id="">
                <option value="">All</option>
            </select>
            <input type="text" name='' id='' placeholder='Search Amazon' />
            <BsSearch size={35}/>
        </div> 
    

        {/* right-side link */}
        <div className={classes.order_container}>
<Link to ="" className={classes.language}>
    <img src="https://image.shutterstock.com/image-vector/american-flag-usa-design-united-260nw-2477519645.jpg" alt="" />

  <select name="" id="">
    <option value="">EN</option>
  </select>
  </Link>
    {/* three components */}
<Link to={!user && "/auth"}>

   <div>  
    {
      user?(
        <>
      <p> Hello {user?.email?.split("@")[0]}</p>
              <span onClick={()=>auth.signOut()}>Sign Out </span>
      </>
      ):(
        <>
            <p>Hello, Sign In</p>
    <span>Account and Lists </span>
        </>

      )
    }   
</div>
    
</Link> 
{/* orders */}
<Link to="/orders">
    <p>Returns</p>
    <span>& Orders</span>
</Link>
{/* cart */}
<Link to ="/cart" className={classes.cart}>
<BiCart size= {35}/>
<span>{totalItem}</span>
</Link> 
</div>
        </div>
        </section>
        
                   <LowerHeader/> 

     
</section>
)
}

export default Header