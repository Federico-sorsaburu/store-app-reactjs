import React from 'react'

const ApiList = ({personajes}) => {
  return (
    <div>
        {personajes.map((pj) => <ApiList key={pj.id} pj={pj}/>)}


    </div>
  )
}

export default ApiList