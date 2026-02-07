import { useEffect, useState } from 'react'
import './App.css'

function App() {
  //const [tasks, setTasks] = useState([])
  //USE OF LOCAL STORAGE AS WE WANT TO DO NOT LET THE DATA TO BE LOST AFTER REFRESH ...AND WE ARE NOT USING PREVENT DEFAULT AS IT CAN ONLY USED WITH FORMS
  const [tasks, setTasks] = useState(() => {
    const SavedTasks = localStorage.getItem('tasks');
    return SavedTasks ? JSON.parse(SavedTasks) : [];
  })

  //as local storage is executed only once at a start of page we have to use useeffect so page can be reloaded again and again
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks])
  const [text, settext] = useState('');

  const handleTextChange = (event) => {
    // console.log(event.target.value)
    settext(event.target.value);
  };
  const addTask = () => {
    if (text.trim() === '') {
      return
    }
    setTasks([...tasks, { text, isCompleted: false }]);
    settext('');
  }

  const [deleted, setDelete] = useState(() => {
    const DeletedTasks = localStorage.getItem('deleted');
    return DeletedTasks ? JSON.parse(DeletedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('deleted', JSON.stringify(deleted))
  }, [deleted])

  const deleteTask = (indexOfDeletion) => {
    const updatedTasks = tasks.filter((item, index) => index !== indexOfDeletion)
    const tasksDeleted = tasks[indexOfDeletion];
    setTasks(updatedTasks)
    setDelete([...deleted, tasksDeleted])
  }

  const restoreTask = (indexRestore) => {
    const taskToBeRestored = deleted[indexRestore];
    const latestDeleted = deleted.filter((item, index) => index !== indexRestore)
    setDelete(latestDeleted)
    setTasks([...tasks, taskToBeRestored])

  }

  const toggleTask = (index) => {
    const updatedTask = tasks.map((task, i) => i === index ? { ...task, isCompleted: !task.isCompleted } : task)
    setTasks(updatedTask)
  }


  return (
    <>
      <div className='container'>
        <div>
          <h2>TODO LIST</h2>
        </div>
        <div style={{ padding: "10px", backgroundColor: "grey", width: "305px", textAlign: "center", borderRadius: "10px" }}>
          <input
            className='addTask'
            type="text"
            onChange={handleTextChange}
            value={text}
            placeholder='Enter task' />
          <button onClick={addTask}  >Add</button>
        </div>
        <ul >
          {tasks.map((task, index) => (
            <li className='added-Task' key={index}>
              <div className={`divOfTask ${task.isCompleted ? 'done' : ''}`}>
                {task.text}
              </div>
              <button onClick={() => deleteTask(index)}>
                Delete
              </button>
              <button onClick={() => toggleTask(index)}>
                {task.isCompleted ? 'Undo' : 'Done'}
              </button>

            </li>
          ))}
        </ul>
        <div>
          <h2>DELETED TASKS</h2>

          <ul style={{ padding: "10px" }}>
            {deleted.map((task, index) => (
              <li key={index} className='toBeRestored'>
                <div className="divOfTask">{task.text}</div>
                <button onClick={() => restoreTask(index)}>Restore</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </>
  )
}

export default App;