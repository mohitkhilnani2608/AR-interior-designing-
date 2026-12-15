import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, signIn } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Homeowner');
  const [errors, setErrors] = useState({});

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    signIn({ name, email, role });
    setName('');
    setEmail('');
    setErrors({});
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className="modal" style={{ maxWidth: 460 }}>
        <div className="modal__header">
          <div>
            <span className="t-label">Local Workspace Profile</span>
            <h2 id="auth-modal-title" className="t-h3" style={{ marginTop: 4 }}>
              Sign in to DesignLens
            </h2>
          </div>
          <button
            type="button"
            className="modal__close"
            onClick={() => setAuthModalOpen(false)}
            aria-label="Close sign in dialog"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--t-small)', marginBottom: 20 }}>
          Your projects and saved collections persist locally in this browser. Signing in binds your
          name and design role to this workspace.
        </p>

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="field">
            <label htmlFor="auth-name" className="field__label">
              Full name
            </label>
            <input
              id="auth-name"
              type="text"
              className="input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((p) => ({ ...p, name: undefined }));
              }}
              placeholder="Aarav Mehta"
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="auth-email" className="field__label">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              className="input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder="aarav@studio.example"
            />
            {errors.email && <span className="field__error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="auth-role" className="field__label">
              Workspace role
            </label>
            <select
              id="auth-role"
              className="select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Homeowner">Homeowner</option>
              <option value="Interior Designer">Interior Designer</option>
              <option value="Architect">Architect</option>
            </select>
          </div>

          <div className="btn-row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setAuthModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Continue to Workspace
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
