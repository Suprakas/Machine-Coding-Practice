import { useState } from 'react'
import './App.css'

const jobRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Other",
];

const initialFormData = {
  name: "",
  email: "",
  phoneNo: "",
  jobRole: "",
  experience: "",
  primarySkill: "",
};

const TOTAL_STEPS = 3;

function App() {

  const [formData, setFormData] = useState(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => {
      if (prev > 1) {
        return prev - 1;
      }

      return prev;
    });
  };

  const handleNext = () => {
    setCurrentStep((prev) => {
      if (prev < TOTAL_STEPS) {
        return prev + 1;
      }

      return prev;
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (currentStep !== TOTAL_STEPS) {
      return;
    }
    console.log("Form submitted successfully", formData);

  };


  return (
    <>
      <h3>Multistep Form</h3>

      <p>Step {currentStep} of {TOTAL_STEPS}</p>

      <form onSubmit={handleSubmit}>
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
            </label>
          </div>
        )}

        {/* STEP 2: Professional Information */}

        {currentStep === 2 && (<div className='form-step'>
          <h4>Professional Information</h4>

          <label>
            Job Role
            <select
              name='jobRole'
              value={formData.jobRole}
              onChange={handleChange}
            >
              <option value="">Select your job role</option>
              {
                jobRoles.map((role) => {
                  return (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  )
                })
              }
            </select>
          </label>

          <label>
            Years of Experience
            <input
              type='number'
              name='experience'
              placeholder='Put your years of experience'
              value={formData.experience}
              onChange={handleChange}
            />
          </label>

          <label>
            Primary Skill
            <input
              type='text'
              name='primarySkill'
              placeholder='Enter your primary skill'
              value={formData.primarySkill}
              onChange={handleChange}
            />
          </label>

        </div>)
        }


        {
          currentStep === 3 && (
            <div className='form-step'>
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
          )
        }
        {/* Navigation buttons outside conditional rendering */}



        <div className="form-actions">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </button>

          {
            currentStep < TOTAL_STEPS ? (

              <button
                type="button"
                onClick={handleNext}
              >
                Next
              </button>
            ) : (
              <button 
              type='submit'
              >
                Submit
              </button>
            )
          }
        </div>
      </form>
    </>
  );
}

export default App
