import React, { useState, useEffect } from 'react'
import './Hero.css'
import profile_pic from '../../assets/shared image (2).jpg'


function Hero() {
  // typing states
  const nameText = "i'm Althaf Shaik,"
  const roleText = " FRONTEND DEVELOPER"
  const [nameShown, setNameShown] = useState('')
  const [roleShown, setRoleShown] = useState('')
  // Changed: two flags so each span shows cursor only while its own typing runs
  const [typingName, setTypingName] = useState(true)
  const [typingRole, setTypingRole] = useState(true)

  // achievements counters
  const [years, setYears] = useState(0)
  const [projectsCount, setProjectsCount] = useState(0)
  const [internships, setInternships] = useState(0)
  const [certifications, setCertifications] = useState(0)

  useEffect(() => {
    let nameIdx = 0
    let roleIdx = 0
    let nameInterval = null
    let roleInterval = null

    // start both typing intervals immediately (no delay)
    setTypingName(true)
    setTypingRole(true)

    nameInterval = setInterval(() => {
      const ch = nameText.charAt(nameIdx)
      if (ch) {
        setNameShown((s) => s + ch)
        nameIdx++
      } else {
        clearInterval(nameInterval)
        setTypingName(false)
      }
    }, 60) // name typing speed

    roleInterval = setInterval(() => {
      const rch = roleText.charAt(roleIdx)
      if (rch) {
        setRoleShown((s) => s + rch)
        roleIdx++
      } else {
        clearInterval(roleInterval)
        setTypingRole(false)
      }
    }, 40) // role typing speed

    // start counters immediately (animate alongside typing)
    startCounters()

    return () => {
      if (nameInterval) clearInterval(nameInterval)
      if (roleInterval) clearInterval(roleInterval)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const startCounters = () => {
    // Years: animate to 2.5
    const targetYears = 3.5
    let y = 0
    const yInterval = setInterval(() => {
      y = +(y + 0.1).toFixed(1)
      setYears(y)
      if (y >= targetYears) clearInterval(yInterval)
    }, 80)

    // Projects: animate to 2 then keep plus sign
    const targetProjects = 2
    let p = 0
    const pInterval = setInterval(() => {
      p++
      setProjectsCount(p)
      if (p >= targetProjects) clearInterval(pInterval)
    }, 250)

    // Internships: animate to 1
    const targetIntern = 1
    let it = 0
    const iInterval = setInterval(() => {
      it++
      setInternships(it)
      if (it >= targetIntern) clearInterval(iInterval)
    }, 350)

    // Certifications: animate to 2
    const targetCert = 2
    let c = 0
    const cInterval = setInterval(() => {
      c++
      setCertifications(c)
      if (c >= targetCert) clearInterval(cInterval)
    }, 300)
  }

  return (
    <div className='hero'>
      <img
        src={profile_pic}
        alt=""
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="100%" height="100%" fill="%23eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23666" font-size="14">No Image</text></svg>';
        }}
      />
      <h1>
        {/* show blinking cursor only while that specific text is typing */}
        <span className={typingName ? 'typing' : ''}>{nameShown}</span>
        <span className={`role ${typingRole ? 'typing' : ''}`}>{roleShown}</span>
      </h1>
      <p>I am a frontend developer with a passion for creating beautiful and functional user interfaces.</p>

      <div className="hero-actions">
        <a
          href="#contact"
          className="hero-connect"
          onClick={(e) => {
            e.preventDefault()
            const el = document.getElementById('contact')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          connect me
        </a>

        <a
          href="/AlthafResExp (2).pdf"
          className="hero-resume"
          target="_blank"
          rel="noopener noreferrer"
        >
          My resume
        </a>
      </div>

      <div className="about-achievements">
        <div className="achievement">
          <h2>{years.toFixed(1)}</h2>
          <p>Years of Experience</p>
        </div>

        <div className="achievement">
          <h2>{projectsCount}{projectsCount >= 2 ? '+' : ''}</h2>
          <p>Projects Completed</p>
        </div>

        <div className="achievement">
          <h2>{internships}</h2>
          <p>Internship Completed</p>
        </div>

        <div className="achievement">
          <h2>{certifications}</h2>
          <p>Certifications Completed</p>
        </div>
      </div>
    </div>
  )
}

export default Hero