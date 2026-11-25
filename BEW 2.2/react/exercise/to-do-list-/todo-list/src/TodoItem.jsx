export default function TodoItem({ label, isCompleted }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <button
          className={`btn btn-sm btn-${isCompleted ? "success" : "light"}`}
        >
          <i className={`bi bi${isCompleted ? "-check" : ""}-square`}></i>
        </button>
        <span
          className={`ms-2 ${isCompleted ? "text-decoration-line-through" : ""}`}
        >
          {label}
        </span>
      </div>
      <div>
        <button className="btn btn-sm btn-danger">
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </li>
  );
}

//  use {} when want use ``
//js: isCompleted ? "success" : "light" (ternary operator)
// {`bi bi${isCompleted ? "-check" : ""}-square`} ---- when is false  -> skip check to empty + square
