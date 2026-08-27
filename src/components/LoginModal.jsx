import { useState } from "react";

export default function LoginModal({ onClose }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    alert(`Welcome back, ${email}! 🎬`);

    onClose();
  };

  return (
    <div
      className="login-overlay"
      onClick={onClose}
    >

      <div
        className="cine-login-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="login-close"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="login-logo">
          🎬
        </div>

        <h2>
          Welcome to CineFlix
        </h2>

        <p>
          Login to save your favorite movies.
        </p>

        <form onSubmit={handleLogin}>

          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button
            type="submit"
            className="login-submit"
          >
            Login →
          </button>

        </form>

        <p className="signup">
          Don't have an account?
          <span> Sign Up</span>
        </p>

      </div>

    </div>
  );
}