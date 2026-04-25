import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { decrement, increment, jump } from './redux/features/counterSlice'

const App = () => {
  const dispatch=useDispatch()
  const count=useSelector((state)=>state.counter.value)
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>dispatch(decrement())}>Decrement</button>
    <button onClick={()=>dispatch(increment())}>Increment</button>
    <button onClick={()=>dispatch(jump(10))}>Increase by 5</button>
    </>
  )
}

export default App
