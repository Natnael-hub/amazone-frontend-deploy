import React, { useContext, useState } from 'react'
import classes from './signUp.module.Css'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import { auth } from '../../Utility/firbase'
import {signInWithEmailAndPassword, createUserWithEmailAndPassword} from 'firebase/auth'
import {DataContext} from '../../Components/DataProvider/DataProvider'
import { Type } from '../../Utility/action.type'
import {ClipLoader} from 'react-spinners'

function Auth() {
  const [email, setEmail] = useState("");
  const[password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState({
    signIn: false,
    SignUp: false
  });
const [{user}, dispatch] = useContext(DataContext)
const navigate = useNavigate()

const navStateData = useLocation()

  const authHandler = async(e)=>{
    e.preventDefault()
if(e.target.name=="signin"){
      setLoading({...loading, signIn:true})
signInWithEmailAndPassword(auth, email, password).then((userInfo)=>{
dispatch({
  type: Type.SET_USER,
  user: userInfo.user
})
setLoading({...loading, signIn:false})
navigate (navStateData?.state?.redirect || "/")
}).catch((err)=>{
setError(err.message)
setLoading({...loading, signIn:false})

})
}else{ 
  setLoading({...loading,SignUp:true})
navigate (navStateData?.state?.redirect || "/")


createUserWithEmailAndPassword(auth, email, password).then((userInfo)=>{
dispatch({
  type: Type.SET_USER,
  user: userInfo.user
})
setLoading({...loading, SignUp:false})
navigate (navStateData?.state?.redirect ||"/")
}).catch((err)=>{
 setError(err.message)
setLoading({...loading, SignUp:false})

})
  
  }
}

  return (
    <section className={classes.login}>
      <Link to={"/"}>
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Amazon_2024.svg/250px-Amazon_2024.svg.png" alt="amazon logo"/>
      </Link>
      <div className={classes.login_container}>
        <h1>Sign In</h1>
        {navStateData?.state?.msg && (
          <small
            style={{
padding: "5px", 
textAlign: "center",
color: "red",
fontWeight: "bold",
            }} >
              {navStateData.state.msg}
          </small>
        )

        }
        <form action="">
        <div>
          <label htmlFor="email">E-mail</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" id='email' />
        </div>
        <div>
          <br />
          <label htmlFor="password">Password</label>
          <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" id='password' />
        </div>
        <button type='submit' name='signin' onClick={authHandler} className={classes.login_signinButon}>
          {
          loading.signIn?(<ClipLoader color='black' size={15}/>):(
            "Sign In"
          )}
          </button>
        {
          error && <small>{error}</small>
        }
        </form>
        <p>By singning-in you are agreed to the AMZON FAKE CLONE conditions of use and sale. Please see our privacy notice, our cookies notice and our Interest-Based Ads notice.</p>
        <button type='submit' name='signup' onClick={authHandler} className={classes.createAccount}>
            {
          loading.signIn?(<ClipLoader color='black' size={15}/>):(
            "Create Your Amazon Account"
          )}
          </button>
        {
          error && <small style={{paddingTop:"5px", color:"red"}}>{error}</small>
        }
      </div>
    </section>
  )
}

export default Auth