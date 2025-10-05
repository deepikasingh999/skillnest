import React from 'react'
import'./Hero.css'
const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>A cozy hub for bulding skills.</h1>
        <p>SkillNest is a dynamic and fast-growing education platform that focuses on bridging the gap between academic learning and real-world industry skills.</p>
        <button className='btn'>Explore more <i class="ri-arrow-right-line"></i></button>
      </div>
    </div>
  )
}

export default Hero
