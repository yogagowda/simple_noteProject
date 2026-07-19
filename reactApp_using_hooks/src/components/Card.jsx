import React from 'react'

function Card(props) {

  console.log(props)
  
  return (
    <div className='card'>
      <p>Name:{props.user.name}</p>
      <p>Age:{props.user.age}</p>
      <p>Address:{props.user.address}</p>
    </div>
  );
}

export default Card;