import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import User from "./components/User";

const App = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [users, setUsers] = useState([]);

  function handleChanges(e) {
    setError("");

    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  const submitHandler = (e) => {
    e.preventDefault();
    if (formData.password.length < 8) {
      setError("password must be 8 characters long");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Password and ConfirmPassword must be same");
      return;
    }
    if (/[!@#$%^&*()<>_\-+?,."]/.test(formData.password)) {
      setError("Password must contain any special character");
      return;
    }
    if (!/[A-Z]/.test(formData.password)) {
      setError("Password must contain any capital letter");
      return;
    }

    setUsers((prevUsers) => [
      ...prevUsers,
      {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      },
    ]);

    setError("");

    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    toast.success("Login Successful ✅", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };
  return (
    <>
      <div className="h-screen flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-96">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
              Create an Account
            </h2>
            <form onSubmit={submitHandler} className="flex flex-col gap-4 ">
              <input
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
                type="text"
                required
                name="fullName"
                placeholder="Enter Name here"
                value={formData.fullName}
                onChange={handleChanges}
              />
              <input
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
                type="email"
                required
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleChanges}
              />
              <input
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
                type="password"
                required
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChanges}
              />
              <input
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-600 "
                type="password"
                required
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChanges}
              />
              {error && (
                <p className="text-red-600 text-sm font-medium text-center">
                  {error}
                </p>
              )}
              <button className="text-sm px-4 py-2  bg-indigo-600 text-white  font-medium rounded-md hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 w-full mt-3">
                Submit
              </button>
            </form>
          </div>
          <p className="text-xs text-gray-600 mt-4 text-center">
            By registering, you agree to our{" "}
            <span className="text-indigo-600">Terms & Conditions</span> and{" "}
            <span className="text-indigo-600">Privacy Policy</span>.
          </p>
        </div>
        <ToastContainer />
      </div>
      <div>
        {users.map((elem, idx) => {
          return <User key={idx} elem={elem} />;
        })}
      </div>
    </>
  );
};

export default App;
