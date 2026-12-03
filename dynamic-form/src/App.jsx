
import { useState } from "react";
import SkillEntry from "./components/SkillEntry";
import "./App.css";

/*
  DAY 19 — DYNAMIC FORM

  Concepts covered:
  1. Array of objects as state
  2. Dynamic rendering using map()
  3. Adding entries using spread operator
  4. Updating entries using map()
  5. Removing entries using filter()
  6. Stable unique IDs
  7. Nested error objects
  8. Submit-time validation
  9. Real-time validation
  10. Minimum and maximum boundaries
  11. Duplicate detection using Map
  12. Resetting form state
  13. Reusable component architecture
*/

// FOLLOW-UP 4: Maximum number of entries
// Initially, users could add unlimited entries.
// Extracting the limit into a constant avoids hardcoding.
const MAX_SKILLS = 5;

// FOLLOW-UP 5: Reusable initial state
// Initially, this array was directly inside useState().
// Extracted outside the component so that we can reuse
// it when resetting the form after successful submission.
const initialFormData = [
  {
    id: 1,
    skill: "",
    experience: "",
  },
];

function App() {
  /*
    STEP 1: STATE DESIGN

    Why an array of objects?
    Because the number of skill entries is dynamic.

    Why not useState([])?
    Because our requirement is to display at least
    one empty skill entry initially.

    Initial approach:

    const [formData, setFormData] = useState([
      {
        id: 1,
        skill: "",
        experience: "",
      },
    ]);

    Optimized approach:
    Reuse initialFormData for initialization and reset.
  */

  const [formData, setFormData] = useState(initialFormData);

  /*
    STEP 2: VALIDATION ERROR STATE

    Initially, we had no validation.

    We introduced an object to store errors against
    the unique ID of each skill entry.

    Example:

    {
      1: {
        skill: "Skill name is required.",
        experience: "Experience is required."
      },
      2: {
        experience: "Experience cannot be negative."
      }
    }

    Why use IDs instead of array indexes?
    Because indexes change when entries are removed,
    whereas unique IDs remain stable.
  */

  const [errors, setErrors] = useState({});

  /*
    STEP 3: VALIDATION FUNCTION

    INITIAL APPROACH:

    const validateForm = () => {
      const newErrors = {};

      formData.forEach((data) => {
        // Validate each entry
      });

      setErrors(newErrors);

      return Object.keys(newErrors).length === 0;
    };

    PROBLEM:
    Reading formData immediately after setFormData()
    may return the previous state snapshot.

    FOLLOW-UP 3: REAL-TIME VALIDATION

    Instead of directly accessing formData,
    accept the latest array as a parameter.

    validateForm(updatedFormData);

    This allows the same function to be reused during:
    - Editing an entry
    - Removing an entry
    - Submitting the form
  */

  const validateForm = (entries) => {
    // Fresh errors object for every validation
    // This automatically removes outdated errors.
    const newErrors = {};

    /*
      FOLLOW-UP 6: OPTIMIZE DUPLICATE VALIDATION

      INITIAL APPROACH:

      Inside entries.forEach(), we used:

      const isDuplicate = entries.some(
        (item) =>
          item.id !== data.id &&
          item.skill.trim().toLowerCase() ===
            data.skill.trim().toLowerCase()
      );

      if (
        data.skill.trim() &&
        !fieldErrors.skill &&
        isDuplicate
      ) {
        fieldErrors.skill =
          "Duplicate skills are not allowed.";
      }

      WHY item.id !== data.id?
      To prevent comparing an entry with itself.

      PROBLEM:
      forEach() + some() creates nested iteration.

      Worst-case time complexity: O(n²)

      OPTIMIZED APPROACH:
      Use a Map to count skill frequencies.

      First iteration: Count occurrences.
      Second iteration: Validate entries.

      Expected time complexity: O(n)
      Auxiliary space complexity: O(n)

      A Map is useful because we need the frequency
      of every skill, not just unique values.
    */

    const skillCounts = new Map();

    // First iteration: Count skill occurrences
    entries.forEach((data) => {
      /*
        Normalize the skill name.

        "React"   -> "react"
        "react"   -> "react"
        " React " -> "react"

        This prevents case-sensitive and
        whitespace-related duplicate issues.
      */

      const normalizedSkill = data.skill.trim().toLowerCase();

      // Ignore empty skill names during frequency counting
      if (normalizedSkill) {
        /*
          If the skill does not exist in the Map,
          get() returns undefined.

          undefined || 0 = 0

          First React:
          (undefined || 0) + 1 = 1

          Second React:
          (1 || 0) + 1 = 2

          Example Map:

          {
            "react" => 2,
            "javascript" => 1,
            "node.js" => 1
          }
        */

        skillCounts.set(
          normalizedSkill,
          (skillCounts.get(normalizedSkill) || 0) + 1
        );
      }
    });

    // Second iteration: Validate individual entries
    entries.forEach((data) => {
      // Separate error object for each entry
      const fieldErrors = {};

      /*
        Store reusable calculated values.

        Instead of repeatedly calling trim(),
        toLowerCase() and Number(), calculate them once
        within this validation iteration.
      */

      const trimmedSkill = data.skill.trim();
      const normalizedSkill = trimmedSkill.toLowerCase();
      const experience = Number(data.experience);

      // ---------------------------------------
      // SKILL NAME VALIDATION
      // ---------------------------------------

      // Empty or whitespace-only skill name
      if (!trimmedSkill) {
        fieldErrors.skill = "Skill name is required.";
      }

      // Minimum two characters
      else if (trimmedSkill.length < 2) {
        fieldErrors.skill =
          "Skill name must contain at least 2 characters.";
      }

      /*
        OPTIMIZED DUPLICATE VALIDATION

        Previously, we used entries.some() here.

        Now, if the frequency of a normalized skill
        is greater than 1, it is a duplicate.

        This also displays errors on both duplicate
        entries instead of only the later occurrence.
      */

      else if (skillCounts.get(normalizedSkill) > 1) {
        fieldErrors.skill =
          "Duplicate skills are not allowed.";
      }

      // ---------------------------------------
      // EXPERIENCE VALIDATION
      // ---------------------------------------

      /*
        IMPORTANT REVISION:

        Even input type="number" returns a string
        through e.target.value.

        Number("") returns 0.

        Therefore, check whether the input is empty
        before checking the converted numeric value.

        Zero years of experience is valid.
      */

      if (data.experience.trim() === "") {
        fieldErrors.experience = "Experience is required.";
      }

      // Check whether the converted value is a finite number
      else if (!Number.isFinite(experience)) {
        fieldErrors.experience = "Enter a valid number.";
      }

      // Minimum experience boundary
      else if (experience < 0) {
        fieldErrors.experience =
          "Experience cannot be negative.";
      }

      // Maximum experience boundary
      else if (experience > 50) {
        fieldErrors.experience =
          "Experience cannot exceed 50 years.";
      }

      /*
        Store errors only when an entry contains errors.

        Why?

        If we store empty objects for valid entries,
        Object.keys(newErrors).length will not correctly
        indicate whether the entire form is valid.

        Valid form:
        {}

        Invalid form:
        {
          1: { skill: "Skill name is required." }
        }
      */

      if (Object.keys(fieldErrors).length > 0) {
        newErrors[data.id] = fieldErrors;
      }
    });

    // Replace previous errors with freshly calculated errors
    setErrors(newErrors);

    /*
      Return validation status.

      No errors:
      Object.keys({}).length === 0 -> true

      Errors exist:
      Object.keys(newErrors).length === 0 -> false

      IMPORTANT:
      Check newErrors instead of errors state because
      setErrors() does not immediately update the
      current render's state snapshot.
    */

    return Object.keys(newErrors).length === 0;
  };

  /*
    STEP 4: UPDATE A PARTICULAR ENTRY

    INITIAL APPROACH:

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

    WHY map()?
    Because we want to transform one object
    while preserving the remaining objects.

    MY COMMON MISTAKES:

    1. Using object spread directly on array state:

       setFormData((prev) => ({
         ...prev,
         [name]: value
       }));

       Incorrect because formData is an array.

    2. Writing if inside an object literal:

       prev.map((data) => ({
         if (...) {}
       }));

       Incorrect JavaScript syntax.

    3. Comparing data.id === e.id.

       Correct: data.id === id

    4. Forgetting to return the unchanged object.

       This produces undefined elements in the array.

    5. Forgetting return inside arrow function blocks.
  */

  const handleChange = (e, id) => {
    /*
      name identifies which property to update.

      name = "skill"
      value = "React"

      [name]: value becomes skill: "React"

      This is called a computed property name.
    */

    const { name, value } = e.target;

    /*
      FOLLOW-UP 3: REAL-TIME VALIDATION

      Previously, we directly updated state using
      a functional updater.

      Now, calculate the updated array separately
      so that both setFormData() and validateForm()
      receive the same updated data.
    */

    const updatedFormData = formData.map((data) => {
      if (data.id === id) {
        // Create a new object for the matching entry
        return {
          ...data,
          [name]: value,
        };
      } else {
        // Preserve all other entries
        return data;
      }
    });

    // Update the form state
    setFormData(updatedFormData);

    /*
      FOLLOW-UP 1: CLEAR ERRORS WHEN EDITING

      Previously, we added the following logic:

      setErrors((prev) => {
        if (!prev[id]?.[name]) {
          return prev;
        }

        return {
          ...prev,
          [id]: {
            ...prev[id],
            [name]: "",
          },
        };
      });

      Understanding the two spread operators:

      ...prev:
      Preserve errors belonging to other entries.

      ...prev[id]:
      Preserve other field errors within this entry.

      [name]: "":
      Clear only the edited field's error.

      PROBLEM:
      Clearing an error does not mean the new value
      is valid.

      Example:
      Changing experience from -5 to -3 would clear
      the error even though -3 is still invalid.

      Another problem:
      Correcting one duplicate skill may require
      clearing errors on multiple entries.

      FINAL OPTIMIZATION:
      Remove the manual setErrors() logic and
      revalidate the entire updated array.
    */

    validateForm(updatedFormData);

    /*
      WHY NOT THIS?

      setFormData(updatedFormData);
      validateForm(formData);

      Because formData still represents the current
      render's state snapshot.

      Always pass updatedFormData to validation here.
    */
  };

  /*
    STEP 5: REMOVE A PARTICULAR ENTRY

    INITIAL APPROACH:

    const handleRemove = (id) => {
      setFormData((prev) =>
        prev.filter((data) => data.id !== id)
      );
    };

    WHY filter()?
    Because it creates a new array containing
    only the entries that satisfy the condition.

    data.id !== id means:
    Keep every entry except the selected one.

    MY COMMON MISTAKE:

    setFormData((prev) => {
      prev.filter((data) => data.id !== id);
    });

    Missing return causes state to become undefined.

    Correct:

    setFormData((prev) => {
      return prev.filter((data) => data.id !== id);
    });
  */

  const handleRemove = (id) => {
    /*
      MINIMUM ENTRY REQUIREMENT

      Initially, users could remove every entry.

      We introduced a guard clause to maintain
      at least one skill entry.

      The button is also disabled in the UI,
      but the handler still checks the condition.
    */

    if (formData.length <= 1) {
      return;
    }

    /*
      FOLLOW-UP 3: REAL-TIME VALIDATION

      Calculate the updated array separately so
      we can validate the remaining entries.
    */

    const updatedFormData = formData.filter(
      (data) => data.id !== id
    );

    // Update form state
    setFormData(updatedFormData);

    /*
      FOLLOW-UP 2: REMOVE DELETED ENTRY ERRORS

      Previously, removing an entry did not remove
      its associated validation errors.

      We introduced:

      setErrors((prev) => {
        const updatedErrors = { ...prev };

        delete updatedErrors[id];

        return updatedErrors;
      });

      WHY create a copy?
      Because directly deleting prev[id] would
      mutate existing React state.

      Alternative using object destructuring:

      setErrors((prev) => {
        const {
          [id]: removedError,
          ...remainingErrors
        } = prev;

        return remainingErrors;
      });

      PROBLEM:
      Removing a duplicate entry may also make
      another entry valid.

      Manually deleting one error object will not
      recalculate errors belonging to other entries.

      FINAL OPTIMIZATION:
      Revalidate the entire remaining array.

      This automatically:
      1. Removes errors belonging to deleted entries.
      2. Recalculates duplicate skill errors.
      3. Preserves errors that are still valid.
    */

    validateForm(updatedFormData);
  };

  /*
    STEP 6: ADD A NEW SKILL ENTRY

    INITIAL APPROACH:

    const handleAddSkill = () => {
      const newData = {
        id: formData.length + 1,
        skill: "",
        experience: "",
      };

      setFormData((prev) => [...prev, newData]);
    };

    PROBLEM WITH length + 1:

    Initial IDs:
    [1, 2, 3]

    Remove ID 2:
    [1, 3]

    Next ID = length + 1 = 3

    Result:
    [1, 3, 3]

    Duplicate IDs cause incorrect updates,
    incorrect removal and React key problems.

    SOLUTION:
    Use crypto.randomUUID() to generate a stable,
    practically unique ID.

    Remember:
    Unique IDs identify entries.
    They do not prevent duplicate skill names.
  */

  const handleAddSkill = () => {
    /*
      FOLLOW-UP 4: MAXIMUM ENTRY LIMIT

      Initially, there was no maximum limit.

      Add a guard clause to prevent adding more
      than five skill entries.
    */

    if (formData.length >= MAX_SKILLS) {
      return;
    }

    // Create a new empty skill entry
    const newData = {
      id: crypto.randomUUID(),
      skill: "",
      experience: "",
    };

    /*
      WHY spread operator?

      [...prev, newData]

      Creates a new array containing:
      1. All existing entries.
      2. The newly created entry.

      Do not use prev.push(newData), because
      push() directly mutates the existing array.
    */

    setFormData((prev) => {
      /*
        Defensive condition using the latest
        pending state.

        Useful when multiple state updates
        are queued together.
      */

      if (prev.length >= MAX_SKILLS) {
        return prev;
      }

      return [...prev, newData];
    });

    /*
      DESIGN DECISION:

      We intentionally do not immediately validate
      a newly added empty entry.

      Otherwise, clicking Add Skill would immediately
      display required-field errors before the user
      has started typing.

      It will be validated during the next edit,
      removal or form submission.
    */
  };

  /*
    STEP 7: FORM SUBMISSION

    INITIAL APPROACH:

    const handleSubmit = (e) => {
      e.preventDefault();

      console.log(
        "Form submitted successfully",
        formData
      );
    };

    PROBLEM:
    Invalid or empty values could be submitted.

    SECOND APPROACH:

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    FINAL APPROACH:
    Pass formData to validateForm() and reset
    the form only after successful submission.
  */

  const handleSubmit = (e) => {
    // Prevent the browser's default form submission
    e.preventDefault();

    // Validate the entire form
    const isValid = validateForm(formData);

    /*
      Guard clause:

      If validation fails, stop execution.

      This ensures invalid submissions do not
      reset the form or remove user-entered values.
    */

    if (!isValid) {
      console.log("Form contains validation errors.");
      return;
    }

    // Simulate successful form submission
    console.log("Form submitted successfully", formData);

    /*
      FOLLOW-UP 5: RESET FORM

      Initially, submitted values remained visible.

      Reset to initialFormData instead of [] because
      at least one empty skill entry must remain.

      In a real application, reset only after
      the backend confirms successful submission.
    */

    setFormData(initialFormData);

    // Explicitly clear all validation errors
    setErrors({});

    /*
      Note:
      Successful validation already sets errors to {}.
      This additional update makes the reset explicit.
    */
  };

  /*
    STEP 8: RENDER THE UI

    INITIAL APPROACH:

    All the JSX for each skill entry was directly
    inside formData.map().

    Example:

    {formData.map((data, index) => {
      return (
        <div key={data.id}>
          <h4>Skill {index + 1}</h4>

          <input
            name="skill"
            value={data.skill}
            onChange={(e) =>
              handleChange(e, data.id)
            }
          />

          <input
            name="experience"
            value={data.experience}
            onChange={(e) =>
              handleChange(e, data.id)
            }
          />

          <button
            type="button"
            onClick={() => handleRemove(data.id)}
          >
            Remove
          </button>
        </div>
      );
    })}

    PROBLEM:
    As validation and other features were added,
    App.jsx became increasingly difficult to read.

    FOLLOW-UP 7: COMPONENT EXTRACTION

    Move the JSX into a reusable SkillEntry component.

    App.jsx:
    - Owns formData and errors.
    - Handles validation.
    - Handles add, update, remove and submit.

    SkillEntry.jsx:
    - Receives data through props.
    - Renders individual inputs and errors.
    - Calls parent event handlers.

    This demonstrates:
    - Component composition
    - Lifting state up
    - Separation of concerns
    - Single source of truth
  */

  return (
    <div className="container">
      <h3>Dynamic Form</h3>

      {/*
        FOLLOW-UP 4: DISPLAY SKILL COUNT

        formData.length is a derived value.

        No need to create a separate count state
        because the count can be calculated directly
        from the existing array.
      */}

      <p className="skill-count">
        {formData.length} / {MAX_SKILLS} Skills
      </p>

      {/*
        onSubmit handles form submission.

        noValidate disables native browser validation
        so that our custom validation can control
        the displayed error messages.
      */}

      <form onSubmit={handleSubmit} noValidate>

        {/*
          FOLLOW-UP 7: REUSABLE COMPONENT

          Render one SkillEntry for every object.

          key:
          Stable identity used internally by React.

          data:
          Individual skill object.

          index:
          Used only for displaying the skill number.

          errors:
          Errors belonging to this particular entry.

          onChange and onRemove:
          Parent callback functions.

          disableRemove:
          Prevent removing the last remaining entry.

          IMPORTANT:
          key is not available as a normal prop
          inside the child component.
        */}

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

        {/* Display a message when maximum limit is reached */}

        {formData.length >= MAX_SKILLS && (
          <p className="limit-message">
            Maximum of {MAX_SKILLS} skills reached.
          </p>
        )}

        <div className="form-actions">

          {/*
            IMPORTANT:

            Buttons inside a form default to submit.

            Therefore, Add Skill and Remove buttons
            must explicitly use type="button".

            Also remember:

            onClick={handleAddSkill}
            Passes the function reference.

            onClick={handleAddSkill()}
            Executes the function during rendering.
          */}

          <button
            type="button"
            onClick={handleAddSkill}
            disabled={formData.length >= MAX_SKILLS}
          >
            + Add Skill
          </button>

          {/* Only this button should submit the form */}

          <button type="submit">
            Submit
          </button>

        </div>
      </form>
    </div>
  );
}

export default App;
