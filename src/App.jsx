import React from "react";
import "./App.css";
import Todo_app from "./components/Todo_app";

const App = () => {
  return (
    <div className="App_cont">
      <div className="App_child">
        <Todo_app />
      </div>
    </div>
  );
};

export default App;
