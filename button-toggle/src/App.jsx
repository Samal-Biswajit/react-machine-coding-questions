import { useState } from 'react'

const App = () => {
  const [isOn, setIsOn] = useState(false)
  const [dark, setDark] = useState(true)
  return (
    <div className={`flex justify-center items-center h-screen gap-2
    ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <button
      onClick={()=>setDark(!dark)}
        className={`px-4 py-2 rounded ${dark ? 'bg-blue-900' : 'bg-blue-500'}`}>
        {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>
      <button
        onClick={() => setIsOn(!isOn)}
        className={`px-4 py-2 rounded ${isOn ? 'bg-green-500' : 'bg-red-500'}`}>
        {isOn ? 'ON' : 'OFF'}
      </button>
    </div>
  )
}

export default App