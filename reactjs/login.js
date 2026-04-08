import React, { useState } from "react";

export default function Login({ switchForm }) {
  const [data, setData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData({ ...data, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", data);
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={data.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={data.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>
          <input
            type="checkbox"
            name="remember"
            checked={data.remember}
            onChange={handleChange}
          />
          Remember Me
        </label>

        <br /><br />

        <button type="submit">Login</button>
      </form>

      <p onClick={switchForm} style={{ cursor: "pointer", color: "blue" }}>
        Don't have an account? Signup
      </p>
    </div>
  );
}