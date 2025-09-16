import React, { useState } from 'react'
import userContext from './Contextapi'

const Contextprovider = (props) => {
   const userdetail={
      name:"shivam",
      age:"21",
      education:"btech"
   }
   const [user,setUser]=useState(userdetail)
  return (
    <div>
      <userContext.Provider value={user}>
         {props.children}
      </userContext.Provider>
    </div>
  )
}

export default Contextprovider
