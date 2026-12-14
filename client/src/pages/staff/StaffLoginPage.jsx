// Split-screen staff sign-in. Preserves all redirect, autocomplete, Enter
// submission, 401 messaging, and expired-session notice behaviour.
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { useAuth } from '../../context/AuthContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import Photo from '../../components/Photo';
import { BrandMark, Moonstone } from '../../components/ornaments/Ornaments';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import Eyebrow from '../../components/ui/Eyebrow';
import Field from '../../components/ui/Field';
import IconButton from '../../components/ui/IconButton';
import { IconEye, IconEyeOff } from '../../components/ui/icons';
import './StaffLoginPage.css';

export default function StaffLoginPage() {
  useDocumentTitle(`Staff sign in · ${HOTEL_NAME}`);
  const { login, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || '/staff';
  const sessionNotice = Boolean(location.state?.from || location.state?.reason === 'expired');

  useEffect(() => {
    if (status === 'authenticated') {
      navigate(destination, { replace: true });
    }
  }, [status, destination, navigate]);

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!values.email.trim() || !values.password) {
      setError('Enter your email and password.');
      return;
    }

    setSubmitting(true);

    try {
      await login(values.email.trim(), values.password);
      navigate(destination, { replace: true });
    } catch (err) {
      if (err?.status === 401) {
        setError('Invalid email or password');
      } else {
        setError(err.message || 'Sign in failed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="staff-login">
      <div className="staff-login__shell">
        <aside className="staff-login__visual" aria-label={HOTEL_NAME}>
          <div className="staff-login__visual-media" aria-hidden="true">
            <Photo
              name="about"
              alt=""
              ratio="4/3"
              variant="tea-hills"
              className="staff-login__photo"
            />
          </div>
          <div className="staff-login__scrim" aria-hidden="true" />
          <div className="staff-login__visual-body">
            <div className="staff-login__brand-row">
              <BrandMark size={30} />
              <span>{HOTEL_NAME}</span>
            </div>
            <h2 className="staff-login__visual-title">
              Welcome back, <em>team</em>
            </h2>
            <Moonstone size={84} />
          </div>
        </aside>

        <section className="staff-login__panel" aria-labelledby="staff-login-title">
          <div className="staff-login__mobile-brand">
            <BrandMark size={26} />
            <span>{HOTEL_NAME}</span>
          </div>

          <header className="staff-login__header">
            <Eyebrow>Staff portal</Eyebrow>
            <h1 className="staff-login__title" id="staff-login-title">
              Staff sign in
            </h1>
            <p className="staff-login__note">
              For receptionists and administrators. Guests do not need an account.{' '}
              <Link to="/rooms">Book a room</Link>
            </p>
          </header>

          {sessionNotice && !error ? (
            <Alert tone="warning" title="Your session expired">
              Sign in again to continue to the staff portal.
            </Alert>
          ) : null}

          {error ? (
            <Alert tone="error" title="Could not sign in">
              {error}
            </Alert>
          ) : null}

          <form className="staff-login__form" onSubmit={handleSubmit} noValidate>
            <Field label="Email" required>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="email"
                  name="email"
                  autoComplete="username"
                  value={values.email}
                  onChange={update('email')}
                  placeholder="staff@example.com"
                />
              )}
            </Field>

            <Field label="Password" required>
              {(props) => (
                <div className="input-wrap input-wrap--trailing">
                  <input
                    {...props}
                    className="input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    value={values.password}
                    onChange={update('password')}
                  />
                  <span className="input-wrap__trailing">
                    <IconButton
                      label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((current) => !current)}
                    >
                      {showPassword ? <IconEyeOff /> : <IconEye />}
                    </IconButton>
                  </span>
                </div>
              )}
            </Field>

            <Button type="submit" size="lg" fullWidth loading={submitting}>
              Sign in
            </Button>
          </form>

          <p className="staff-login__footer">
            <Link to="/">Return to the public site</Link>
            <Link to="/rooms">Book a room</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
