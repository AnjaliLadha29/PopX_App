import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes"
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {

    const { name, phone, email, password, company } = form;
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      alert("Full Name Is Required");
      return;
    }

    if (!phone.trim()) {
      alert("Phone Number Is Required");
      return;
    }

    if (!phoneRegex.test(phone)) {
      alert("Phone Number Must Be 10 Digits Starting With 6, 7, 8, or 9");
      return;
    }

    if (!email.trim()) {
      alert("Email Address Is Required");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Please Enter A Valid Email Address");
      return;
    }

    if (!password.trim()) {
      alert("Password Is Required");
      return;
    }

    if (password.length < 6) {
      alert("Password Must Be At Least 6 Characters Long");
      return;
    }

    navigate("/account");

  };

  return (

    <div className="container">

      <h2>Create your PopX account</h2>

      <InputField
        label="Full Name"
        required
        value={form.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />

      <InputField
        label="Phone number"
        required
        type="tel"
        value={form.phone}
        onChange={(e) => handleChange("phone", e.target.value)}
      />

      <InputField
        label="Email address"
        required
        type="email"
        value={form.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />

      <InputField
        label="Password"
        required
        type="password"
        value={form.password}
        onChange={(e) => handleChange("password", e.target.value)}
      />

      <InputField
        label="Company name"
        value={form.company}
        onChange={(e) => handleChange("company", e.target.value)}
      />

      <div className="radio">

        <label>Are you an Agency?</label>

        <input
          type="radio"
          checked={form.agency === "yes"}
          onChange={() => handleChange("agency", "yes")}
        />
        Yes

        <input
          type="radio"
          checked={form.agency === "no"}
          onChange={() => handleChange("agency", "no")}
        />
        No

      </div>

      <Button onClick={handleSubmit}>
        Create Account
      </Button>

    </div>

  );
}