import React from 'react'

const Nav = () => {
  return (
    <nav>
      <div className="navLeft">
        Horizon Courts
      </div>
      <div className="navCenter">
        <a href="">About Us</a>
        <a href="">Services</a>
        <a href="">Coaches</a>
        <a href="">Events</a>
        <a href="">Contacts</a>
      </div>
      <div className="navRight">
        
        Book now <i class="ri-arrow-right-up-long-line"></i>
      </div>
    </nav>
  )
}

export default Nav
