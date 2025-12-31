import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Banner from './components/Banner.jsx'
import Navbar from './components/Navbar.jsx'
import Pricing from './components/Pricing.jsx'
import Table from './components/Table.jsx'
import Footer from './components/Footer.jsx'
function App() {
  

  return (
    <>
    <Navbar/>
    <Banner/>
    <Pricing/>
    <Table/>
    <Footer/>
    </>
  )
}

export default App
