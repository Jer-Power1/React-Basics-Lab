
import React from 'react';

const Task = ({ title, deadline, description, priority }) => {
  return (
    <div className="card">
      <p className="title">{title}</p>
      <p>Due: {deadline}</p>
      {description && <p className="desc">{description}</p>}
      {priority && (
        <p className={`priority ${priority.toLowerCase()}`}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </p>
      )}
    </div>
  );
};

export default Task;
