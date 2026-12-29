export function checkEmail(email, showMessage) {
  if (!email.includes('@')) {
    showMessage('Please enter a valid email address.', 'red');
    return false;
  }
  return true;
}

export function checkMinLength(password, showMessage, minLength = 8) {
  if (password.length < minLength) {
    showMessage(`Password must be at least ${minLength} characters long.`, 'red');
    return false;
  }
  return true;
}

export function checkCapitalLetter(password, showMessage) {
  if (!/[A-Z]/.test(password)) {
    showMessage('Password must contain at least one capital letter.', 'red');
    return false;
  }
  return true;
}

export function checkNumber(password, showMessage) {
  if (!/[0-9]/.test(password)) {
    showMessage('Password must contain at least one number.', 'red');
    return false;
  }
  return true;
}

export function checkSpecialChar(password, showMessage) {
  if (!/[^A-Za-z0-9]/.test(password)) {
    showMessage('Password must contain at least one special character.', 'red');
    return false;
  }
  return true;
}

export function checkContinuousNum(password, showMessage) {
  const numbers = '0123456789';
  const reverseNumbers = '9876543210';

  for (let i = 0; i < password.length - 2; i++) {
    const chunk = password.slice(i, i + 3);
    if (numbers.includes(chunk) || reverseNumbers.includes(chunk)) {
      showMessage('Password must not contain 3 continuous numbers (e.g., 123, 321).', 'red');
      return false;
    }
  }
  return true;
}

export function checkContinuousLetters(password, showMessage) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const reverseAlphabet = 'zyxwvutsrqponmlkjihgfedcba';
  const lower = password.toLowerCase();

  for (let i = 0; i < lower.length - 2; i++) {
    const chunk = lower.slice(i, i + 3);
    if (alphabet.includes(chunk) || reverseAlphabet.includes(chunk)) {
      showMessage('Password must not contain 3 continuous letters (e.g., abc, cba).', 'red');
      return false;
    }
  }
  return true;
}