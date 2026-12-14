import { useState } from "react";
import "./App.css";

const initialFormData = {
  name: "",
  email: "",
  password: "",
  jobRole: "",
  employmentType: "",
  acceptTerms: false,
};

const initialSkills = [{ id: 1, skill: "" }];

const jobRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
];

const employmentTypes = ["Full-time", "Part-time"];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uppercaseRegex = /[A-Z]/;
const lowercaseRegex = /[a-z]/;
const numberRegex = /[0-9]/;
const specialCharRegex = /[^a-zA-Z0-9\s]/;

function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [skills, setSkills] = useState(initialSkills);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form validation
  const validateForm = (data, skillList) => {
    const newErrors = {};

    if (data.name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters";
    }

    if (!emailRegex.test(data.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (
      data.password.length < 8 ||
      !uppercaseRegex.test(data.password) ||
      !lowercaseRegex.test(data.password) ||
      !numberRegex.test(data.password) ||
      !specialCharRegex.test(data.password)
    ) {
      newErrors.password =
        "Password must contain at least 8 characters, uppercase, lowercase, number and special character";
    }

    if (!data.jobRole) {
      newErrors.jobRole = "Select a job role";
    }

    if (!data.employmentType) {
      newErrors.employmentType = "Select an employment type";
    }

    if (
      skillList.length === 0 ||
      skillList.some((item) => !item.skill.trim())
    ) {
      newErrors.skills = "Please fill in all skill fields";
    }

    if (!data.acceptTerms) {
      newErrors.acceptTerms = "Please accept the terms and conditions";
    }

    return newErrors;
  };

  // Update an existing validation error
  const updateFieldError = (field, validationErrors) => {
    setErrors((prev) => {
      const updatedErrors = { ...prev };

      if (validationErrors[field]) {
        updatedErrors[field] = validationErrors[field];
      } else {
        delete updatedErrors[field];
      }

      return updatedErrors;
    });
  };

  // Common input handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    };

    setFormData(updatedFormData);
    setIsSubmitted(false);

    if (errors[name]) {
      const validationErrors = validateForm(updatedFormData, skills);
      updateFieldError(name, validationErrors);
    }
  };

  // Add skill
  const handleAddSkill = () => {
    const newSkill = {
      id: crypto.randomUUID(),
      skill: "",
    };

    setSkills((prev) => [...prev, newSkill]);
    setIsSubmitted(false);
  };

  // Update skill
  const handleSkillChange = (id, value) => {
    const updatedSkills = skills.map((item) =>
      item.id === id
        ? { ...item, skill: value }
        : item
    );

    setSkills(updatedSkills);
    setIsSubmitted(false);

    if (errors.skills) {
      const validationErrors = validateForm(formData, updatedSkills);
      updateFieldError("skills", validationErrors);
    }
  };

  // Remove skill
  const handleRemoveSkill = (id) => {
    if (skills.length === 1) return;

    const updatedSkills = skills.filter((item) => item.id !== id);

    setSkills(updatedSkills);
    setIsSubmitted(false);

    if (errors.skills) {
      const validationErrors = validateForm(formData, updatedSkills);
      updateFieldError("skills", validationErrors);
    }
  };

  // Show/Hide password
  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  // Reset form
  const handleReset = () => {
    setFormData(initialFormData);
    setSkills(initialSkills);
    setErrors({});
    setShowPassword(false);
    setIsSubmitted(false);
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm(formData, skills);

    setErrors(newErrors);
    setIsSubmitted(false);

    if (Object.keys(newErrors).length > 0) return;

    // Simulate successful registration
    handleReset();
    setIsSubmitted(true);
  };

  return (
    <div className="container">
      <h2>Employee Registration Form</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && (
            <span className="error">{errors.name}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <span className="error">{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password">Password</label>

          <div className="password-row">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />

            <button
              type="button"
              onClick={handleTogglePassword}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <span className="error">{errors.password}</span>
          )}
        </div>

        {/* Job Role */}
        <div className="form-group">
          <label htmlFor="jobRole">Job Role</label>

          <select
            id="jobRole"
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
          >
            <option value="">Select job role</option>

            {jobRoles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          {errors.jobRole && (
            <span className="error">{errors.jobRole}</span>
          )}
        </div>

        {/* Employment Type */}
        <div className="form-group">
          <label>Employment Type</label>

          <div className="radio-group">
            {employmentTypes.map((type) => (
              <label key={type}>
                <input
                  type="radio"
                  name="employmentType"
                  value={type}
                  checked={formData.employmentType === type}
                  onChange={handleChange}
                />
                {type}
              </label>
            ))}
          </div>

          {errors.employmentType && (
            <span className="error">
              {errors.employmentType}
            </span>
          )}
        </div>

        {/* Dynamic Skills */}
        <div className="form-group">
          <label>Skills</label>

          {skills.map((item) => (
            <div className="skill-row" key={item.id}>
              <input
                type="text"
                placeholder="Enter skill"
                value={item.skill}
                onChange={(e) =>
                  handleSkillChange(item.id, e.target.value)
                }
              />

              <button
                type="button"
                disabled={skills.length === 1}
                onClick={() => handleRemoveSkill(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <button type="button" onClick={handleAddSkill}>
            + Add Skill
          </button>

          {errors.skills && (
            <span className="error">{errors.skills}</span>
          )}
        </div>

        {/* Terms and Conditions */}
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
            />
            I accept the terms and conditions
          </label>

          {errors.acceptTerms && (
            <span className="error">
              {errors.acceptTerms}
            </span>
          )}
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="submit">Register</button>

          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>

        {isSubmitted && (
          <p className="success">
            Employee registered successfully!
          </p>
        )}
      </form>
    </div>
  );
}

export default App;