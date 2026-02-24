import React, { useState } from 'react'
import './Navbar.css'
// import menu_open from '../../assets/menu_open.svg'
// import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {
  const [active, setActive] = useState('home')

  const handleClick = (section) => {
    setActive(section)
    document.getElementById(section).scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className='navbar'>
    <h1>Althaf Shaik</h1>
    {/* <img src={menu_open} alt="" className='nav-open' /> */}
    <ul className="nav-menu">
      {/* <img src={menu_close} alt="" className='nav-close' /> */}
        <li><a href="#home" onClick={() => handleClick('home')} className={active === 'home' ? 'active' : ''}>Home</a></li>
        <li><a href="#about" onClick={() => handleClick('about')} className={active === 'about' ? 'active' : ''}>About</a></li>
        <li><a href="#skills" onClick={() => handleClick('skills')} className={active === 'skills' ? 'active' : ''}>Skills</a></li>
        <li><a href="#projects" onClick={() => handleClick('projects')} className={active === 'projects' ? 'active' : ''}>Projects</a></li>
        <li><a href="#contact" onClick={() => handleClick('contact')} className={active === 'contact' ? 'active' : ''}>Contact</a></li>
    </ul>
    {/* <div  id='contact' className="nav-connect">connect with me</div> */}
    </div>
  )
}

export default Navbar