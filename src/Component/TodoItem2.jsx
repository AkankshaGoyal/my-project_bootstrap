// TodoItem2.jsx
// 1. Destructuring 'todoName' and 'todoDate' directly from props
function TodoItem2({ todoName, todoDate }) {
  return (
    <div className="container text-container">
      <div className="row kg-row">
        {/* 2. Rendering the prop values dynamically inside JSX */}
        <div className="col-4">{todoName}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger kg-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem2;