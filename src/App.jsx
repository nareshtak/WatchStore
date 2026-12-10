import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import FeaturesPage from './Pages/FeaturesPage'
import FaqPage from './Pages/FaqPage'
import ContactUsPage from './Pages/ContactUsPage'
import ErrorPage from './Pages/ErrorPage'
import PrivacyPolicyPage from './Pages/PrivacyPolicyPage'

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<AboutPage/>}></Route>
      <Route path='/shop' element={<ShopPage/>}></Route>
      <Route path='/features' element={<FeaturesPage/>}></Route>
      <Route path='/faq' element={<FaqPage/>}></Route>
      <Route path='/contactus' element={<ContactUsPage/>}></Route>
      <Route path='/privacypolicy' element={<PrivacyPolicyPage/>}></Route>
      <Route path='/*' element={<ErrorPage/>}></Route>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App