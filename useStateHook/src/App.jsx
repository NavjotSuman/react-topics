import "./App.css";
import { useState } from "react";
function App() {
  let counter = 0;
  // Hooks ->
  // let [counter, setCounter] = useState(10)

  function incr() {
    counter = counter + 1;
    // console.log(counter);
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)
  }

  function decr() {
    counter = counter - 1;
    // console.log(counter);
    // setCounter(counter - 1)
    // setCounter(counter - 1)
  }

  console.log(counter);

  return (
    <>
      <h1>{counter}</h1>
      <button onClick={incr} >Increment</button>
      <button onClick={decr}>Decrement</button>
    </>
  );
}

export default App;

// class name{}
