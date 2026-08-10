import styles from "./TodoItems.module.css";
import TodoItem2 from "./TodoItem2"; // 👈 Imported as TodoItem2

const TodoItems = ({ todoItems }) => {
  return (
    <div className={styles.itemContainer}>
      {todoItems.map((item) => (
        <TodoItem2                   // 👈 Change TodoItemSingle to TodoItem2 here!
          key={item.name} 
          todoDate={item.dueDate} 
          todoName={item.name} 
        />
      ))}
    </div>
  );
};

export default TodoItems;