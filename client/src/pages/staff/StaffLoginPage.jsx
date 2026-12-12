// Staff sign-in. On success the user returns to the page that redirected them
// here (location.state.from), otherwise to the staff dashboard.
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import Button from '../../components/ui/Button';
import Field from '../../components/ui/Field';
import Spinner from '../../components/ui/Spinner';
import { IconShield } from '../../components/ui/icons';
import './StaffLoginPage.css';

export default function StaffLoginPage() {
  useDocumentTitle('Staff sign in · The Meridian Hotel');
  const { login, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || '/staff';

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
      setError(err.message || 'Sign in failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="staff-login">
      <div className="staff-login__panel">
        <div className="staff-login__brand">
          <span className="staff-login__mark" aria-hidden="true">
            <IconShield />
          </span>
          <div>
            <p className="eyebrow">Staff portal</p>
            <h1 className="staff-login__title">Sign in</h1>
          </div>
        </div>

        <p className="text-muted">
          Use the staff account issued to you by the hotel administrator.
        </p>

        {error ? (
          <p className="staff-login__error" role="alert">
            {error}
          </p>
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
                placeholder="you@meridian-hotel.example"
              />
            )}
          </Field>

          <Field label="Password" required>
            {(props) => (
              <input
                {...props}
                className="input"
                type="password"
                name="password"
                autoComplete="current-password"
                value={values.password}
                onChange={update('password')}
              />
            )}
          </Field>

          <Button type="submit" size="lg" fullWidth disabled={submitting}>
            {submitting ? <Spinner label="Signing in" /> : 'Sign in'}
          </Button>
        </form>

        <p className="staff-login__footer">
          <Link to="/">Return to the public site</Link>
        </p>
      </div>
    </main>
  );
}
