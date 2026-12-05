import { useState } from "react"

const App = () => {
  const [color, setColor] = useState('Red')
  const colorClasses = {
    Red: "bg-red-500",
    Blue: "bg-blue-500",
    Green: "bg-green-500"
  }
  return (
    <div className="bg-black min-h-screen flex flex-col justify-center items-center">
      <div className="bg-gray-900  flex flex-col items-center py-12 px-24 rounded-4xl gap-12">
        <div>
          <select className="bg-white rounded-2xl px-2 py-1 w-54 outline-none"
            value={color}
            onChange={(e) => {
              setColor(e.target.value)
            }}>
            <option value="Red">Red</option>
            <option value="Blue">Blue</option>
            <option value="Green">Green</option>
          </select>
        </div>
        <div className={`${colorClasses[color]} py-12 px-12 rounded-3xl text-white flex flex-col`}>Selected Color: <span className="text-center">{color}</span></div>
      </div>
    </div>
  )
}

export default App