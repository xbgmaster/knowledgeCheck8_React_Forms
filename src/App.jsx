import { useState } from "react";
import DropDown from "./DropDown";
import TextArea from "./TextArea";
import CheckBox from "./CheckBox";
import Registration from "./Registration";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    showPassword: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted:", form);
  }

  return (
    <>
      <div className="container">
        <h2>Login Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />
          <br /><br />

          <input
            type={form.showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <br />

          <input
            type="checkbox"
            name="showPassword"
            id="showPassword"
            checked={form.showPassword}
            onChange={handleChange}
          />
          <label htmlFor="showPassword">Show Password</label>

          <br /><br />

          <button type="submit">Submit</button>
        </form>
      </div>
      <br></br>
      <div className="container">
        <DropDown />
      </div>
      <div className="container">
        <TextArea />
      </div>

      <div className="container">
        <CheckBox />
      </div>
      <div className="container">
        <Registration />
      </div>
    </>
  );
}

export default App;