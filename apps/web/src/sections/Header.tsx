import React from 'react'
import { NavLink } from 'react-router-dom';


const Header:React.FC=()=>{
    return (
        <>
        <header>

            <h1>Velora Finance Manager</h1>
            <nav>
                <ul>
                    <li>
                        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                            Dashboard
                        </NavLink>
                    </li>
                </ul>

            </nav>


        </header>
        </>
    )
}   


export default Header;