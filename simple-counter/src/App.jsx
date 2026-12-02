import { useState } from "react"

const App = () => {
  let [count, setCount] = useState(0)
  return (
    <div className="bg-black h-screen text-white flex flex-col justify-center items-center gap-40 text-2xl">
      <div>Count is {count}</div>
      <div className="flex gap-20">
        <button className="bg-green-800 py-4 px-2 rounded-2xl text-2xl"
        onClick={()=>{
          setCount(count => count + 1)
        }}>Count Up</button>
        <button className="bg-red-800 py-4 px-2 rounded-2xl"
         onClick={() => {
          count? setCount(count => count - 1) : alert('Count is 0')
         }}>Count Down</button>
      </div>
    </div>
  )
}

export default App