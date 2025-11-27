import React, { useState } from 'react'
import "./LoginForm.css";


function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!username || !password) {
      setError('Both fields are required.');
      return;
    }
    setError('');
    
    const users = 'admin';
    const pass = 'password';
    if (username === users && password === pass) {
      setSuccess(`Welcome, ${username}!`);
      setError('');
      console.log('Login successful');
    } else {
      setSuccess('');
      setError('Wrong username or password.');
      console.log('Login failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>HR Management<br/>System</h2>
        <form className='form-container' onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="error-text" style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          {success && <p className="success-text" style={{ color: 'green', textAlign: 'center' }}>{success}</p>}
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}

export default LoginForm

