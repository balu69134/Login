import React from "react";

import "./LoginSignup.css";

import email from "../Assests/email.png";
import password from "../Assests/password.png";
import user from "../Assests/person.png";
import { useState } from "react";
export function LoginSignup() {
  const [action, setAction] = useState("Login");
  return (
    <div className="container">
      <div className="form-container">
        <div className="text"> {action} </div>
        <div className="underline"> </div>
      </div>
      <div className="input-container">
        {action === "Login" ? (
          <div></div>
        ) : (
          <div className="input-field">
            <img src={user} alt="user-icon" />
            <input type="text" placeholder="Username" />
          </div>
        )}

        <div className="input-field">
          <img src={email} alt="email-icon" />
          <input type="text" placeholder="Email" />
        </div>

        <div className="input-field">
          <img src={password} alt="password-icon" />
          <input type="password" placeholder="Password" />
        </div>
      </div>
      {action === "Sign Up" ? (
        <div></div>
      ) : (
        <div className="forget-password">
          Forget password? <span>Click here</span>
        </div>
      )}

      <div className="submit-container">
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign Up")}>
          {" "}
          Sign Up
        </div>
        <div
          className={action === "Sign Up" ? "Submit gray" : "submit"}
          onClick={() => setAction("Login")}>
          {" "}
          Login
        </div>
      </div>
    </div>
  );
}

export default LoginSignup;
