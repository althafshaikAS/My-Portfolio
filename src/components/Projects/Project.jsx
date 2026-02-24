import React from 'react'
import './Project.css'

const Project = () => {
  const projects = [
    {
      title: 'HRMS Portal',
      techs: ['HTML5', 'CSS3', 'JavaScript', 'React'],
      description: 'The HRMS Portal is an integrated platform designed to streamline and automate all core HR operations within an organization.',
      features: [
        'Manage employee data, attendance, leave requests, and payroll',
        'Role-based dashboards for employees, HR, and management',
        'Enhances transparency, accuracy, and efficiency in daily HR activities'
      ],
      image: '/what-is-hrms-software.png',
      link: 'https://example.com/hrms',
      disabled: true  // Added: disable view button
    },
    {
      title: 'Foodie Page',
      techs: ['HTML5', 'CSS3', 'JavaScript'],
      description: 'Food is what we eat to stay alive and healthy. It comes in many different forms and flavours.',
      features: [
        'Responsive food gallery with beautiful UI',
        'Interactive menu exploration and filtering',
        'Smooth transitions and engaging user experience'
      ],
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80&auto=format&fit=crop',
      link: 'https://tasty-foodie.netlify.app/'
    },
    {
      title: 'Login Page',
      techs: ['HTML', 'CSS3'],
      description: 'Access your digital workspace anytime, anywhere with a secure and seamless login experience.',
      features: [
        'Secure authentication and validation',
        'Clean and intuitive login interface',
        'Responsive design for all devices'
      ],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=60',
      link: 'https://precious-starship-bd7053.netlify.app/'
    },
    {
      title: 'Telstra Hospital Management',
      techs: ['Salesforce CRM', 'Visual force Pages', 'Workflows', 'Approval Process','Reports & Dashboards','Security Model'],
      description: 'This project gives the complete doctor and Patient Information which includes their personal details. Doctors are giving scheduling to patients according to time. Patients are identifying the doctor’s available time to go and get treatment in the hospital.',
      features: [
        'Responsible for creating Page Layouts, Record Types, Validation Rules, Workflows, Approval Process',
        'Customized Apps, Objects, Tabs etc using SalesForce.com Tools.',
        'Involved in customization of Lookups, Involved in customization of picklists.',
        'Created various reports and dashboards for better analysis of data.',
        'Implemented security model using profiles, roles and permission sets to control data access.'
      ],
      image: '/what-is-hrms-software.png',
      link: 'https://example.com/hrms',
      disabled: true  // Added: disable view button
    },
    {
      title: 'Recruitment Management Application',
      techs: ['Salesforce Administration'],
      description: 'The Recruitment Management Application is an integrated platform designed to streamline and automate all core HR operations within an organization.',
      features: [
        'Customized Salesforce environments through the design of Custom Objects, Record Types, Page Layouts, Validation Rules, Field Dependencies, and Email Templates.',
        'Ensured data integrity by establishing Lookup/Master-Detail relationships and creating junction objects.',
        'Provides automated workflows for each stage of the hiring lifecycle.',
        'Recruitment Management Application built on Salesforce to streamline candidate tracking, job postings, interview scheduling, and offer management.',
        'Ensures end-to-end visibility of recruitment activities for HR teams and hiring managers.'
      ],
      image: '/what-is-hrms-software.png',
      link: 'https://example.com/hrms',
      disabled: true  // Added: disable view button
    }
  ]

  return (
    <div>
        <div id='projects' className="project">
            <div className="project-title">
                <h1>My Projects</h1>
            </div>

            <div className="projects-grid">
              {projects.map((proj, idx) => (
                <div key={idx} className="project-card">
                  <div className="project-header">
                    <h3>{proj.title}</h3>
                    <div className="tech-stack">
                      {proj.techs.map((tech, i) => (
                        <span key={i} className="tech-badge">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <p className="project-description">{proj.description}</p>

                  <ul className="project-features">
                    {proj.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    {/* Changed: only show button if not disabled */}
                    {!proj.disabled && (
                      <a href={proj.link} target="_blank" rel="noopener noreferrer" className="btn-view">View Project</a>
                    )}
                  </div>
                </div>
              ))}
            </div>

        </div>
    </div>
  )
}

export default Project