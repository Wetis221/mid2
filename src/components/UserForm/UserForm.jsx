import React, { useState, useContext } from "react";
import { UserContext } from "../../context/UserContext";
import "./UserForm.css"; 

export const UserForm = () => {
  const { addUser } = useContext(UserContext);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.firstName) newErrors.firstName = "First name is required";
    if (!form.lastName) newErrors.lastName = "Last name is required";
    if (!form.email.includes("@")) newErrors.email = "Email must include @";
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    addUser({ ...form, age: 0, image: "https://via.placeholder.com/150" });
    setForm({ firstName: "", lastName: "", email: "" });
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input
        className="user-form_input"
        name="firstName"
        value={form.firstName}
        onChange={handleChange}
        placeholder="First Name"
      />
      {errors.firstName && <span className="user-form_error">{errors.firstName}</span>}
      <input
        className="user-form_input"
        name="lastName"
        value={form.lastName}
        onChange={handleChange}
        placeholder="Last Name"
      />
      {errors.lastName && <span className="user-form_error">{errors.lastName}</span>}
      <input
        className="user-form_input"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
      />
      {errors.email && <span className="user-form_error">{errors.email}</span>}
      <button className="user-form_button" type="submit">Add User</button>
    </form>
  );
};