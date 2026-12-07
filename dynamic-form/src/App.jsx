
import { useState } from "react";
import SkillEntry from "./components/SkillEntry";
import "./App.css";

const MAX_SKILLS = 5;

const initialFormData = [
  {
    id: 1,
    skill: "",
    experience: "",
  },
];

function App() {
 
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const validateForm = (entries) => {
   
    const newErrors = {};
    const skillCounts = new Map();

    entries.forEach((data) => {
 
      const normalizedSkill = data.skill.trim().toLowerCase();

      if (normalizedSkill) {
       
        skillCounts.set(
          normalizedSkill,
          (skillCounts.get(normalizedSkill) || 0) + 1
        );
      }
    });

    // Second iteration: Validate individual entries
    entries.forEach((data) => {

      const fieldErrors = {};

      const trimmedSkill = data.skill.trim();
      const normalizedSkill = trimmedSkill.toLowerCase();
      const experience = Number(data.experience);

      // SKILL NAME VALIDATION

      if (!trimmedSkill) {
        fieldErrors.skill = "Skill name is required.";
      } else if (trimmedSkill.length < 2) {
        fieldErrors.skill =
          "Skill name must contain at least 2 characters.";
      } else if (skillCounts.get(normalizedSkill) > 1) {
        fieldErrors.skill =
          "Duplicate skills are not allowed.";
      }

      // EXPERIENCE VALIDATION

      if (data.experience.trim() === "") {
        fieldErrors.experience = "Experience is required.";
      } else if (!Number.isFinite(experience)) {
        fieldErrors.experience = "Enter a valid number.";
      } else if (experience < 0) {
        fieldErrors.experience = "Experience cannot be negative.";
      } else if (experience > 50) {
        fieldErrors.experience = "Experience cannot exceed 50 years.";
      }


      if (Object.keys(fieldErrors).length > 0) {
        newErrors[data.id] = fieldErrors;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /*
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

  */

  const handleChange = (e, id) => {

    const { name, value } = e.target;

    /* REAL-TIME VALIDATION */

    const updatedFormData = formData.map((data) => {
      if (data.id === id) {

        return {
          ...data,
          [name]: value,
        };
      } else {
        return data;
      }
    });

    setFormData(updatedFormData);
    validateForm(updatedFormData);
  };

 
  const handleRemove = (id) => {
   
    if (formData.length <= 1) {
      return;
    }

    const updatedFormData = formData.filter(
      (data) => data.id !== id
    );

    setFormData(updatedFormData);
    validateForm(updatedFormData);
  };

  const handleAddSkill = () => {
   
    if (formData.length >= MAX_SKILLS) {
      return;
    }

    const newData = {
      id: crypto.randomUUID(),
      skill: "",
      experience: "",
    };

    setFormData((prev) => {

      if (prev.length >= MAX_SKILLS) {
        return prev;
      }

      return [...prev, newData];
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm(formData);

    if (!isValid) {
      console.log("Form contains validation errors.");
      return;
    }

    console.log("Form submitted successfully", formData);

    setFormData(initialFormData);
    setErrors({});
  };

  return (
    <div className="container">

      <h3>Dynamic Form</h3>
      <p className="skill-count">
        {formData.length} / {MAX_SKILLS} Skills
      </p>

      {/*noValidate disables native browser validation
        so that our custom validation can control
        the displayed error messages.
      */}

      <form onSubmit={handleSubmit} noValidate>

        {formData.map((data, index) => (
          <SkillEntry
            key={data.id}
            data={data}
            index={index}
            errors={errors[data.id]}
            onChange={handleChange}
            onRemove={handleRemove}
            disableRemove={formData.length === 1}
          />
        ))}

        {formData.length >= MAX_SKILLS && (
          <p className="limit-message">
            Maximum of {MAX_SKILLS} skills reached.
          </p>
        )}

        <div className="form-actions">

          <button
            type="button"
            onClick={handleAddSkill}
            disabled={formData.length >= MAX_SKILLS}
          >
            + Add Skill
          </button>

          <button type="submit">
            Submit
          </button>

        </div>
      </form>
    </div>
  );
}

export default App;
