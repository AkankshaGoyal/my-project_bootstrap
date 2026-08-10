import AppName from "./Component/Appname";
import AddTodo from "./Component/AddTodo";
import TodoItems from "./Component/TodoItem"; // 👈 Makes sure this imports TodoItem.jsx
import "./App.css";

function App() {
  const todoItem = [
    {
      name: "Buy Milk",
      dueDate: "4/10/23",
    },
    {
      name: "Go to College",
      dueDate: "4/10/23",
    },
  ];

  return (
    <div className="bg-danger-subtle min-vh-100 w-100">
      <center className="todo-container text-center">
        <AppName />
        <AddTodo />
        {/* 👈 Passing the array here */}
        <TodoItems todoItems={todoItem} />
      </center>
    </div>
  );
}

export default App;