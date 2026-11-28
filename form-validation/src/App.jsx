const App = () => {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 w-96">
        <form className="flex flex-col gap-2 ">
          <input className = 'w-full border-2 border-black px-3 py-1 text-xlrounded ' type="text" placeholder="Enter Name here" />
          <input className = 'w-full border-2 border-black px-3 py-1 text-xlrounded ' type="text" placeholder="Enter Your Email" />
          <input className = 'w-full border-2 border-black px-3 py-1 text-xlrounded ' type="text" placeholder="Enter Password" />
          <input className = 'w-full border-2 border-black px-3 py-1 text-xlrounded ' type="text" placeholder="Confirm Password"/>
          <button className="text-xl px-4 py-2 rounded-xl bg-emerald-600 font-semibold mt-5 w-full text-white">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default App