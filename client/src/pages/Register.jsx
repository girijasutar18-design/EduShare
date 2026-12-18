
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    academicStream: "",
    course: "",
    currentSemester: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/register", {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        academicStream: formData.academicStream,
        course: formData.course,
        currentSemester: formData.currentSemester,
      });

      setMessage(response.data.message);

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        academicStream: "",
        course: "",
        currentSemester: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-brand">
        <span className="auth-logo">Edu<span>Share</span></span>
        <span className="auth-tagline">Learn. Explore. Achieve. Repeat.</span>
      </Link>

      <div className="auth-card register-card">
        <p className="welcome-tag">JOIN THE LEARNING COMMUNITY</p>
        <h1 className="auth-heading">Create Account</h1>
        <p>Start your learning journey with EduShare.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="auth-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label className="auth-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label className="auth-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength="8"
              required
            />
          </div>

          <div className="form-group">
            <label className="auth-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          </div>

          <div className="form-group">
            <label className="auth-label">Academic Stream</label>
            <select
              name="academicStream"
              value={formData.academicStream}
              onChange={handleChange}
              required
            >
              <option value="">Select your stream</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts & Humanities">Arts & Humanities</option>
              <option value="Engineering & Technology">Engineering & Technology</option>
              <option value="Management">Management</option>
              <option value="Medical & Allied Sciences">Medical & Allied Sciences</option>
            </select>
          </div>

          <div className="form-group">
            <label className="auth-label">Course / Degree</label>
            <input
              type="text"
              name="course"
              value={formData.course}
              onChange={handleChange}
              placeholder="e.g. B.Sc. Computer Science"
              required
            />
          </div>

          <div className="form-group">
            <label className="auth-label">Current Year / Semester</label>
            <input
              type="text"
              name="currentSemester"
              value={formData.currentSemester}
              onChange={handleChange}
              placeholder="e.g. Semester 1"
              required
            />
          </div>

          {message && <p role="status">{message}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>

      <p className="auth-footer">© 2026 EduShare</p>
    </div>
  );
}

export default Register;
