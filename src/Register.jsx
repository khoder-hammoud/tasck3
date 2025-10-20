import React from 'react'

const Register = () => {
  return (
    <div>
          <div style={{backgroundColor:"red", width:"400px",height:"700px "}}>

    <h1>Register</h1>
     <form action="">
      <label htmlFor="#w1"> your name:</label>
      <input id='w1' type="text" />
      <hr />
      <label htmlFor="#w2"> your email:</label>
      <input id='w2' type="email" />
      <hr />
      <label htmlFor="#w3"> nmbr phon:</label>
      <input id='w3' type="number" />
      <hr />
      <label htmlFor="#w4">password</label> 
      <input id='w4' type="password" />
      <hr />
      <label htmlFor="#w5">your photo</label> 
      <input id='w5' type="image" />
      <hr />
     </form>

    </div>
    </div>
  )
}

export default Register
