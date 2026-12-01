
import { useState } from "react";

import "./App.css";

// Initial form data
// Defined outside the component to reuse during initialization and reset

const initialFormData = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "",
  experience: "",
  bio: "",
  subscribe: false,
};

function App() {
  // Stores all the form input values

  const [formData, setFormData] = useState(initialFormData);

  // Stores validation errors for invalid fields

  const [errors, setErrors] = useState({});

  // Tracks which fields the user has interacted with

  const [touched, setTouched] = useState({});

  // Centralized form validation function
  // Accepts form data as an argument to avoid stale state values

  const validateForm = (data) => {
    const newErrors = {};

    // Username validation
    if (!data.username.trim()) {
      newErrors.username = "Username is required !!";
    } else if (data.username.trim().length < 3) {
      newErrors.username = "Username must be atleast 3 characters.";
    }

    // Email Validation

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!data.email.trim()) {
      newErrors.email = "Email field cann't be empty!!";
    } else if (!emailRegex.test(data.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    // Password Validation

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    if (!data.password) {
      newErrors.password = "Password field cann't be empty";
    } else if (data.password.length < 8) {
      newErrors.password = "Password cann't be less than 8 characters.";
    } else if (!passwordRegex.test(data.password)) {
      newErrors.password =
        "Password never matches the complexity criteria, atleast one Capital letter, one small letter, one number and a special character is needed.";
    }

    // Confirm password validation
    // Cross-field validation: compares password and confirmPassword

    if (!data.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password field cann't be empty.";
    } else if (data.password !== data.confirmPassword) {
      newErrors.confirmPassword =
        "Password doesn't matches with confirm password, please put correct password in both the places.";
    }

    // Role Validation

    if (!data.role) {
      newErrors.role = "Please select a role";
    }

    // Experience Validation

    if (!data.experience) {
      newErrors.experience = "Please select your experience";
    }

    //Bio Validation
    if (data.bio.length > 200) {
      newErrors.bio = "Bio cann't be more than 200 characters";
    }

    // Update the errors state

    setErrors(newErrors);

    // Return true if there are no validation errors
    // Return false if there is at least one validation error

    return Object.keys(newErrors).length === 0;
  };

  // Previous handleChange implementation
  // Clears the corresponding field error whenever its value changes

  // const handleChange = (e) => {
  //   if (e.target.type === "checkbox") {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [e.target.name]: e.target.checked,
  //     }));
  //   } else {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [e.target.name]: e.target.value,
  //     }));
  //   }

  //   setErrors((prev) => ({
  //     ...prev,
  //     [e.target.name]: "",
  //   }));
  // };

  // Generic change handler with real-time validation

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    // Create an updated form data object without mutating state
    // Checkbox uses checked; other inputs use value

    const updatedFormData = {
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    };

    // Update the form data state

    setFormData(updatedFormData);

    // Validate the latest form data instead of the old state snapshot

    validateForm(updatedFormData);
  };

  // On-blur validation
  // Executes when the user leaves a form field

  const handleBlur = (e) => {
    const { name } = e.target;

    // Mark the corresponding field as touched

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate the current form data

    validateForm(formData);
  };

  // Form submission handler

  const handleSubmit = (e) => {
    // Prevent the default browser form submission

    e.preventDefault();

    // Mark all validated fields as touched
    // Ensures errors are displayed even for untouched fields

    setTouched({
      username: true,
      email: true,
      password: true,
      confirmPassword: true,
      role: true,
      experience: true,
      bio: true,
    });

    // Validate the entire form before submission

    const isValid = validateForm(formData);

    // Guard clause
    // Stop execution if the form contains validation errors

    if (!isValid) {
      console.log("Submitted Formdata is invalid.");
      return;
    }

    // Execute only when the form is valid
    // Simulated successful submission

    console.log("Formdata submitted successfully.");

    // Reset form data using the reusable initial object

    setFormData(initialFormData);

    // Reset touched state for the next submission

    setTouched({});

    // No separate setErrors({}) is required
    // Successful validation already clears all errors
  };

  return (
    <>
      <h3>Form Validation</h3>

      {/* noValidate disables native browser validation */}
      {/* Allows us to use our custom validation logic */}

      <form onSubmit={handleSubmit} noValidate>
        {/* Username */}
        <div>
          <label>Username </label>

          <input
            type="text"
            name="username"
            placeholder="Enter your username"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {/* Display error only when the field is touched and invalid */}

          {touched.username && errors.username && (
            <p>{errors.username}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label>Email </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {touched.email && errors.email && (
            <p>{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label>
            Password

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </label>

          {touched.password && errors.password && (
            <p>{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}

        <div>
          <label>
            Confirm Password

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </label>

          {touched.confirmPassword && errors.confirmPassword && (
            <p>{errors.confirmPassword}</p>
          )}
        </div>

        {/* Role */}
        <div>
          <label>Role </label>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select your role</option>
            <option value="frontend">Frontend Developer</option>
            <option value="backend">Backend Developer</option>
            <option value="fullstack">Full Stack developer</option>
            <option value="devops">DevOps engineer</option>
          </select>

          {touched.role && errors.role && (
            <p>{errors.role}</p>
          )}
        </div>

        {/* Experience */}
        <div>
          <label>Experience </label>

          <label>
            <input
              type="radio"
              name="experience"
              value="junior"
              checked={formData.experience === "junior"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            0 - 3 years
          </label>

          <label>
            <input
              type="radio"
              name="experience"
              value="mid-senior"
              checked={formData.experience === "mid-senior"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            3-5 years
          </label>

          <label>
            <input
              type="radio"
              name="experience"
              value="senior"
              checked={formData.experience === "senior"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            more than 5 years
          </label>

          <label>
            <input
              type="radio"
              name="experience"
              value="VP"
              checked={formData.experience === "VP"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            VP level candidate
          </label>

          {touched.experience && errors.experience && (
            <p>{errors.experience}</p>
          )}
        </div>

        {/* Bio */}
        <div>
          <label>Bio </label>

          <textarea
            name="bio"
            placeholder="Write your bio"
            value={formData.bio}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {touched.bio && errors.bio && (
            <p>{errors.bio}</p>
          )}
        </div>

        {/* Subscribe Checkbox */}
        <div>
          <label>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />
            Subscribe Checkbox
          </label>
        </div>

        {/* Submit */}

        <button type="submit" name="submit">
          Submit
        </button>
      </form>
    </>
  );
}

export default App;
