import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showfinished, setshowfinished] = useState(true);

  useEffect(() => {
    let todostring = localStorage.getItem("todos");
    if (todostring) {
      let savedTodos = JSON.parse(todostring);
      setTodos(savedTodos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleadd = () => {
    if (todo.trim() === "") return;
    setTodos([...todos, { id: uuidv4(), todo, isComplete: false }]);
    setTodo("");
  };

  const handleedit = (e, id) => {
    let t = todos.find(i => i.id === id);
    if (t) setTodo(t.todo);

    let newtodos = todos.filter(item => item.id !== id);
    setTodos(newtodos);
  };

  const handledelete = (e, id) => {
    let newtodos = todos.filter(item => item.id !== id);
    setTodos(newtodos);
  };

  const toggle = () => {
    setshowfinished(!showfinished);
  };

  const handlechnge = (e) => {
    setTodo(e.target.value);
  };

  const handlecheck = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id);
    let newtodos = [...todos];
    newtodos[index].isComplete = !newtodos[index].isComplete;
    setTodos(newtodos);
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-300 min-h-[80vh]">
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add a Task</h2>
          <input
            type="text"
            value={todo}
            onChange={handlechnge}
            className="w-1/2"
          />
          <button
            onClick={handleadd}
            disabled={todo.length <= 3}
            className="bg-violet-800 hover:bg-violet-950 disabled:bg-slate-950 text-white p-2 py-1 mx-7 rounded-md font-bold"
          >
            Add
          </button>
        </div>

        <input onChange={toggle} type="checkbox" checked={showfinished} /> Show finished

        <h2 className="text-lg font-bold">MY TODOS</h2>
        <div className="todos">
          {todos.length === 0 && <div>There are no todos to display</div>}

          {todos
            .filter((item) => showfinished || !item.isComplete)
            .map((item) => (
              <div key={item.id} className="todo flex w-1/4 my-6 justify-between">
                <div className="flex items-center gap-2">
                  <input
                    name={item.id}
                    onChange={handlecheck}
                    type="checkbox"
                    checked={item.isComplete}
                  />
                  <span className={item.isComplete ? "line-through" : ""}>
                    {item.todo}
                  </span>
                </div>

                <div className="buttons flex gap-1">
                  <button
                    onClick={(e) => handleedit(e, item.id)}
                    className="bg-violet-800 hover:bg-violet-950 text-white p-2 py-1 mx-2 rounded-md font-bold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => handledelete(e, item.id)}
                    className="bg-violet-800 hover:bg-violet-950 text-white p-2 py-1 mx-2 rounded-md font-bold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

export default App;
