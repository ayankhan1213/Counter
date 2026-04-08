import React, { useState } from 'react'

const App = () => {
  const [num, setfirst] = useState(0)
  return (
    <>
      <h2>Counter</h2>
      <h4>{num}</h4>
      <div className="button-container">
        <button onClick={()=>{
          setfirst(num+1)
        }} className='first'>Increase</button>
        <button onClick={()=>{
          setfirst(num-1)
        }} className='second'>Decrease</button>
      </div>
    </>
  )
}

export default App