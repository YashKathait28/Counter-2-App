import React, { useState } from 'react';
import './App.css';

function App(){

  const [count, setCount] = useState(0);

  const Inc = (value) => {
    setCount(count+value);
  }

  // const Dec = (value) =>{
  //   if(count <=  0 ){
  //     value.preventDefault();   
  //   }
  //   else{
  //     setCount(count-value);
  // }
  // }
  const Dec = (value) =>{
    setCount(count - value);
  }
  


  return (
    <div className="App">

      <h1>Counter App</h1>

      <h2>{count}</h2>


      <div>
        {/* <button onClick={() =>{setCount(count+1)}}>Increase</button> &nbsp;
        <button onClick={() =>{setCount(count-1)}}>Decrease</button> */}
        {/* <button onClick={() =>{Inc(1)}}>Increase</button> &nbsp;&nbsp;
        <button onClick={() =>{Dec(1)}}>Decrease</button> */}
        {count > 0 &&  <button onClick={() =>{setCount(0)}}>Reset</button>} &nbsp;&nbsp;
        <button onClick={() =>{Inc(1)}}>Increase</button> &nbsp;&nbsp;
        <button onClick={() =>{Dec(1)}} disabled={count > 0? false: true}>Decrease</button>
      </div>
    </div>
  )
}

export default App;