//import logo from './logo.svg';
//import Header from './components/Header';
//import Main from './components/Main';
//import Sidebar from './components/Sidebar';
//import Footer from './components/Footer';
//import './App.css';
// import userPic from './user.png';
import Btn from "./Btn";
//import ModeToggler from './ModeToggler';
//import Child from './Child';
import React, {
  useMemo,
  useEffect,
  useRef,
  useState,
  createContext,
} from "react";

//function Logo(props) {
//    const userPicVal = <img src={userPic} alt='User profile' />
//    return userPicVal;
//}
export const LoginContext = createContext();

function App() {
  const user = [
    { userId: 1, name: "Ashok" },
    { userId: 2, name: "Kalyani" },
  ];
  return (
    <LoginContext.Provider value={user}>
      <>
        <Btn />
      </>
    </LoginContext.Provider>
  );
}

// Example - 11
// function App() {
//   const LoginContext = createContext();
//   const [counter, setCounter] = useState(0);
//   const [otherCounter, setOtherCounter] = useState(0);
//   const [name, setName] = useState("");

//   useEffect(() => {
//     document.title = `${otherCounter} - title`;
//     console.log(counter);
//     console.log(otherCounter);
//   }, [name]);
//   // console.log(details);

//   return (
//     <>
//       <input
//         type="text"
//         id="idName"
//         value={name}
//         onChange={(e) => {
//           setName(e.target.value);
//         }}
//       ></input>
//       <div />
//       <label id="idCount">{counter}</label>
//       <div />
//       <button
//         id="idButtonCnt"
//         onClick={(e) => {
//           setCounter(counter + 1);
//         }}
//       >
//         Counter
//       </button>
//       <div />
//       <label id="idCount">{otherCounter}</label>
//       <div />
//       <button
//         id="idButtonOtherCnt"
//         onClick={(e) => {
//           setOtherCounter(otherCounter + 5);
//         }}
//       >
//         Other Counter
//       </button>
//     </>
//   );

// Example - 10
// // const [counter, setCounter] = useState(0);
// // const [name, setName] = useState("");

// const [details, setDetails] = useState({ counter: 0, name: "" });

// // const counterVal = useMemo(() => {
// //   return { counter };
// // }, [counter]);

// // const increaseValue = useEffect(() => {
// //   setCounter(counter + 1);
// // }, [counterVal]);

// // const increaseValue = () => {
// //   setCounter(counter + 1);
// // };

// const increaseCounter = () => {
//   setDetails((prev) => ({
//     ...prev,
//     counter: prev.counter + 1,
//   }));
// };
// console.log(details);

// return (
//   <>
//     <label id="idCounter">
//       {details.counter} times {details.name} triggered!
//     </label>
//     <div />
//     <input
//       type="text"
//       id="idName"
//       val={details.name}
//       onChange={(e) =>
//         setDetails({ counter: details.counter, name: e.target.value })
//       }
//     ></input>
//     <div />
//     <button id="idIncrement" onClick={increaseCounter}>
//       Increment
//     </button>
//   </>
// );
// Example - 9
// const [age, setAge] = useState(0);
// const [name, setName] = useState("");
// const [darkMode, setDarkMode] = useState(false);
// const person = useMemo(() => {
//   return { age, name };
// }, [age, name]);
// useEffect(() => {
//   console.log(person);
// }, [person]);
// return (
//   <div style={{ background: darkMode ? "#333" : "#FFF" }}>
//     Age:{" "}
//     <input
//       id="idAge"
//       type="number"
//       value={age}
//       onChange={(e) => {
//         setAge(e.target.value);
//       }}
//     ></input>
//     <br />
//     Name:{" "}
//     <input
//       id="idName"
//       type="text"
//       value={name}
//       onChange={(e) => {
//         setName(e.target.value);
//       }}
//     ></input>
//     <br />
//     Dark Mode:{" "}
//     <input
//       id="idAge"
//       type="checkbox"
//       onChange={(e) => {
//         setDarkMode(e.target.checked);
//       }}
//     ></input>
//   </div>
// );
//Example - 8
//  const [first, setFirst] = useState("");
//  const [last, setLast] = useState("");
//  // const [fullName, setFullName] = useState("");
//  const fullName = `${first} ${last}`;
/*
//   useEffect(() => {
//     setFullName(first + " " + last);
//     console.log({ first: first, last: last });
//   }, [first, last]);
*/
// <>
//      First Name:{" "}
//      <input
//        id="idFirst"
//        onChange={(e) => {
//          setFirst(e.target.value);
//        }}
//      ></input>
//      <br />
//      Lasat Name:{" "}
//      <input
//        id="idLast"
//        onChange={(e) => {
//          setLast(e.target.value);
//        }}
//      ></input>
//      <br />
//      {fullName}
//    </>
// Example - 7
// <>
//   <button
//     id="idDecrement"
//     onClick={() => {
//       adjustCount(-1);
//     }}
//   >
//     -
//   </button>
//   <label id="idCounter">{count}</label>
//   <button
//     id="idIncrement"
//     onClick={() => {
//       adjustCount(+1);
//     }}
//   >
//     +
//   </button>
// </>
// const [count, setCount] = useState(0);
// useEffect(() => {
//   console.log(count);
// }, [count]);
// const adjustCount = (newUpdateNumber) => {
//   // setCount(count + newUpdateNumber);
//   setCount((newValue) => {
//     return newValue + newUpdateNumber;
//   });
//   setCount((newValue) => {
//     return newValue + newUpdateNumber;
//   });
// };
//Example - 6
////   const [email, setEmail] = useState("");
//  //   const [password, setPassword] = useState("");
//  const emailRef = useRef();
//  const passwordRef = useRef();
//
//  const handleSubmit = (e) => {
//    e.preventDefault();
//    console.log(e);
//    // console.log({ "email value": email, "password value": password });
//<form onSubmit={handleSubmit}>
//  <label htmlFor="idEmail">Email: </label>
//  <input type="email" id="idEmail" ref={emailRef}></input>
//  <label htmlFor="idPassword">Password</label>
//  <input type="password" id="idPassword" ref={passwordRef}></input>
//  <button type="submit" id="idSubmit">
//    Submit
//  </button>
//</form>
//
//Example-5
//const [word, setWord] = useState("Eat");
//// setWord("Drink");
//const clickHandler = () => {
//    setWord("Drink");
//}
//        <Header message={word + " at little lemon restaurant"} />
//        <button onClick={clickHandler}>Set word</button>
//Example-4
//    const date = new Date();
//    return (
//        <Child currentTime={date.toLocaleTimeString()} />
//Example-3
//            <ModeToggler />
//Example-2
//            <Btn />
//Example-1
//        <div className="App">
//            <Header name="Anna" color="purple"/>
//            <Logo />
//            <Main userName="Mack" num={5} />
//            <Sidebar />
//        </div>

export default App;
