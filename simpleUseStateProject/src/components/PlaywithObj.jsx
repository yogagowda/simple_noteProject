import React, { useState } from 'react';

function PlaywithObj() {
  const [user, setUser] = useState({
    name: "yoag",
    age: 30
  });

  function updateUser(){
    
  setUser(prev => ({...prev, age: 40}));
  }

  return (
    <>
      <div>
        <p >The selected userName is {user.name} {user.age}</p>
        <button className='btn' onClick={updateUser}>update User</button>
      </div>
    </>
  );
}

export default PlaywithObj;