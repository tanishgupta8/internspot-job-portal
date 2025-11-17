import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch("/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      credentials: "include",
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.ok) window.location.href = data.redirect;
    else setErr(data.error || "Login failed");
  }

  return (
    <div className="login-box">
      <p>Login</p>

      <form onSubmit={handleLogin}>
        <div className="user-box">
          <input
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <label>Email</label>
        </div>

        <div className="user-box">
          <input
            required
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <label>Password</label>
        </div>

        <button className="button" type="submit">
          <div className="blob1"></div>
          <div className="blob2"></div>
          <div className="inner">Submit</div>
        </button>

        {err && <p style={{ color: "red" }}>{err}</p>}
      </form>

      <p>
        Dont have an account? <a href="/signup" className="a2">Sign up</a>
      </p>
    </div>
  );
}
