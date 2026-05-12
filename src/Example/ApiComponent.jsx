import React, { useEffect, useState } from 'react'
import ApiList from './ApiList'

const ApiComponent = () => {
    const [personajes, setPersonajes] = useState([])



 useEffect(() => {
  fetch('https://rickandmortyapi.com/api/character')
    .then((res) => res.json()) // lo traduzco
    .then((respuesta) => setPersonajes(respuesta.results))
    .catch((error) => console.log(error))
}, [])

console.log(personajes)
  return (
    
        <ApiList personajes={personajes} />
    
  )
}

export default ApiComponent