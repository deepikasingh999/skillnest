import React from 'react'
import'./about.css'
import program_1 from '../../assets/best-friends-graduation-ceremony.jpg'
const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={program_1 }alt="" className='about-img'/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERESITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>📚 Welcome to our education platform, where learning meets innovation. We offer expertly designed courses tailored to every learner’s journey. Interactive tools and real-time feedback make studying engaging and effective.
           </p>
           <p> join a vibrant community of curious minds and passionate educators. Explore subjects through videos, quizzes, and hands-on projects. Track your progress and celebrate milestones as you grow.
          </p>
        <button className='btn'>Explore more</button>
      </div>
    </div>
  )
}

export default About
