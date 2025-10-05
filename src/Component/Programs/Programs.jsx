import React from 'react'
import './Programs.css'
import program_1 from '../../assets/proud-girl-with-her-diploma.jpg'
import program_2 from '../../assets/fresh-graduate-with-diploma-posing-white-background.jpg'
import program_3 from '../../assets/expressive-man-is-posing-studio.jpg'
const Programs = () => {
  return (
    <div className='programs'>
      <div className="program">
            <img src={program_1} alt="" />
            <div className="caption">
                <i class="ri-book-open-line"></i>
                <p>Graduation Degree</p>
            </div>
      </div>

      <div className="program">
            <img src={program_2} alt=""  />
             <div className="caption">
               <i class="ri-id-card-line"></i>
                <p>Masters Degree</p>
            </div>
      </div>
      <div className="program">
            <img src={program_3} alt="" />
             <div className="caption">
               <i class="ri-government-line"></i>
                <p>Post Graduation</p>
            </div>
      </div>

    </div>
  )
}

export default Programs
