import React from "react";
export const Die = (props) => {
  return (
    <button
      onClick={props.onClick}
      style={
        props.isHeld
          ? { backgroundColor: "#59E391" }
          : { backgroundColor: "white" }
      }
    >
      {props.value}
    </button>
  );
};
