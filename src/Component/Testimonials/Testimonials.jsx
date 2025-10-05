import React, { useState } from 'react'
import './Testimonials.css'
import img_1 from '../../assets/young-man-standing-straight-posing-front-blue-t-shirt-white-suit-jacket-looking-serious.jpg'
import img_2 from '../../assets/young-beautiful-woman-smiling-posing-purple-wall.jpg'
import img_3 from '../../assets/young-woman-with-short-hair-wearing-grey-jacket-looking-front-happy-positive-smiling-confident-standing-white-wall.jpg'
import img_4 from '../../assets/business-man-curly-cute-handsome-guy-black-suit-close-up-smiling.jpg'

const Testimonials = () => {
const [position, setPosition] = useState(0);

const slideForward = () => {
  setPosition(prev =>(prev<3?prev + 1:3));
}

const slideBackward = () => {
  setPosition(prev => (prev > 0 ? prev - 1 : 0)); 
}

  return (
    <div className='testimonials'>
        <i class="ri-arrow-left-s-line" onClick={slideBackward}></i> 
        <i class="ri-arrow-right-s-line" onClick={slideForward}></i>

        <div className="slider">
          <ul style={  {transform: `translateX(-${position * 25}%)`,
    transition: 'transform 0.5s ease-in-out'}}>
            <li>
                <div className="slide">
                    <div className="info">
                        <img src={img_1} alt="" />
                        <div>
                            <h3>Willion Jackson</h3>
                            <span>Google,USA</span>
                        </div>
                    </div>
                    <p>🌟This platform transformed the way I learn—everything is so clear and interactive.I finally feel confident tackling subjects I used to struggle with.Highly recommend it to anyone serious about improving their skills.</p>
                </div>
            </li>
              <li>
                <div className="slide">
                    <div className="info">
                        <img src={img_2} alt="" />
                        <div>
                            <h3>Willion Jackson</h3>
                            <span>Google,USA</span>
                        </div>
                    </div>
                    <p>🌟This platform transformed the way I learn—everything is so clear and interactive.I finally feel confident tackling subjects I used to struggle with.Highly recommend it to anyone serious about improving their skills.</p>
                </div>
            </li>

              <li>
                <div className="slide">
                    <div className="info">
                        <img src={img_3} alt="" />
                        <div>
                            <h3>Willion Jackson</h3>
                            <span>Google,USA</span>
                        </div>
                    </div>
                    <p>🌟This platform transformed the way I learn—everything is so clear and interactive.I finally feel confident tackling subjects I used to struggle with.Highly recommend it to anyone serious about improving their skills.</p>
                </div>
            </li>

              <li>
                <div className="slide">
                    <div className="info">
                        <img src={img_4} alt="" />
                        <div>
                            <h3>Willion Jackson</h3>
                            <span>Google,USA</span>
                        </div>
                    </div>
                    <p>🌟This platform transformed the way I learn—everything is so clear and interactive.I finally feel confident tackling subjects I used to struggle with.Highly recommend it to anyone serious about improving their skills.</p>
                </div>
            </li>
          </ul>
        </div>
       </div>
  )
}

export default Testimonials