import { useState } from "react";

const App = () => {
  const [task, setTask] = useState("");
  let [allTasks, setallTasks] = useState([]);

  function formHandler(e) {

    e.preventDefault();

    if (!task.trim()) return;
    
    setallTasks([
      ...allTasks,
      {
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  }

  function deleteTask(idx) {
    setallTasks(allTasks.filter((work, index) => index !== idx));
  }
  function doneTask(idx) {
    setallTasks(
      allTasks.map((work, index) => {
        if (index === idx) {
          return {
            ...work,
            completed: !work.completed,
          };
        }
        return work;
      }),
    );
  }

  return (
    <div className="bg-black text-white min-h-screen p-8">
      <div>
        <form onSubmit={formHandler}>
          <input
            type="text"
            placeholder="Enter your Task"
            required
            value={task}
            onChange={(e) => setTask(e.target.value)}
          ></input>
          <button type="submit">Submit</button>
        </form>
      </div>
      <div>
        {allTasks.map((work, idx) => {
          return (
            <div key={idx}>
              <span className={work.completed ? "line-through" : ""}>
                {work.text}
              </span>
              <button onClick={() => doneTask(idx)}>
                {work.completed ? "Undo" : "Done"}
              </button>
              <button onClick={() => deleteTask(idx)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
