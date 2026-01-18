import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import '../src/component/nav'
import Products from './component/productsPage'
import Nav from '../src/component/nav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Nav />
      </div>
      <div className='content'>
        <Products/>
      </div>
    </>
  
  )
}

export default App
