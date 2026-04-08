import React, { useState } from "react";
import Login from "Login";
import Signup from "signup";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {isLogin ? (
        <Login switchForm={() => setIsLogin(false)} />
      ) : (
        <Signup switchForm={() => setIsLogin(true)} />
      )}
    </div>
  );
}