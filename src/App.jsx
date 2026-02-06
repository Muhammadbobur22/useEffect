import React, { useEffect, useState } from 'react'
import "./App.css"

const App = () => {
  const [ data , setData] = useState([])

  useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => setData(data.products))



  },[])
  return (
    <div className='wrapper'>
      {
        data.map((item,index)=>(
          <div key={index} className='container'>
            <h3>{item.title}</h3>
            <img className='img' src={item.images} alt={item.title} />
            <p>{item.description}</p>
            <b>${item.price}</b>
            <p>{item.rating}</p>
            {
              item.tags.map((child)=>{
                return(
                    <p>#{child}</p>
                
                )
              })
            }
            <p>{item.category}</p>

           
           
          </div>
        ))
      }
    </div>
  )
}

export default App
