import { useState } from "react";

const App = () => {

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const submitHandler = (e)=>{
    e.preventDefault()
    console.log('FAHHHH')
    console.log(fullName,password,email,confirmPassword)
    setConfirmPassword('')
    setEmail('')
    setFullName('')
    setPassword('')
  }
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-96">
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
            Create an Account
          </h2>
          <form onSubmit={(e)=>{
            submitHandler(e)
          }} className="flex flex-col gap-4 ">
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
              type="text"
              placeholder="Enter Name here"
              value = {fullName}
              onChange={(e)=>{
                setFullName(e.target.value)
              }}
            />
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
              }}
            />
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
              }}
            />
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value)
              }}
            />
            <button className="text-sm px-4 py-2  bg-indigo-600 text-white  font-medium rounded-md hover:bg-indigo-800">
              Submit
            </button>
          </form>
        </div>
        <p className="text-xs text-gray-600 mt-4 text-center">
          By registering, you agree to our <span className="text-indigo-600">Terms & Conditions</span> and <span className="text-indigo-600">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default App;
