import React from "react";
import "./css/tasks.css";

const Tasks = () => {
  return (
    <main className="main">
      <section className="header-tasks">
        <h1 className="header--h1-Tasks">Tasks</h1>
        <a href="">
          <span className="nowrap fixIcon">
            <img
              src="/public/icons/add.png"
              alt="AddIcon"
              className="addIcon"
            />
            Add Task
          </span>
        </a>
      </section>
      <section className="cards">
        <label className="card" htmlFor="task-1">
          <div className="leftmost">
            <input type="checkbox" id="task-1" />
            <p>Draft Project Proposal</p>
          </div>
          <div className="center">
            <span className="nowrap date">
              <img
                src="/public/icons/clock.png"
                alt="Clock"
                className="invert"
              />
              <p>Tue Oct 17 2023</p>
            </span>
          </div>
          <div className="rightmost">
            <a href="" className="edit">
              <img
                src="/icons/pencil.png"
                className="invert fixIcon pencil"
                alt="EditIcon"
              />
            </a>
            <a href="" className="small-circle deleteIcon"></a>
          </div>
        </label>
      </section>
      <section className="footer">
        <a href="">Completed</a>
      </section>
    </main>
  );
};

export default Tasks;
