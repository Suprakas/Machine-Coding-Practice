import { useState } from "react";
import "./App.css";

const uppercaseRegex = /[A-Z]/;
const lowercaseRegex = /[a-z]/;
const numberRegex = /[0-9]/;
const specialCharRegex = /[^a-zA-Z0-9\s]/;

function App() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const conditions = [
    {
      label: "Minimum 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "At least one uppercase letter",
      valid: uppercaseRegex.test(password),
    },
    {
      label: "At least one lowercase letter",
      valid: lowercaseRegex.test(password),
    },
    {
      label: "At least one number",
      valid: numberRegex.test(password),
    },
    {
      label: "Must have a special character",
      valid: specialCharRegex.test(password),
    },
  ];

  const score = conditions.filter((condition) => condition.valid).length;
  const progress = (score / conditions.length) * 100;

  // console.log(conditions);
  // console.log(password);

  let strength = "";
  let color = "gray";

  if (!password) {
    strength = "";
    color = "gray";
  } else if (score <= 2) {
    strength = "Weak";
    color = "red";
  } else if (score <= 4) {
    strength = "Medium";
    color = "orange";
  } else {
    strength = "Strong";
    color = "green";
  }

  const handleToggle = () => {
    setShowPassword((prev) => !prev);
  };

  const handleReset = () => {
    setPassword("");
    setShowPassword(false);
  };

  return (
    <div className="container">
      <h2>Password Strength meter</h2>

      <div className="password-input">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="button" onClick={handleToggle}>
          {showPassword ? "Hide" : "Show"}
        </button>

        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%`, backgroundColor: color }}
        />
      </div>

      <ul>
        {conditions.map((condition) => {
          return (
            <li
              key={condition.label}
              style={{ color: condition.valid ? "green" : "red" }}
            >
              {condition.label} - {condition.valid ? "✓" : "✗"}
            </li>
          );
        })}
      </ul>
      <p>
        Score: {score}/{conditions.length}
      </p>
      <p>Progress: {progress}%</p>

      {/* <p>Password length: {password.length}</p> */}
      {/* <pre>{JSON.stringify(conditions, null, 2)}</pre> */}

      {password && <p style={{ color }}>Password Strength: {strength}</p>}
    </div>
  );
}

export default App;
