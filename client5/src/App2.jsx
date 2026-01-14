import React from 'react'
import "./App.css"

const App = () =>{
    let styleText={
        color:"gray",
    };
    return (
     <>
     <h1 className="text-3xl font-bold underline">
        hellow world
     </h1>

     <h2 style={{color:"blue"}}>SG</h2>

     <h2 style={styleText}>Ahmed</h2>

      <div class="header">This is react 3rd method</div>

     </>
    )
}

export default App