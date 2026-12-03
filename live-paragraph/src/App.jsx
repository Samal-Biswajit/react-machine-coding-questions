import { useState } from "react"

const App = () => {

  const [text, setText] = useState('')
  return (
    <div className="bg-black min-h-screen flex flex-col items-center gap-8">
      <input className='border-gray-400 bg-white border-2 focus:outline-none w-full max-w-md py-3' type="text"
      value={text} 
      onChange={(e)=>{
        setText(e.target.value)
      }}/>
      <p className={`${text ? 'text-white' : 'text-white/40' } text-2xl font-bold font-mono`}>{text? text : 'Write Something'}</p>
    </div>
  )
}

export default App