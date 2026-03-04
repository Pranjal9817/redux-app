import { createSlice, nanoid } from "@reduxjs/toolkit";

// initialState,
// name,
// reducers

const initialState = {
  value: [
    {
      id: 1,
      text: "Go to market",
      status: false,
    },
    {
      id: 2,
      text: "Go to Temple",
      status: false,
    },
  ],
};

const todoSlice = createSlice({
  initialState,
  name: "Go to market",
  reducers: {
    addNewTodo: (state, action) => {
      action.payload;

      const newTodo = {
        id: nanoid(), //unique id generates
        text: action.payload, //action dispatch kelyavr ji value(function madhe pass keleli) aste ti payload la yete extra value
        status: false,
      };

      state.value.push(newTodo);
    },
    deleteTodo: (state, action) => {
      const id = action.payload;

      state.value = state.value.filter((t) => t.id != id);
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.value.find((t) => t.id == id);

      if (todo) {
        todo.text = text;
      }
    },

    updateTodoStatus:(state,action)=>{
        const id=action.payload
          const todo=state.value.find(t=>t.id ==id)
          if(todo) todo.text=text;

    }

    
  },
});

export const { addNewTodo, deleteTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;
