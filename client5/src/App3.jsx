import React from 'react'
import "./App.css"

const App = ()=>{
    return(
        <>
         <div class="flex justify-center">
        <div class="box-border size-60 border-2 p4">
         <h1 className="bold" justify-center="flex justify-center" >My bio data</h1>
        <div p-px="p-8.." class="bg-sky-400">
        <ul className="italic"> <br />
        <li>name: Ahmed Ali Qureshi</li> <br />
         <li>age: 21</li> <br />
         <li>number: 897XXXX</li> <br />
         <li>height: 5 feet 11 inches</li> <br />
         <li>Birthday: 3/4/2004</li> <br />
         <p class="italic">
            i am learning full stack development at CFI
        </p>
        </ul>
        </div>
                
            </div>


        </div>

        </>
    )
}

export default App