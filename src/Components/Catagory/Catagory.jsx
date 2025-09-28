import React from 'react'
import {catagoryInformations} from './catagoriesInfos'
import CatagoryCard from './CatagoryCard'
import classes from './catagory.module.css'

function Catagory () {
  return (
    <section className={classes.catagory_container}>
         {
            catagoryInformations.map((infos)=>(
                <CatagoryCard data = {infos}/>
            ))
         }
    </section>
  )
}

export default Catagory