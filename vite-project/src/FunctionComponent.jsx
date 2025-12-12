import React, { useState } from "react";

function FunctionComponent() {
  const [message, setMessage] = useState("Welcome to my Functional Component!");

  const handleClick = () => {
    setMessage("You clicked the button! ");
  };

  return (
    <> 
    <div>
    <div>Price : 40</div>
    {/* <div>Brand : Roadster</div> */}
    </div>
    </>
  );
}

export default FunctionComponent;