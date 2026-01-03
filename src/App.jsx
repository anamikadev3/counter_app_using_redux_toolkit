import './App.css'
import { useAppDispatch, useAppSelector } from '../src/hooks'
import { decrement, increment } from '../src/slices/counter'
function App() {


  const count = useAppSelector(state => state.counter)
  const dispatch = useAppDispatch()
  return (
    <>

      <h1>Counter App using Redux Toolkit</h1>
      <div className="card">

        <div>
          <h1>Count is <span className='count'>{count}</span></h1>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
          <button onClick={() => dispatch(increment())}>Increment</button>
        </div>
      </div>

    </>
  )
}

export default App
