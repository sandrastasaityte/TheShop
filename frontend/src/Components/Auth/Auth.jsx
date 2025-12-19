import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import "../Auth/Auth.css"; // shared CSS

const Auth = () => {
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const toggleForm = () => {
    setError("");
    setEmail("");
    setPassword("");
    setConfirm("");
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (!isLogin && !confirm)) {
      setError("All fields are required");
      return;
    }

    if (!isLogin && password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    if (isLogin) {
      if (!login(email, password)) {
        setError("Invalid email or password");
        return;
      }
    } else {
      signup(email, password);
    }

    navigate("/"); // redirect after login/signup
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>{isLogin ? "Login" : "Create Account"}</h2>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label>Confirm Password:</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>
          )}

          <button type="submit" className="auth-btn">{isLogin ? "Login" : "Signup"}</button>
        </form>

        <p className="auth-link">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button className="toggle-btn" onClick={toggleForm}>
            {isLogin ? "Sign up here" : "Login here"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
