import React from 'react'
import './Footer.css'


const Footer = () => {
  
  const year = new Date().getFullYear()

  return (
    <div className='footer'>
        <div className="footer-bottom">
            <p>© {year} Shaik Althaf. All rights reserved.</p>
        </div>

        <div className="footer-social">
          <a href="https://www.instagram.com/althaf_shaik.__?igsh=djdhZDdvODBmaXB1" target="_blank" rel="noopener noreferrer" className="social-link" title="Instagram">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram"
              onError={(e)=>{e.currentTarget.onerror=null; e.currentTarget.src='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="100%" height="100%" fill="%23fff"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23666" font-size="10">IG</text></svg>'}} />
          </a>
          <a href="https://www.linkedin.com/in/althaf2022?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
            <img src="https://cdn-icons-png.flaticon.com/512/3536/3536505.png" alt="LinkedIn"
              onError={(e)=>{e.currentTarget.onerror=null; e.currentTarget.src='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="100%" height="100%" fill="%23fff"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23666" font-size="10">IN</text></svg>'}} />
          </a>
          <a href="https://github.com/althafshaik18" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
            <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub"
              onError={(e)=>{e.currentTarget.onerror=null; e.currentTarget.src='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="100%" height="100%" fill="%23fff"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23666" font-size="10">GH</text></svg>'}} />
          </a>
        </div>
    </div>
  )
}

export default Footer