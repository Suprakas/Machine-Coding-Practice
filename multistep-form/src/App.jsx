import { useState } from "react";
import FormInput from "./components/FormInput";
import "./App.css";

const initialFormData = {
  name: "",
  email: "",
  phoneNo: "",
  jobRole: "",
  experience: "",
  primarySkill: ""
};

const jobRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Other"
];

const steps = ["Personal", "Professional", "Review"];
const TOTAL_STEPS = steps.length;

function App() {

  const [formData, setFormData] = useState(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneNoRegex = /^\d{10}$/;

  const progress = (currentStep / TOTAL_STEPS) * 100;

  // Step-specific validation

  const validateStep = (step, data) => {
    const newErrors = {};

    if (step === 1) {

      if (!data.name.trim()) {
        newErrors.name = "Name is required";
      } else if (data.name.trim().length < 3) {
        newErrors.name = "Minimum 3 characters required";
      }

      if (!data.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!emailRegex.test(data.email.trim())) {
        newErrors.email = "Invalid email address";
      }

      if (!data.phoneNo.trim()) {
        newErrors.phoneNo = "Phone number is required";
      } else if (!phoneNoRegex.test(data.phoneNo.trim())) {
        newErrors.phoneNo = "Enter a 10-digit phone number";
      }
    }

    if (step === 2) {

      if (!data.jobRole) {
        newErrors.jobRole = "Select your job role";
      }

      const experience = Number(data.experience);

      // Check empty input because Number("") returns 0.
      if (data.experience.trim() === "") {
        newErrors.experience = "Experience is required";
      } else if (!Number.isFinite(experience)) {
        newErrors.experience = "Enter a valid number";
      } else if (experience < 0 || experience > 50) {
        newErrors.experience =
          "Experience must be between 0 and 50";
      }

      if (!data.primarySkill.trim()) {
        newErrors.primarySkill = "Primary skill is required";
      } else if (data.primarySkill.trim().length < 2) {
        newErrors.primarySkill =
          "Minimum 2 characters required";
      }
    }

    return newErrors;
  };

  // Handle input changes and error correction

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: value
    };

    setFormData(updatedFormData);

    // Validate updated data instead of stale state.
    if (errors[name]) {
      setErrors(validateStep(currentStep, updatedFormData));
    }
  };

  // Previous step

  const handlePrevious = () => {
    setErrors({});

    setCurrentStep((prev) => {
      return Math.max(1, prev - 1);
    });
  };

  // Validate before moving to the next step

  const handleNext = () => {
    if (currentStep >= TOTAL_STEPS) return;

    const newErrors = validateStep(currentStep, formData);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setCurrentStep((prev) => {
      return Math.min(TOTAL_STEPS, prev + 1);
    });
  };

  // Reset form

  const resetForm = () => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setErrors({});
  };

  // Submit form

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentStep !== TOTAL_STEPS) return;

    // Validate all input steps before submission.
    for (let step = 1; step < TOTAL_STEPS; step++) {
      const newErrors = validateStep(step, formData);

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setCurrentStep(step);
        return;
      }
    }

    console.log("Form submitted successfully", formData);

    resetForm();
  };

  return (
    <>
      <h2>Multistep Form</h2>

      {/* Step indicators */}

      <div className="step-indicators">
        {steps.map((step, index) => (
          <span
            key={step}
            className={
              currentStep === index + 1 ? "active" : ""
            }
          >
            {index + 1}. {step}
          </span>
        ))}
      </div>

      {/* Progress bar */}

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p>
        Step {currentStep} of {TOTAL_STEPS}
        {" - "}
        {Math.round(progress)}%
      </p>

      <form onSubmit={handleSubmit} noValidate>

        {/* Step 1: Personal Information */}

        {currentStep === 1 && (
          <div className="form-step">
            <h3>Personal Information</h3>

            <FormInput
              label="Full Name"
              name="name"
              value={formData.name}
              placeholder="Enter your name"
              onChange={handleChange}
              error={errors.name}
            />

            <FormInput
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              placeholder="Enter your email"
              onChange={handleChange}
              error={errors.email}
            />

            <FormInput
              label="Phone Number"
              type="tel"
              name="phoneNo"
              value={formData.phoneNo}
              placeholder="Enter your phone number"
              onChange={handleChange}
              error={errors.phoneNo}
            />
          </div>
        )}

        {/* Step 2: Professional Information */}

        {currentStep === 2 && (
          <div className="form-step">
            <h3>Professional Information</h3>

            <label>
              Job Role

              <select
                name="jobRole"
                value={formData.jobRole}
                onChange={handleChange}
              >
                <option value="">Select your job role</option>

                {jobRoles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>

              {errors.jobRole && (
                <span className="error">
                  {errors.jobRole}
                </span>
              )}
            </label>

            <FormInput
              label="Years of Experience"
              type="number"
              name="experience"
              value={formData.experience}
              placeholder="Enter years of experience"
              onChange={handleChange}
              error={errors.experience}
            />

            <FormInput
              label="Primary Skill"
              name="primarySkill"
              value={formData.primarySkill}
              placeholder="Enter your primary skill"
              onChange={handleChange}
              error={errors.primarySkill}
            />
          </div>
        )}

        {/* Step 3: Review Information */}

        {currentStep === 3 && (
          <div className="form-step">
            <h3>Review Your Information</h3>

            <h4>Personal Information</h4>

            <p>Full Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>Phone Number: {formData.phoneNo}</p>

            <h4>Professional Information</h4>

            <p>Job Role: {formData.jobRole}</p>
            <p>Years of Experience: {formData.experience}</p>
            <p>Primary Skill: {formData.primarySkill}</p>
          </div>
        )}

        {/* Navigation buttons */}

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