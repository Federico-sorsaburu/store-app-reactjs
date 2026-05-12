import React from 'react'

const FetCountry = () => {
    fetch('https://restcountries.com/v3.1/name/argentina')
    .then((res) => res.json())
    .then((data => console.log(data)))
  return (
    <div>FetCountry</div>
  )
}

export default FetCountry