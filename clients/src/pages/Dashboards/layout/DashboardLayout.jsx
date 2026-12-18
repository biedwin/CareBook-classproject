import React, { useEffect } from 'react'
import {Link, NavLink, Outlet, useLocation} from "react-router-dom"
import logo from "../../../assets/logo/logo.svg"
import { useState } from 'react'
import { IoClose } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { CiHome } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { BsFileEarmarkTextFill } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";
import { GiMoneyStack } from "react-icons/gi";
import { FaStethoscope } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { FaUndo } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa6";
import logoOnDark from "../../../assets/logo/logo-on-dark.svg"
import { MdLogout } from "react-icons/md";
import { useAuth } from '../../../context/AuthContext';
import Avatar from '../../../components/Avatar';
import { useFetch } from '../../../hooks/useFetch';



const ASIDEMENUS = {
    patient: {
        heading: "My health",
        items: [
            {to: "/patient", label: "Overview", icon: CiHome},
            {to: "/doctors", label: "Find the doctor", icon: FaSearch},
            {to: "/patient/appointments", label: "My appointments", icon: CiCalendar},
            {to: "/patient/notes", label: "Visit notes", icon: BsFileEarmarkTextFill},
            {to: "/patient/payments", label: "Payment", icon: MdOutlinePayment},
        ]
    },
    doctor: {
        heading: "Doctor workspace",
        items: [
             {to: "/doctor", label: "Overview", icon: CiHome},
            {to: "/doctor/schedule", label: "Schedule", icon: CiCalendar},
            {to: "/doctor/profile", label: "Profile & availability", icon: FaRegClock},
              {to: "/doctor/notes", label: "Visit notes", icon: BsFileEarmarkTextFill},
            {to: "/doctor/earnings", label: "Earnings", icon: GiMoneyStack },
        ]
    },
    admin: {
        heading: "Admin",
        items: [
            {to: "/admin", label: "Overview", icon:  CiHome },
            {to: "/admin/doctors", label: "Doctor approval", icon: FaStethoscope, notificationBadge: "pendingDoctors" },
            {to: "/admin/users", label: "Users", icon: FiUsers},
            {to: "/admin/appointments", label: "Appointments", icon: CiCalendar},
            {to: "/admin/payments", label: "Payment & refunds", icon: FaUndo, notificationBadge: "refundsNeeded"},
            {to: "/admin/revenue", label: "Revenue", icon: FaChartLine},
        ]
    }
}

const ROLE_LABEL = {
    patient: "Patient",
    doctor: "Doctor",
    admin: "Administrator"
}
function DashboardLayout({role}) {
    const {user, logout} = useAuth();
    const [open, setOpen] = useState(false);
    const menu = ASIDEMENUS[role]
    const {pathname} = useLocation();

    //Admins see the counts
    const stats = useFetch(role === "admin" ? "/admin/stats" : null);
    const refetchedStats = stats.refetch;

    //On each page change: Close the menu and refresh the counts.
    useEffect(() => {
        setOpen(false);
        if(role === "admin"){
            return refetchedStats();
        }
    }, [pathname, role, refetchedStats]);

  return (
    <div className='dash'>
        <header className="dash-topbar">
        <Link to={"/"} className="dash-logo">
           <img src={logo} alt="CareBook logo" />
        </Link>
          <button className="dash-menu-btn">
             {open ? <IoClose /> : <IoMdMenu />}
          </button>
        </header>
        <aside id='dash-sidebar' className={`dash-side ${open ? 'open' : ''}`}>
           <Link to={"/"} className='dash-logo'>
             <img src={logoOnDark} alt="CareBook logo" />
           </Link>
            <p className="dash-side-heading">{menu.heading}</p>
            <nav className="dash-nav">
                {menu.items.map((item) => {
                    const MenuIcon = item.icon;
                    return (
                     <NavLink to={item.to} key={item.to}>
                       {MenuIcon && <MenuIcon size={18} />}
                       <span>{item.label}</span>
                     </NavLink>
                    )
                })
            }
            </nav>
            <div className="dash-me">
               {role === 'doctor' ? (<Avatar name={user.name} color={"blue"}/>):(<Avatar name={user.name} color={"orange"}/>)}
                <div className="dash-me-text">
                    <strong>{role === 'doctor' ? `Dr ${user.name}` : user.name}</strong>
                    <span>{ROLE_LABEL[role]}</span>
                </div>
                <button className="dash-logout" onClick={logout} title='logout'>
                <MdLogout />
                <span className="sr-only">Log out</span>
            </button>
            </div>
            
        </aside>
        {open && <button type='button' className='dash-scrim' onClick={() => setOpen(false)} />}
        <main className="dash-main">
            <Outlet context={{refreshMenu: refetchedStats}}/>
        </main>
    </div>
  )
}

export default DashboardLayout