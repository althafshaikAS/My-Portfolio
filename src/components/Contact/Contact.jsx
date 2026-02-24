import React, { useState } from 'react'
import './Contact.css'
import mail_icon from '../../assets/mail_icon.svg'
import phone_icon from '../../assets/call_icon.svg'
import location_icon from '../../assets/location_icon.svg'


const Contact = () => {
  const [result, setResult] = useState(null);
  const [snackbar, setSnackbar] = useState({ visible: false, message: '' });

  const showSnackbar = (msg) => {
    setSnackbar({ visible: true, message: msg });
    setTimeout(() => setSnackbar({ visible: false, message: '' }), 3000);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    if (!form.checkValidity()) {
      setResult("Please fill in Name, Email and Message.");
      showSnackbar("Please fill in Name, Email and Message.");
      return;
    }

    const formData = new FormData(form);
    formData.append("access_key", "a4c96561-3c7f-4525-a513-afd8e1d80349");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        setResult("Form Submitted Successfully");
        form.reset();
        showSnackbar("Form submitted successfully");
      } else {
        setResult("Error submitting form");
        showSnackbar("Error submitting form");
      }
    } catch (err) {
      setResult("Network error");
      showSnackbar("Network error");
    }
  };

  return (
    <div id='contact' className='contact'>
      <div className="contact-title">
        <h1>Contact Me</h1>
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <p>If you have any questions or would like to work together, feel free to reach out!</p>
          <div className="contact-info">
            <div className="contact-detail">
              <img src={mail_icon} alt=""/><p>shaikalthaf417@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={phone_icon} alt=""/><p>+91 9701697072</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt=""/><p>Hyderabad, India</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className='contact-right' noValidate>
          <label>Name <span aria-hidden="true">*</span></label>
          <input name="name" type="text" placeholder='Enter Your Name' required aria-required="true" />
          <label>Email <span aria-hidden="true">*</span></label>
          <input name="email" type="email" placeholder='Enter Your Email' required aria-required="true" />
          <label>Message <span aria-hidden="true">*</span></label>
          <textarea name='message' rows="8" placeholder='Your Message' required aria-required="true"></textarea>

          <button type='submit' className='contact-submit'>Send Message</button>
          {result && <p className="form-result" role="status">{result}</p>}
        </form>
      </div>

      <div
        className={`snackbar${snackbar.visible ? ' show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {snackbar.message}
      </div>
    </div>
  )
}

export default Contact