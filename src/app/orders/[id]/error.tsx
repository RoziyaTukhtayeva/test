"use client"

import React, { useEffect } from 'react'

const Error = ({error, reset} :{error: Error; reset: ()=>void}) => {
    useEffect(()=>{
        console.error(error)
    }, [error])
  return (
    <div>
      <h1>Something went wrong!</h1>
      <button onClick={()=>reset()}>Go back!</button>
    </div>
  )
}

export default Error
