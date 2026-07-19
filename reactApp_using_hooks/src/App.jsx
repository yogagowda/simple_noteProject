import React from 'react'

export default function App() {

  function getValue(ele){
    console.log(ele.target.value)

  }
  return (
    <div>
      <input type='text' onChange={getValue} placeholder='Enter Your Name'/>
    </div>
  )
}
