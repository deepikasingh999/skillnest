import React, { useState } from 'react'
import { Link } from 'react-scroll';

import './Navbar.css'
import { useEffect } from 'react'
const Navbar = () => {
 
  const [sticky ,setSticky]=useState(false)
  const[appear,setAppear]=useState(false)

  useEffect(()=>{
     window.addEventListener('scroll',()=>{
      window.scrollY>50? setSticky(true):setSticky(false)
     })
  },[])

  const Navapper=()=>{
    setAppear(pre=>!pre)
  }

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>

     <i class="ri-graduation-cap-line">  SkillNest</i>
     <ul className={appear?"design":''}>
        <li><Link  to='hero' smooth={true} offset={-100} duration={500}>Home</Link ></li>
        <li><Link  to='program' smooth={true} offset={-330} duration={500}>Program</Link ></li>
        <li><Link  to='about' smooth={true} offset={-160} duration={500}>About Us</Link ></li>
        <li><Link  to='campus' smooth={true} offset={-290} duration={500}>Campus</Link ></li>
        <li><Link  to='testimonials' smooth={true} offset={-200} duration={500}>Testimonials</Link ></li>
        <li><Link  to='contact' smooth={true} offset={-190} duration={500} className='btn'>Contact us</Link ></li>
     </ul>

     <i class="ri-menu-line" onClick={ Navapper} ></i>
    </nav>
  )
}

export default Navbar
