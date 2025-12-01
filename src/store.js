import { createStore } from "redux";

const initialState = {
  tasks: JSON.parse(localStorage.getItem("tasks")) || [], // load from localStorage
};

function taskReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TASK":
      const added = { ...state, tasks: [...state.tasks, action.payload] };
      localStorage.setItem("tasks", JSON.stringify(added.tasks));
      return added;

    case "DELETE_TASK":
      const removed = {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
      localStorage.setItem("tasks", JSON.stringify(removed.tasks));
      return removed;

    default:
      return state;
  }
}

const store = createStore(taskReducer);
export default store;
