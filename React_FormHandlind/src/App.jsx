import React from 'react'
import { useState } from 'react'

function App() {
    const [title, settitle] = useState('')

  const SubmitHandler=(e)=>{
    e.preventDefault() // it prevent page refresh
    console.log(title)
    settitle('')
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        SubmitHandler(e)
      }}>
        <input type="text" placeholder='enter your name' value={title} onChange={(e)=>{
          settitle(e.target.value)
        }} />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App