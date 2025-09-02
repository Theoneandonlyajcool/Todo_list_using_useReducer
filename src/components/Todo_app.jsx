import React, { useEffect, useReducer, useState } from "react";
import "./Todo_app.css";
import Task_card from "./Task_card";
import { FaListCheck } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";

const Todo_app = () => {
  const initial_value = [];

  const [inputValue, SetinputValue] = useState("");
  const [Delete_ele, SetDelete_ele] = useState(0);
  const [state, dispatch] = useReducer(reducer, initial_value);

  function reducer(state, action) {
    switch (action.type) {
      case "ADD_TO_TASK":
        const spread = [...state, { text: inputValue }];
        // console.log(spread);
        return spread;

      case "DELETE_TASK":
        return state.filter((iiii, idx) => idx !== Delete_ele);
      default:
        return state;
    }
  }

  const mapped = state.map((ele, idx) => {
    return (
      <div className="Task_card_cont" key={idx}>
        {/* Text */}
        <p>{ele.text}</p>

        {/* icon */}
        <div className="trash_can_cont" style={{}}>
          <RiDeleteBin6Line
            onClick={() => {
              SetDelete_ele(idx);
              console.log(`This is the element to be deleted ${Delete_ele}`);
              dispatch({ type: "DELETE_TASK" });
            }}
            className="trash_can"
          />
        </div>
      </div>
    );
  });

  return (
    <div className="Todo_cont">
      <div className="Todo_child">
        {/* text input .... */}
        <div className="Todo_content">
          {/*  Heading*/}
          <div className="Heading">
            <h1>To-Do-List</h1>
            <FaListCheck className="list" />
          </div>

          {/* input */}
          <form action="submit" onSubmit={(e) => e.preventDefault()}>
            <div className="inp_btn_holder">
              <input
                type="text"
                className="input"
                value={inputValue}
                onChange={(e) => SetinputValue(e.target.value)}
              />
              <button
                className="Add_btn"
                onClick={() => dispatch({ type: "ADD_TO_TASK" })}
              >
                Add
              </button>
            </div>
          </form>
        </div>

        {/* Tasks */}
        <div className="Task_container">
          {/* Task Card */}
          {mapped}
        </div>
      </div>
    </div>
  );
};

export default Todo_app;
