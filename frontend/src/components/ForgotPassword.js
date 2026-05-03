import React from 'react';
import './Login.css';

function ForgotPassword() {
  return (
    <div className="login-wrapper d-flex align-items-center justify-content-center">
      <div className="login-box shadow p-4 rounded bg-white">
        <h3 className="text-center mb-4">Reset Password</h3>
        <form>
          <div className="mb-3">
            <label>Email address</label>
            <input type="email" className="form-control" required />
          </div>
          <button className="btn btn-warning w-100">Send Reset Link</button>
          <div className="mt-3 text-center">
            <small>Back to <a href="/login">Login</a></small>
          </div>
        </form>
      </div>
    </div> 
  );
}

export default ForgotPassword;