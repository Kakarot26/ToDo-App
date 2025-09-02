import React from 'react'
import './css/tasks.css'

const Tasks = () => {
  return (
    <main className='main'>
        <section className="header-tasks">
            <h1 className=".header--h1-Tasks">Tasks</h1>
            <a href="">+ Add Task</a>
        </section>
        <section className="cards">
            <div className="card">
                <div className="leftmost">
                        <input type="checkbox"/>
                        <p>Draft Project Proposal</p>
                </div>
                <div className="center">
                    <p>Tue Oct 17 2023</p>
                </div>
                <div className="rightmost">
                    <a href="" className='edit'>Edit</a>
                    <div className="small-circle"></div>
                </div>
            </div>
        </section>
        <section className="footer">
            <a href="">Completed</a>
        </section>
    </main>
  )
}

export default Tasks
