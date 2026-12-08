
import { useRef, useState } from "react";
import "./App.css";

const OTP_LENGTH = 6;
const CORRECT_OTP = "123456";
const digitRegex = /^\d?$/;

function App() {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [status, setStatus] = useState("");
  const inputRefs = useRef([]);

  // Derived values
  const isCompleted = otp.every((digit) => digit !== "");
  const otpValue = otp.join("");

  const handleChange = (e, index) => {
    const { value } = e.target;

    if (!digitRegex.test(value)) return;

    setOtp((prev) => {
      const updatedOtp = [...prev];
      updatedOtp[index] = value;
      return updatedOtp;
    });

    setStatus("");

    // Automatically focus the next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (!isCompleted) return;

    setStatus(
      otpValue === CORRECT_OTP ? "success" : "error"
    );
  };

  // Follow-up 1 & 3: Keyboard navigation
  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      otp[index] === "" &&
      index > 0
    ) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    if (
      e.key === "ArrowRight" &&
      index < OTP_LENGTH - 1
    ) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Follow-up 2: Paste OTP
  const handlePaste = (e, index) => {
    e.preventDefault();

    const pastedValue = e.clipboardData.getData("text");

    const digits = pastedValue
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH - index)
      .split("");

    if (digits.length === 0) return;

    setOtp((prev) => {
      const updatedOtp = [...prev];

      digits.forEach((digit, i) => {
        updatedOtp[index + i] = digit;
      });

      return updatedOtp;
    });

    setStatus("");

    const nextIndex = Math.min(
      index + digits.length,
      OTP_LENGTH - 1
    );

    inputRefs.current[nextIndex]?.focus();
  };

  // Follow-up 4: Reset OTP
  const handleReset = () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    setStatus("");
    inputRefs.current[0]?.focus();
  };

  return (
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
            onPaste={(e) => handlePaste(e, index)}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>

      <button
        type="button"
        disabled={!isCompleted}
        onClick={handleVerify}
      >
        Verify OTP
      </button>

      <button type="button" onClick={handleReset}>
        Reset
      </button>

      {status === "success" && (
        <p className="success">OTP verified successfully!</p>
      )}

      {status === "error" && (
        <p className="error">Invalid OTP. Please try again.</p>
      )}
    </div>
  );
}

export default App;
