import React, { Component } from 'react'
import { Link } from 'react-router-dom'


const Navbar=()=>
 {

    return (
      <div>
        <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark  ">
  <div className="container-fluid">
    <a className="navbar-brand" style={{fontSize: 28}} href="/">News Stain</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex ms-auto">
        
        {/* <li className="nav-item"><Link className="nav-link" to="/">HOME</Link></li> */}
        <li className="nav-item" style={{fontSize: 18}}><Link className="nav-link" to="/Business">BUSINESS </Link></li>
        <li className="nav-item"  style={{fontSize: 18}}><Link className="nav-link" to="/Entertainment">ENTERTAINMENT</Link></li>
        <li className="nav-item" style={{fontSize: 18}}><Link className="nav-link" to="/General">GENERAL</Link></li>
        <li className="nav-item" style={{fontSize: 18}}><Link className="nav-link" to="/Health">HEALTH</Link></li>
        <li className="nav-item" style={{fontSize: 18}}><Link className="nav-link" to="/Science">SCIENCE</Link></li>
        <li className="nav-item" style={{fontSize: 18}}><Link className="nav-link" to="/Sports">SPORTS</Link></li>
        <li className="nav-item " style={{fontSize: 18}}><Link className="nav-link " to="/Technology">TECHNOLOGY</Link></li>

      </ul>
     

    </div>
  </div>
</nav>
      </div>
    )
  
}

 export default Navbar