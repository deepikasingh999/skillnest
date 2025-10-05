import React from 'react'
import './contact.css'
const Contact = () => {

const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1bb67ac8-117e-4379-a07c-00615445835a");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  
  return (
    <div className='contact'>
      
      <div className="contact-col">
      <h3>Send us a message <i class="ri-message-2-line"></i></h3>
      <p>We’d love to hear from you! Whether you have questions about our courses, need help choosing the right learning path, or just want to say hello — we’re here for you.</p>

      <ul>
        <li> 📧 learnmore@gmail.com</li>
        <li> 📞 +9 123-654-987</li>
        <li> 🏢 SkillNest Learning Pvt. Ltd.<br/> 2nd Floor, Knowledge Hub,<br/> Sector 62, Noida, Uttar Pradesh, India</li>
      </ul>
      </div>

       <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your name</label>
          <input type="text" name="name"  placeholder='enter your name' required/>

          <label >Phone Number</label>
           <input type="text" name="phone"  placeholder='enter your mobile number' required/>

           
          <label >Write your messages here</label>
           <textarea name="message" rows="6" placeholder='enter your messagge' required></textarea>
           <button className='btn dark-btn'>Submit now <i class="ri-arrow-right-line"></i></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
