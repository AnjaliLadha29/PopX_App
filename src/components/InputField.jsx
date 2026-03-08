export default function InputField({ label, type="text", value, onChange, placeholder, required }) {

  return (

    <div className="input-group">

      <label>
        {label}{required && <span className="required">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />

    </div>

  );
}