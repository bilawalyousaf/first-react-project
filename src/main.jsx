import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.getElementById('root')).render(
<StrictMode>
  <div className="intro">
    <p id='name'>Bilawal Yousaf Khan</p>
    <p>Address: 123 Main Street, Karachi, Pakistan </p>
    <p>Cell No #: 03-123456789</p>
    <span>Github Link: <a href="https://github.com/bilawalyousaf" target='_blank'>Visit Link</a></span>
  </div>
  <hr />

  <div className="objective">
    <h2>Objective:</h2>
    <p>Motivated and hardworking student seeking opportunities to improve skills and gain professional experience in the IT field.</p>
  </div>

  <div className="education"> 
    <h2>Education:</h2>
   <ul>
    <li><h4>Matriculation</h4>
      <ul>
      <li><p>School: ABC High School</p></li>
      <li><p>Year of Completion: 2020</p></li>
      <li><p>Grade: A+</p></li>
    </ul>

    <li><h4>Intermediate in Computer Science</h4></li>
<ul>
  <li><p>ABC College Karachi</p></li>
  <li><p>2024 – Present</p></li>
  <li><p>Grade: A+</p></li>
</ul> 

  </li>
</ul>
  </div>

  <div className="skills">
    <h2>Skills:</h2>
    <ul>
      <li><p>HTML</p></li>
      <li><p>CSS</p></li>
      <li><p>JAVASCRIPT</p></li>
      <li><p>REACT JS</p></li>
      <li><p>MS WORD</p></li>
      <li><p>PYTHON</p></li>
      <li><p>PHP</p></li>
      <li><p>NODE JS</p></li>
      <li><p>TYPE SCRIPT</p></li>
      <li><p>SCSS</p></li>
    </ul>
  </div>

  <div className="experience">
    <h2>Experience</h2>
    <p>Frontend Intern</p>
<p>Tech Solutions Pvt Ltd</p>
<p>3 Months Internship</p>

<p>Created responsive web pages </p>
<p>Fixed UI issues</p>
<p>Worked with team on small projects</p>
  </div>

  <div className="refrence">
    <h2>References</h2>
    <p>Available upon request.</p>
  </div>



  </StrictMode>,
)
