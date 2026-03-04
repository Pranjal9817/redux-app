import React from "react";
import Todo from "./TodoApp";
import { useSelector } from "react-redux";

const DisplayTodos = () => {
  const allTodos = useSelector((state) => state.todos.value);

  return (
    <div>
      {allTodos.length > 0 ? (
        allTodos.map((t) => <Todo key={t.id} todo={t} />)
      ) : (
        <div className="text-center  text-2xl">No Todos to Display</div>
      )}
    </div>
  );
};

export default DisplayTodos;
