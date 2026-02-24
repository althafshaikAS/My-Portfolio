import React from 'react'
import './About.css'

const About = () => {
  return (
    <div id='about' className='about'>
     <div className="about-title">
        <h1>About Me</h1>
     </div>
<div className="about-section">
   
    <div className="about-right">
        <div className="about-para">
        <p>Hello! I'm Althaf Shaik, a passionate Frontend Developer based in Hyderabad. I specialize in building beautiful, responsive, and highly functional user interfaces that deliver seamless user experiences. With a strong foundation in HTML, CSS, and JavaScript, I bring designs to life using modern frameworks like React.</p>
        <p>Along with frontend development, I also have hands-on experience with Java, Spring Boot, and MySQL, allowing me to work comfortably across both frontend and backend. This full-stack understanding helps me build more efficient, scalable, and well-structured applications.</p>
        {/* <p>My journey in web development started with a fascination for how websites are built and a desire to create my own. Over the years, I've honed my skills through various projects, both personal and professional, allowing me to develop a keen eye for detail and a commitment to writing clean, efficient code.</p> */}
        {/* <p>When I'm not coding, I enjoy exploring the latest trends in web design, contributing to open-source projects, and collaborating with other developers to learn and grow. I'm always eager to take on new challenges and expand my skill set in this ever-evolving field.</p> */}
    </div>
    <div id='skills' className="about-skills">
        <h1>My Skills</h1>
        <div className="skills-container">
          <div className="skill-card">
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" />
            <h3>HTML5</h3>
          </div>
          <div className="skill-card">
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="CSS3" />
            <h3>CSS3</h3>
          </div>
          <div className="skill-card">
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JavaScript" />
            <h3>JavaScript</h3>
          </div>
          <div className="skill-card">
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" alt="React JS" />
            <h3>React JS</h3>
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/salesforce.svg" alt="Salesforce CRM" />
            <h3>Salesforce CRM</h3>
          </div>

          <div className="skill-card">
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg" alt="Java" />
            <h3>Java</h3>
          </div>
          <div className="skill-card">
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg" alt="Spring" />
            <h3>Spring</h3>
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/springboot.svg" alt="Spring Boot" />
            <h3>Spring Boot</h3>
          </div>
        </div>
    </div>

    {/* Added: Experience section */}
    <div id='experience' className="about-experience">
        <h1>My Experience</h1>
        <div className="experience-container">
          <div className="experience-card">
            <div className="experience-role">
              <h3>Frontend Developer</h3>
              <p className="company">ASCUS TECH PVT LTD.</p>
              <p className="duration">2025 - Present</p>
              <p>Description:</p>
              <ul>
                <li>Developed a complete HR Management System with secure authentication, role-based access, and user-friendly dashboards.</li>
                <li>The system includes employee management, attendance tracking, leave requests, project allocations, Todo, and admin controls.</li>
              </ul>
              <p>Key Contributions:</p>
              <ul>
                <li>Built a responsive and modern UI using React, MUI, and Bootstrap</li>
                <li>Implemented signup, first-time login, OTP verification, password reset flow</li>
                <li>Created dynamic dashboards for employees, managers, and admin (CEO dashboard)</li>
                <li>Integrated JWT authentication and protected routes on frontend and backend</li>
                <li>Designed optimized database tables and relationships in MySQL</li>
                <li>Implemented automated email notifications for birthday wishes and alerts</li>
                <li>Developed a To-Do Task Management Module with features like task creation, updating, deletion, status change, and user-wise filtering</li>
                <li>Connected frontend and backend using Axios and handled API error states</li>
                <li>Improved overall performance and user experience with clean UI components</li>
              </ul>
            </div>
            <hr className="role-separator" />
            <div className="experience-role">
              <h3>Salesforce Administrator</h3>
              <p className="company">ASCUS TECH PVT LTD.</p>
              <p className="duration">2024 - 2025</p>
              <p>Description:</p>
              <ul>
                <li>Managed Salesforce CRM configurations, customizations, and data management.</li>
                <li>Implemented workflows, approval processes, and reports for efficient business operations.</li>
              </ul>
              <p>Key Contributions:</p>
              <ul>
                <li>Configured custom objects, fields, page layouts, and validation rules</li>
                <li>Developed custom workflows and approval processes for automated business logic</li>
                <li>Created reports and dashboards for data visualization and insights</li>
                <li>Managed user roles, profiles, and permissions for secure access control</li>
                <li>Integrated Salesforce with external systems using APIs</li>
                <li>Provided training and support to end-users for effective adoption</li>
              </ul>
            </div>
          </div>
        </div>
    </div>

</div>
</div>
    </div>
  )
}

export default About