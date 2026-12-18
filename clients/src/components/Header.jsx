import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import { FaPlusSquare } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { useState } from 'react';

function Header() {
  const [open, setOpen] = useState(false);
  
  return (
    <header>
        <div className='logo'>
          <FaPlusSquare  size={40}/>
         <Link to={"/"} className='logo-brand'>CareBook</Link>
         <button className="menu-toggle" type='button' onClick={() => setOpen(!open)}>
            <span className={`menu-icon ${open ? 'open' : ''}`}>
              { open ? <IoClose /> : <IoMdMenu />}
            </span>
         </button>
        </div>
       <nav className={`nav-links ${open ? 'open' : ''}`}>
         <Navbar />
       </nav>
    </header>
  )
}

export default Header