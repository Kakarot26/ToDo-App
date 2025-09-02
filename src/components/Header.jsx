import React from 'react'
import './css/header.css'

const Header = () => {
  return (
    <header className="header">
        <section className="header--heading">
            <h1 className="header--h1">Todo App</h1>
        </section>
        <section className="header--section-nav">
            <nav className='header--navbar'>
                <ul className='header--list'>
                    <li className='listItem'><a href="">Today</a></li>
                    <li className='listItem'><a href="">Pending</a></li>
                    <li className='listItem'><a href="">Overdue</a></li>
                </ul>
            </nav>
        </section>
    </header>
  )
}

export default Header
