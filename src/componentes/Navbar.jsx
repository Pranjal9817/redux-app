import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const count = useSelector((state) => state.counter.value);
  const allTodos = useSelector((state) => state.todos.value);

  let CompletedTodos=allTodos.filter(t=>t.status)

  return (
    <nav className="flex items-center justify-between px-7 bg-slate-900 text-white ">
      <ul className="flex items-center gap-8 text-2xl py-4">
        <li>
          <Link to="/">CounterApp</Link>
        </li>
        <li>
          <Link to="/counter-app">TodoApp</Link>
        </li>
      </ul>
      <ul className="flex items-center gap-8 text-2xl py-4 ">
        <li>Count:{count}</li>
        <li>All Todos:{allTodos.length}</li>
        <li>Completed:{CompletedTodos.length}</li>
      </ul>
    </nav>
  );
};

export default Navbar;
