import React from 'react'
import './campus.css'
import img_1 from '../../assets/discussing-video-course.jpg'
import img_2 from '../../assets/girl-sitting-table-with-notebooks-writing.jpg'
import img_3 from '../../assets/father-with-baby-using-laptop-desk.jpg'
import img_4 from '../../assets/entrepreneurs-meeting-office.jpg'
const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={img_1} alt="" />
        <img src={img_2} alt="" />
        <img src={img_3} alt="" />
        <img src={img_4} alt="" />
      </div>
      <button className='btn dark-btn'>see more here<i class="ri-arrow-right-line"></i></button>
    </div>
  )
}

export default Campus
