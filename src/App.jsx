import React from "react";
import User from "./pages/User";

const App = () =>{
  let user="santhosh"
  let age=20
  let address={
    city:"bengaluru",
    state:"karnataka"
  }
  function greet(){
    return "welcome"
  }
  return (
    <>
    <User abc={user} age={age} address={address} greet={greet}/>
    </>
  )
}
export default App