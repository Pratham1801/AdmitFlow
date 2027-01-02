
import { useState } from 'react';
import StaffVerification from './StaffVerification';

function StaffLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [staffAuth, setStaffAuth] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');

    const credentials = 'Basic ' + btoa(`${username}:${password}`);

    try {
      const response = await fetch(
        'http://localhost:8080/api/v1/staff/auth-check',
        {
          method: 'GET',
          headers: {
            Authorization: credentials
          }
        }
      );

      if (response.status === 401 || response.status === 403) {
        setError('Invalid staff username or password.');
        return;
      }

      if (!response.ok) {
        throw new Error('Unable to verify staff login.');
      }

      setStaffAuth(credentials);
    } catch (err) {
      setError(err.message);
    }
  };

  if (staffAuth) {
    return (
      <div>
        <button onClick={() => setStaffAuth('')}>
          Staff Logout
        </button>
        <StaffVerification staffAuth={staffAuth} />
      </div>
    );
  }

  return (
    <div className="staff-verification">
      <h2>Staff Login</h2>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default StaffLogin;
