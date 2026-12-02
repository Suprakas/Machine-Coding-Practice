import { useState } from "react";
import "./App.css";

function App() {
  // Stores all dynamic skill entries
  const [formData, setFormData] = useState([
    {
      id: 1,
      skill: "",
      experience: "",
    },
  ]);

  // Stores validation errors against unique IDs
  const [errors, setErrors] = useState({});

  // Update a particular field of a particular skill entry

  // const handleChange = (e, id) => {
  //   setFormData((prev) =>
  //     prev.map((data) => {
  //       if (data.id === id) {
  //         return {
  //           ...data,
  //           [e.target.name]: e.target.value,
  //         };
  //       } else {
  //         return data;
  //       }
  //     }),
  //   );
  // };
  
  const handleChange = (e, id) => {
    const { name, value } = e.target;

    setFormData((prev) =>
      prev.map((data) => {
        if (data.id === id) {
          return {
            ...data,
            [name]: value,
          };
        } else {
          return data;
        }
      })
    );
  };

  // Remove a particular skill entry
  const handleRemove = (id) => {
    setFormData((prev) => {
      // Prevent removing the last entry
      if (prev.length <= 1) {
        return prev;
      }

      return prev.filter((data) => data.id !== id);
    });
  };

  // Append a new empty skill entry
  const handleAddSkill = () => {
    const newData = {
      id: crypto.randomUUID(),
      skill: "",
      experience: "",
    };

    setFormData((prev) => {
      return [...prev, newData];
    });
  };

  // Validate all dynamic form entries
  const validateForm = () => {
    const newErrors = {};

    formData.forEach((data) => {
      // Separate error object for each entry
      const fieldErrors = {};

      // Skill name validation
      if (!data.skill.trim()) {
        fieldErrors.skill = "Skill name is required.";
      } else if (data.skill.trim().length < 2) {
        fieldErrors.skill =
          "Skill name must contain at least 2 characters.";
      }

      // Experience validation
      if (data.experience.trim() === "") {
        fieldErrors.experience = "Experience is required.";
      } else if (!Number.isFinite(Number(data.experience))) {
        fieldErrors.experience = "Enter a valid number.";
      } else if (Number(data.experience) < 0) {
        fieldErrors.experience =
          "Experience cannot be negative.";
      } else if (Number(data.experience) > 50) {
        fieldErrors.experience =
          "Experience cannot exceed 50 years.";
      }

      // Check for duplicate skill names
      const isDuplicate = formData.some(
        (item) =>
          item.id !== data.id &&
          item.skill.trim().toLowerCase() ===
            data.skill.trim().toLowerCase()
      );

      if (data.skill.trim() && !fieldErrors.skill && isDuplicate) {
        fieldErrors.skill = "Duplicate skills are not allowed.";
      }

      // Store errors against the corresponding unique ID
      if (Object.keys(fieldErrors).length > 0) {
        newErrors[data.id] = fieldErrors;
      }
    });

    // Update errors state
    setErrors(newErrors);

    // Return true if the entire form is valid
    return Object.keys(newErrors).length === 0;
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm();

    // Guard clause
    if (!isValid) {
      console.log("Form contains validation errors.");
      return;
    }

    // Simulated successful submission
    console.log("Form submitted successfully", formData);
  };

  return (
    <>
      <h3>Dynamic Form</h3>

      <form onSubmit={handleSubmit} noValidate>
        {formData.map((data, index) => {
          return (
            <div key={data.id} className="skill-entry">

              <h4>Skill {index + 1}</h4>

              {/* Skill name */}
              <label>
                Skill Name
                <input
                  type="text"
                  name="skill"
                  placeholder="Enter your skill"
                  value={data.skill}
                  onChange={(e) => handleChange(e, data.id)}
                />
              </label>

              {/* Skill name error */}
              {errors[data.id]?.skill && (
                <p className="error">
                  {errors[data.id].skill}
                </p>
              )}

              {/* Years of experience */}
              <label>
                Years of Experience
                <input
                  type="number"
                  name="experience"
                  placeholder="Enter years of experience"
                  value={data.experience}
                  onChange={(e) => handleChange(e, data.id)}
                />
              </label>

              {/* Experience error */}
              {errors[data.id]?.experience && (
                <p className="error">
                  {errors[data.id].experience}
                </p>
              )}

              {/* Remove skill entry */}
              <button
                type="button"
                onClick={() => handleRemove(data.id)}
                disabled={formData.length === 1}
              >
                Remove
              </button>
            </div>
          );
        })}

        <div className="form-actions">
          <button type="button" onClick={handleAddSkill}>
            + Add Skill
          </button>

          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
}

export default App;