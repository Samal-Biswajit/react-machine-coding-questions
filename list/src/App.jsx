const App = () => {
  const languages = ['Javascript','Python','SQL','Typescript','Java','C']
  return (
    <div className="bg-black min-h-screen text-3xl text-white flex justify-center items-center">
      <ul className="flex flex-col gap-1">
        {languages.map((langauge)=>{
          return <li key = {langauge}>{langauge}</li>
        })}
      </ul>
    </div>
  )
}

export default App