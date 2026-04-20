import { useState } from 'react'


import './styles/App.scss'
import Header from './sections/Header'
import Footer from './sections/Footer'
import { Outlet } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
        <Outlet/>
      <Footer/>
    </>
  )
}

export default App
