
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

      <h4>Skill {index + 1}</h4>

      <label>
        Skill Name
        <input
          type="text"
          name="skill"
          placeholder="Enter your skill"
          value={data.skill}
          onChange={(e) => onChange(e, data.id)}
        />
      </label>

      {errors?.skill && (
        <p className="error">
          {errors.skill}
        </p>
      )}

      <label>
        Years of Experience
        <input
          type="number"
          name="experience"
          placeholder="Enter years of experience"
          value={data.experience}
          onChange={(e) => onChange(e, data.id)}
        />
      </label>

      {errors?.experience && (
        <p className="error">
          {errors.experience}
        </p>
      )}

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
