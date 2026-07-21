import AppName from "./Component/Appname"
import AddTodo from "./Component/AddTodo"
function App() {
  return <center class='todo-container'>
  <AppName />
 <AddTodo/>
 
   <div class="row">
    <div class="col-4">Buy milk here</div>
     <div class="col-4">4/10/2026</div>
 <div class="col-2"><button type="button" class="btn btn-danger">Danger</button></div>
  </div>
 <div class="row">
    <div class="col-4">Buy milk here</div>
     <div class="col-4">4/10/2026</div>
 <div class="col-2"><button type="button" class="btn btn-danger">Danger</button></div>
  </div>
  </center>
}
export default App