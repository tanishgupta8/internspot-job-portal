import React, { useEffect } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min.js";

export default function Signup() {
  useEffect(() => {
    NET({
      el: ".net",
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x00bfff,
      backgroundColor: 0x0,
    });
  }, []);

  return (
    <div>
      <form className="form" action="/signup" method="POST">
        <h2><p className="title">Sign Up</p></h2>
        <p className="message">Signup now and get full access to our app.</p>

        <div className="form-control">
          <input name="username" type="text" required />
          <label>Username</label>
        </div>

        <div className="form-control">
          <input name="phone" type="number" required />
          <label>Phone Number</label>
        </div>

        <div className="form-control">
          <input name="dob" type="date" required />
          <label>Date of Birth</label>
        </div>

        <label className="gender-label">Gender:
          <div className="radio-container">
            <label className="radio-button">
              <input id="male" name="gender" value="male" type="radio" required />
              <span className="radio-label">Male</span>
            </label>

            <label className="radio-button">
              <input id="female" name="gender" value="female" type="radio" />
              <span className="radio-label">Female</span>
            </label>

            <label className="radio-button">
              <input id="other" name="gender" value="other" type="radio" />
              <span className="radio-label">Other</span>
            </label>
          </div>
        </label>

        <div className="form-control">
          <input name="email" type="email" required />
          <label>Email</label>
        </div>

        <div className="form-control">
          <input name="password" type="password" required />
          <label>Password</label>
        </div>

        <div className="form-control">
          <input name="confirm_password" type="password" required />
          <label>Confirm Password</label>
        </div>

        <div className="flex">
          <div className="form-control">
            <input name="street" type="text" required />
            <label>Street Address</label>
          </div>
          <div className="form-control">
            <input name="city" type="text" required />
            <label>City</label>
          </div>
        </div>

        <div className="form-control">
          <input name="state" type="text" required />
          <label>State</label>
        </div>

        <div className="form-control">
          <input name="country" type="text" required />
          <label>Country</label>
        </div>

        <label className="gender-label">Register As:
          <div className="radio-container">
            <label className="radio-button">
              <input id="employer" name="role" value="employer" type="radio" required />
              <span className="radio-label">Employer</span>
            </label>

            <label className="radio-button">
              <input id="jobseeker" name="role" value="jobseeker" type="radio" />
              <span className="radio-label">Job Seeker</span>
            </label>
          </div>
        </label>

        <button type="submit" className="btn">Sign Up</button>
        <p className="signin">
          Already have an account? <a href="/login" className="signin-link">Sign in</a>
        </p>
      </form>

      <div className="net"></div>
    </div>
  );
}
