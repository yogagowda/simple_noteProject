import React, { useState } from 'react'

function IncDecCard() {
     const [num,setnum] = useState(0)
 
  let incrimetValue=()=>{
    setnum(num+1)
  }

 let decrimentvalue=()=>{
  setnum(num-1)

  }
  return (
    <div className='card'>
       <h1 className='result'>{num}</h1>
       <div>
        <button  className="btn" onClick={incrimetValue} >Incriment</button>
      <button className="btn" onClick={decrimentvalue}>Decriment</button>
       </div>
      
     </div>
  )
}

export default IncDecCard