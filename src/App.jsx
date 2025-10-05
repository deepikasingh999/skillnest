import React from 'react'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Programs from './Component/Programs/Programs'
import About from './Component/About/about'
import Title from './Component/Title/title'
import Campus from './Component/Campus/campus'
import Testimonials from './Component/Testimonials/Testimonials'
import Contact from './Component/Countact/contact'
import Footer from './Component/Footer/footer'

const App = () => {
  return (
    <>
      <Navbar></Navbar>
       <Hero></Hero>
       <div className="container">
         <Title subtitle='Our PROGRAM' titlenew='What We Offer'/>
       <Programs></Programs>
       <About></About>
      <Title subtitle='Gallery' titlenew='Campus Photoes'/>
      <Campus></Campus>
       <Title subtitle='TESTIMONIALS' titlenew='What Student Says'/>
       <Testimonials></Testimonials>
          <Title subtitle='Contact Us' titlenew='Get in Touch'/>
          <Contact></Contact>
          <Footer></Footer>
       </div>
      
    
    </>
  )
}

export default App
