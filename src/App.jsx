import { useState } from 'react';
import './App.css';
import {
  checkEmail,
  checkMinLength,
  checkCapitalLetter,
  checkNumber,
  checkSpecialChar,
  checkContinuousNum,
  checkContinuousLetters,
} from './validators';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ text: '', color: '' });

  function showMessage(text, color) {
    setMessage({ text, color });
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (
      checkEmail(trimmedEmail, showMessage) &&
      checkMinLength(trimmedPassword, showMessage) &&
      checkCapitalLetter(trimmedPassword, showMessage) &&
      checkNumber(trimmedPassword, showMessage) &&
      checkSpecialChar(trimmedPassword, showMessage) &&
      checkContinuousNum(trimmedPassword, showMessage) &&
      checkContinuousLetters(trimmedPassword, showMessage)
    ) {
      showMessage('Login successful!', 'green');
      return true;
    }

    return false;
  }

  return (
    <div className="login-card">
      <h1>Login</h1>

      <form onSubmit={handleFormSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">Email id:</label>
          <input
            type="email"
            id="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          <label htmlFor="showPassword">Show password</label>
        </div>

        <button type="submit" className="login-btn">
          Log In
        </button>
      </form>

      <p id="message" style={{ color: message.color }}>
        {message.text}
      </p>
    </div>
  );
}

export default App;