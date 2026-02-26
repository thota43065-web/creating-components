import { useContext, useEffect, useState } from "react";
import { LoginContext } from "./App";

function Btn() {
  const login = useContext(LoginContext);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(time + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  });

  const clickHandler = () => {
    console.log("Button clicked");
    console.log(login);
  };
  const handleMouseOver = () => {
    console.log("On Mouse over");
  };
  return (
    <>
      {/* <label>{login[0].}</label> */}
      <label>{time} in seconds</label>
      <button onClick={clickHandler} onMouseOver={handleMouseOver}>
        Click Me
      </button>
    </>
  );
}

export default Btn;
