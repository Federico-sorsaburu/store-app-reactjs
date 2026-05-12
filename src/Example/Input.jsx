import React, { useState } from 'react'

const Input = () => {
    const [name, setName] = useState('')


    const inputHandler = (e) => {
        setName(e.target.value)
    }
    const noVocales = (e) => {
        console.log(e,'event')
    }
    
  return (
    <div>
        <h1>Input Comun</h1>
       <h2>{name}</h2>
        <input name='nombre' type='text' placeholder='ingrese su nombre' onChange={inputHandler}/>
   <h2>input sin vocal</h2>
   <input name='sin-vocales' type='text' placeholder='ingrese su nombre'/>
    </div>
  )
}

export default Input