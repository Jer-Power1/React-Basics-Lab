import React from 'react';

const Task = ({ title, deadline, description, priority, done, markDone, deleteTask }) => {
  return (
    <div className="card" style={{ backgroundColor: done ? 'lightgrey' : '#5bb4c4' }}>
      <p className="title">{title}</p>
      <p>Due: {deadline}</p>
      {description && <p className="desc">{description}</p>}
      {priority && (
        <p className={`priority ${priority.toLowerCase()}`}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </p>
      )}

      <button onClick={markDone} className="doneButton">Done</button>
      <button onClick={deleteTask} className="deleteButton">Delete</button> {/* NEW */}
    </div>
  );
};


export default Task;
