import { useRef, useState } from "react";

import "./App.css";

const OTP_LENGTH = 6;
const CORRECT_OTP = "123456";

function App() {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [status, setStatus] = useState("");
  const inputRefs = useRef([]);

  // Derived values

  const isCompleted = otp.every((digit) => digit !== "");
  const otpValue = otp.join("");

  const digitRegex = /^\d?$/;

  const handleChange = (e, index) => {
    const { value } = e.target;

    // reject invalid characters
    if (!digitRegex.test(value)) {
      return;
    }

    setOtp((prev) => {
      const updatedOtp = [...prev];
      updatedOtp[index] = value;
      return updatedOtp;
    });

    setStatus("");

    // Move focus to the next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (!isCompleted) return;

    if (otpValue === CORRECT_OTP) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  };

  const handleKeyDown = (e, index) => {
  if (
    e.key === "Backspace" &&
    otp[index] === "" &&
    index > 0
  ) {
    inputRefs.current[index - 1]?.focus();
  }
};

  return (
    <>
      <div className="otp-container">
        <h2>OTP Verification</h2>
        <p>Enter your {OTP_LENGTH}-digit verification code.</p>

        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}

            />
          ))}
        </div>

        <button type="button" disabled={!isCompleted} onClick={handleVerify}>
          Verify OTP
        </button>

        {status === "success" && (
          <p className="success">OTP verified successfully!</p>
        )}

        {status === "error" && (
          <p className="error">Invalid OTP. Please try again.</p>
        )}
      </div>
    </>
  );
}

export default App;
