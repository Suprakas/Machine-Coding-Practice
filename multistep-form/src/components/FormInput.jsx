function FormInput({
  label,
  type = "text",
  name,
  value,
  placeholder,
  onChange,
  error
}) {
  return (
    <label>
      {label}

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />

      {error && <span className="error">{error}</span>}
    </label>
  );
}

export default FormInput;