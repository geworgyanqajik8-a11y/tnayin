import { useState } from 'react'
import './App.css'
import Products from './assets/component/Products'

function App() {
  const [inpValue,setInpValue] = useState("")

  return (
    <>
      <div>
        <input type="text" 
        value={inpValue}
         onChange={(e) => setInpValue(e.target.value)}/>
      </div>
      <Products searchValue={inpValue}/>
    </>
  )
}

export default App
