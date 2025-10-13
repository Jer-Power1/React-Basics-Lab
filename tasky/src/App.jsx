import './App.css';
import Task from './components/Task';
import React, { useState } from 'react';
import AddTaskForm from './components/Form';


function App() {
  const [taskState, setTaskState] = useState({
    tasks: [
      { id: 1, title: 'Dishes',  description: 'Empty dishwasher',              deadline: 'Today',    done: false, priority: 'low' },
      { id: 2, title: 'Laundry', description: 'Fold clothes and put away',     deadline: 'Tomorrow', done: false, priority: 'medium' },
      { id: 3, title: 'Tidy up',                                              deadline: 'Today',    done: false, priority: 'high' },
    ],
  });

  const doneHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    tasks[taskIndex].done = !tasks[taskIndex].done;
    setTaskState({ tasks });
  };

    const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    tasks.splice(taskIndex, 1);
    setTaskState({tasks});
  } 


  return (
    <div className="container">
  <h1>Tasky</h1>

  {taskState.tasks.map((task, index) => (
    <Task
      key={task.id}
      title={task.title}
      description={task.description}
      deadline={task.deadline}
      priority={task.priority}
      done={task.done}
      markDone={() => doneHandler(index)}
      deleteTask={() => deleteHandler(index)}
    />
  ))}

  <AddTaskForm />
</div>
  );
}

export default App;
