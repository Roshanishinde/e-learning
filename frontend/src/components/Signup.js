import React from 'react';
import './Login.css';

function Signup() {
  return (
    <div className="login-wrapper d-flex align-items-center justify-content-center">
      <div className="login-box shadow p-4 rounded bg-white">
        <h3 className="text-center mb-4">Create Account</h3>
        <form>
          <div className="mb-3">
            <label>Full Name</label>
            <input type="text" className="form-control" required />
          </div> 
          <div className="mb-3">
            <label>Email address</label>
            <input type="email" className="form-control" required />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" required />
          </div> 
          <button className="btn btn-success w-100">Sign Up</button>
          <div className="mt-3 text-center">
            <small>Already have an account? <a href="/login">Login</a></small>
          </div>
        </form>
      </div>
    </div> 
  );
}

export default Signup;