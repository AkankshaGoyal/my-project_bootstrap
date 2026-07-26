import AppName from "./Component/Appname";
import AddTodo from "./Component/AddTodo";
import TodoItem from "./Component/TodoItem";
import TodoItem2 from "./Component/TodoItem2";
import "./App.css";

function App() {
  return (
    <center className="todo-container text-center">
      <AppName />
      <AddTodo />
      <div className='items-container'>
      <TodoItem />
     <TodoItem2 />
     </div>
    </center>
  );
}

export default App;