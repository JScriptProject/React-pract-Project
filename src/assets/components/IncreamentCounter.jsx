import React,{useState} from 'react'

function IncreamentCounter() {
    const [counter, setCounter] = useState(0);
    const onIncreament =()=>{
     setCounter((prev)=> prev+1);
    }
    const onDecreament = () =>{
     setCounter((prev)=> prev-1);
    }
  return (
    <div>
        <h1>Click on the below mentioned button to work on counter</h1>
        <button onClick={onIncreament}>Increament {counter}</button>
        <button onClick={onDecreament}>Decreament {counter}</button>
    </div>
  )
}

export default IncreamentCounter