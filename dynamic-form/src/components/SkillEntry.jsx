
/*
  FOLLOW-UP 7: REUSABLE SKILL ENTRY COMPONENT

  Initially, this entire JSX was inside App.jsx.

  We extracted it into a separate component to
  improve readability and maintainability.

  WHY NO useState() HERE?

  Because App.jsx already maintains the complete
  formData and errors state.

  If every SkillEntry maintained its own state,
  coordinating duplicate validation and form
  submission would become more complicated.

  Therefore, App.jsx remains the single source
  of truth.

  SkillEntry receives values and event handlers
  through props.
*/

function SkillEntry({
  data,
  index,
  errors,
  onChange,
  onRemove,
  disableRemove,
}) {
  return (
    <div className="skill-entry">

      {/*
        Array indexes start from 0.

        index + 1 is used only for displaying
        human-readable skill numbers.

        Never use this index as the unique identity
        for updating or removing dynamic entries.
      */}

      <h4>Skill {index + 1}</h4>

      {/* ----------------------------------
          SKILL NAME INPUT
      ---------------------------------- */}

      <label>
        Skill Name

        {/*
          Controlled input:

          value comes from parent state.

          onChange calls the parent's handler.

          name="skill" identifies which property
          should be updated.

          data.id identifies which object
          should be updated.

          e.target.value provides the new value.

          Together:

          Which entry? -> data.id
          Which field? -> e.target.name
          New value?   -> e.target.value
        */}

        <input
          type="text"
          name="skill"
          placeholder="Enter your skill"
          value={data.skill}
          onChange={(e) => onChange(e, data.id)}
        />
      </label>

      {/*
        Initially, inside App.jsx, we used:

        errors[data.id]?.skill

        Now, App.jsx passes only the errors
        belonging to this particular entry.

        errors={errors[data.id]}

        Therefore, we only need:

        errors?.skill

        Optional chaining prevents an error
        when the errors prop is undefined.

        Conditional rendering using && displays
        the message only when an error exists.
      */}

      {errors?.skill && (
        <p className="error">
          {errors.skill}
        </p>
      )}

      {/* ----------------------------------
          EXPERIENCE INPUT
      ---------------------------------- */}

      <label>
        Years of Experience

        {/*
          Although type="number" is used,
          e.target.value still returns a string.

          We keep the input value as a string
          and convert it to a number during validation.

          The same parent onChange handler is used
          for both skill and experience.

          Computed property names allow us to
          update the correct field dynamically.
        */}

        <input
          type="number"
          name="experience"
          placeholder="Enter years of experience"
          value={data.experience}
          onChange={(e) => onChange(e, data.id)}
        />
      </label>

      {/* Display experience validation error */}

      {errors?.experience && (
        <p className="error">
          {errors.experience}
        </p>
      )}

      {/* ----------------------------------
          REMOVE BUTTON
      ---------------------------------- */}

      {/*
        Why use an arrow function?

        onClick={() => onRemove(data.id)}

        Because we need to pass the selected ID
        when the user clicks the button.

        Incorrect:

        onClick={onRemove(data.id)}

        This immediately executes the function
        during rendering.

        disableRemove comes from the parent.

        The parent knows how many total entries exist,
        so it decides whether removal is allowed.
      */}

      <button
        type="button"
        onClick={() => onRemove(data.id)}
        disabled={disableRemove}
      >
        Remove
      </button>

    </div>
  );
}

export default SkillEntry;
