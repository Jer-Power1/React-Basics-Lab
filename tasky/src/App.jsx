import './App.css';
import Task from './components/Task';
import React, { useState } from 'react';
import AddTaskForm from './components/Form';
import { v4 as uuidv4 } from 'uuid';



function App() {
  const [taskState, setTaskState] = useState({
    tasks: [
      { id: 1, title: 'Dishes',  description: 'Empty dishwasher',              deadline: 'Today',    done: false, priority: 'low' },
      { id: 2, title: 'Laundry', description: 'Fold clothes and put away',     deadline: 'Tomorrow', done: false, priority: 'medium' },
      { id: 3, title: 'Tidy up',                                              deadline: 'Today',    done: false, priority: 'high' },
    ],
  });

  // state (after taskState)
const [formState, setFormState] = useState({
  title: "",
  description: "",
  deadline: "",
  priority: "low",
});

// handler (add a new case)
const formChangeHandler = (event) => {
  let form = { ...formState };
  switch (event.target.name) {
    case "title":
      form.title = event.target.value;
      break;
    case "description":
      form.description = event.target.value;
      break;
    case "deadline":
      form.deadline = event.target.value;
      break;
    case "priority":
      form.priority = event.target.value;
      break;
    default:
      form = formState;
  }
  setFormState(form);
};

// submit (priority already inside formState, just push it)
const formSubmitHandler = (event) => {
  event.preventDefault();
  const tasks = [...taskState.tasks];
  const form = { ...formState };
  form.id = uuidv4();
  if (form.done === undefined) form.done = false;
  tasks.push(form);
  setTaskState({ tasks });

  // reset form (keep default priority)
  setFormState({ title: "", description: "", deadline: "", priority: "low" });
};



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

  <AddTaskForm submit={formSubmitHandler} change={formChangeHandler} />
</div>
  );
  
}

export default App;
