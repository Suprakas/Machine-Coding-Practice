import { useState } from 'react'
import './App.css'

const initialFormData = {
  name: "",
  email: "",
  phoneNo: "",
  jobRole: "",
  experience: "",
  primarySkill: "",
};

// FOLLOW-UP 4: Dynamic steps array
const steps = [
  "Personal",
  "Professional",
  "Review"
];

// Previously: const TOTAL_STEPS = 3;
const TOTAL_STEPS = steps.length;

const jobRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Other",
];

function App() {

  const [formData, setFormData] = useState(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});

  // FOLLOW-UP 4: Derived state
  const progress = (currentStep / TOTAL_STEPS) * 100;

  // Regular expressions
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneNoRegex = /^\d{10}$/;

  // FOLLOW-UP 3: Real-time validation
  const handleChange = (e) => {

    const { name, value } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: value
    };

    setFormData(updatedFormData);

    // Validate only if the field already has an error
    if (errors[name]) {

      const newErrors = validateStep(
        currentStep,
        updatedFormData
      );

      setErrors((prev) => {

        const updatedErrors = { ...prev };

        if (newErrors[name]) {
          updatedErrors[name] = newErrors[name];
        } else {
          delete updatedErrors[name];
        }

        return updatedErrors;
      });
    }
  };

  // FOLLOW-UP 1: Step-specific validation
  const validateStep = (step, data) => {

    const newErrors = {};

    // STEP 1: Personal Information
    if (step === 1) {

      // Name validation
      if (!data.name.trim()) {
        newErrors.name = "Name is required";
      } else if (data.name.trim().length < 3) {
        newErrors.name = "Minimum 3 characters required";
      }

      // Email validation
      if (!data.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!emailRegex.test(data.email.trim())) {
        newErrors.email = "Invalid email address";
      }

      // Phone number validation
      if (!data.phoneNo.trim()) {
        newErrors.phoneNo = "Phone number is required";
      } else if (!phoneNoRegex.test(data.phoneNo.trim())) {
        newErrors.phoneNo = "Enter a 10-digit phone number";
      }
    }

    // STEP 2: Professional Information
    if (step === 2) {

      // Job role validation
      if (!data.jobRole) {
        newErrors.jobRole = "Select your job role";
      }

      // Experience validation
      const experience = Number(data.experience);

      if (data.experience.trim() === "") {
        newErrors.experience = "Experience is required";
      } else if (!Number.isFinite(experience)) {
        newErrors.experience = "Enter a valid number";
      } else if (experience < 0 || experience > 50) {
        newErrors.experience = "Experience must be between 0 and 50";
      }

      // Primary skill validation
      if (!data.primarySkill.trim()) {
        newErrors.primarySkill = "Primary skill is required";
      } else if (data.primarySkill.trim().length < 2) {
        newErrors.primarySkill = "Minimum 2 characters required";
      }
    }

    return newErrors;
  };

  // FOLLOW-UP 2: Backward navigation
  const handlePrevious = () => {

    setErrors({});

    setCurrentStep((prev) => {
      if (prev > 1) {
        return prev - 1;
      }

      return prev;
    });
  };

  // FOLLOW-UP 2: Validated forward navigation
  const handleNext = () => {

    if (currentStep >= TOTAL_STEPS) {
      return;
    }

    const newErrors = validateStep(currentStep, formData);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setCurrentStep((prev) => {
      if (prev < TOTAL_STEPS) {
        return prev + 1;
      }

      return prev;
    });
  };

  // FOLLOW-UP 2: Final submission validation
  const handleSubmit = (e) => {

    e.preventDefault();

    if (currentStep !== TOTAL_STEPS) {
      return;
    }

    // Validate both steps
    const step1Errors = validateStep(1, formData);
    const step2Errors = validateStep(2, formData);

    // Check Step 1 errors
    if (Object.keys(step1Errors).length > 0) {

      setErrors(step1Errors);
      setCurrentStep(1);

      return;
    }

    // Check Step 2 errors
    if (Object.keys(step2Errors).length > 0) {

      setErrors(step2Errors);
      setCurrentStep(2);

      return;
    }

    // Clear errors after successful validation
    setErrors({});

    console.log("Form submitted successfully", formData);
  };

  return (
    <>
      <h3>Multistep Form</h3>

      {/* FOLLOW-UP 4: Step indicators */}

      <div className="step-indicators">

        {steps.map((step, index) => {

          const stepNumber = index + 1;

          return (
            <div
              key={step}
              className={`step-item ${
                stepNumber === currentStep
                  ? "active"
                  : stepNumber < currentStep
                    ? "completed"
                    : ""
              }`}
            >

              <span className="step-circle">
                {stepNumber < currentStep
                  ? "✓"
                  : stepNumber}
              </span>

              <span>{step}</span>

            </div>
          );
        })}

      </div>

      {/* FOLLOW-UP 4: Progress bar */}

      <div className="progress-container">

        <div
          className="progress-bar"
          style={{
            width: `${progress}%`
          }}
        />

      </div>

      {/* FOLLOW-UP 4: Step count and progress percentage */}

      <p>
        Step {currentStep} of {TOTAL_STEPS}
        {" - "}
        {Math.round(progress)}%
      </p>

      <form onSubmit={handleSubmit} noValidate>

        {/* STEP 1: Personal Information */}

        {currentStep === 1 && (
          <div className="form-step">

            <h4>Personal Information</h4>

            <label>
              Full Name

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />

              {errors.name && (
                <p className="error">{errors.name}</p>
              )}
            </label>

            <label>
              Email

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />

              {errors.email && (
                <p className="error">{errors.email}</p>
              )}
            </label>

            <label>
              Phone Number

              <input
                type="tel"
                name="phoneNo"
                value={formData.phoneNo}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />

              {errors.phoneNo && (
                <p className="error">{errors.phoneNo}</p>
              )}
            </label>

          </div>
        )}

        {/* STEP 2: Professional Information */}

        {currentStep === 2 && (
          <div className="form-step">

            <h4>Professional Information</h4>

            <label>
              Job Role

              <select
                name="jobRole"
                value={formData.jobRole}
                onChange={handleChange}
              >
                <option value="">Select your job role</option>

                {jobRoles.map((role) => {
                  return (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  );
                })}
              </select>

              {errors.jobRole && (
                <p className="error">{errors.jobRole}</p>
              )}
            </label>

            <label>
              Years of Experience

              <input
                type="number"
                name="experience"
                placeholder="Enter your years of experience"
                value={formData.experience}
                onChange={handleChange}
              />

              {errors.experience && (
                <p className="error">{errors.experience}</p>
              )}
            </label>

            <label>
              Primary Skill

              <input
                type="text"
                name="primarySkill"
                value={formData.primarySkill}
                onChange={handleChange}
                placeholder="Enter your primary skill"
              />

              {errors.primarySkill && (
                <p className="error">{errors.primarySkill}</p>
              )}
            </label>

          </div>
        )}

        {/* STEP 3: Review Information */}

        {currentStep === 3 && (
          <div className="form-step">

            <h4>Review Your Information</h4>

            <h5>Personal Information</h5>

            <p>Full Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>Phone Number: {formData.phoneNo}</p>

            <h5>Professional Information</h5>

            <p>Job Role: {formData.jobRole}</p>
            <p>Years of Experience: {formData.experience}</p>
            <p>Primary Skill: {formData.primarySkill}</p>

          </div>
        )}

        {/* Navigation Buttons */}

        <div className="form-actions">

          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </button>

          {currentStep < TOTAL_STEPS ? (

            <button
              type="button"
              onClick={handleNext}
            >
              Next
            </button>

          ) : (

            <button type="submit">
              Submit
            </button>

          )}

        </div>

      </form>
    </>
  );
}

export default App;