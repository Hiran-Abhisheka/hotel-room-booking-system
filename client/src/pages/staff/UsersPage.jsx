// Users management (admin only): list, search, filter, create, edit, delete.
// Renders initials avatars, staggered rows, Moonstone empty state, responsive
// labelled cards below 768px, and bottom-sheet modals on mobile.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { HOTEL_NAME } from '../../config.js';
import { ALL_ROLES, ROLE_LABELS } from '../../constants/roles';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import useDebouncedValue from '../../hooks/useDebouncedValue';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { createUser, listUsers, removeUser, updateUser } from '../../services/usersApi';
import { formatDate } from '../../utils/format';
import { validateUserForm } from '../../utils/validators';
import Alert from '../../components/ui/Alert';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import Eyebrow from '../../components/ui/Eyebrow';
import Field from '../../components/ui/Field';
import IconButton from '../../components/ui/IconButton';
import Modal from '../../components/ui/Modal';
import Skeleton from '../../components/ui/Skeleton';
import Spinner from '../../components/ui/Spinner';
import { IconEdit, IconPlus, IconSearch, IconTrash } from '../../components/ui/icons';
import './UsersPage.css';

const PAGE_SIZE = 10;

const EMPTY_FORM = { name: '', email: '', password: '', role: 'receptionist' };

export default function UsersPage() {
  useDocumentTitle(`Staff accounts · ${HOTEL_NAME}`);
  const { user: currentUser, token } = useAuth();
  const toast = useToast();

  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');

    try {
      const result = await listUsers(
        { page, limit: PAGE_SIZE, search: debouncedSearch, role },
        token,
      );

      setRows(result.data || []);
      setMeta({
        page: result.page || page,
        total: result.total || 0,
        totalPages: result.totalPages || 0,
      });
    } catch (error) {
      setLoadError(error.message || 'Could not load staff accounts.');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, role, token]);

  useEffect(() => {
    load();
  }, [load]);

  // A new search always starts on page 1.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, role]);

  const isSelf = useCallback((row) => row.id === currentUser?.id, [currentUser]);

  const range = useMemo(() => {
    if (meta.total === 0) return '0';
    const start = (meta.page - 1) * PAGE_SIZE + 1;
    const end = Math.min(meta.page * PAGE_SIZE, meta.total);
    return `${start}–${end} of ${meta.total}`;
  }, [meta]);

  function openCreate() {
    setEditing(null);
    setFormValues(EMPTY_FORM);
    setFormErrors({});
    setFormOpen(true);
  }

  function openEdit(row) {
    setEditing(row);
    setFormValues({
      name: row.name,
      email: row.email,
      password: '',
      role: row.role,
    });
    setFormErrors({});
    setFormOpen(true);
  }

  function closeForm() {
    if (saving) return;
    setFormOpen(false);
    setEditing(null);
  }

  function updateForm(field) {
    return (event) => {
      setFormValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validateUserForm(formValues, { requirePassword: !editing });
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setSaving(true);

    try {
      if (editing) {
        const payload = {
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          role: formValues.role,
        };

        if (formValues.password) {
          payload.password = formValues.password;
        }

        await updateUser(editing.id, payload, token);
        toast.success('Staff account updated.');
      } else {
        await createUser(
          {
            name: formValues.name.trim(),
            email: formValues.email.trim(),
            password: formValues.password,
            role: formValues.role,
          },
          token,
        );
        toast.success('Staff account created.');
      }

      setFormOpen(false);
      setEditing(null);
      await load();
    } catch (error) {
      toast.error(error.message || 'Could not save the staff account.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!pendingDelete) return;
    setDeleting(true);

    try {
      await removeUser(pendingDelete.id, token);
      toast.success('Staff account deleted.');
      setPendingDelete(null);

      if (rows.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await load();
      }
    } catch (error) {
      toast.error(error.message || 'Could not delete the staff account.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section className="users-page" aria-labelledby="users-title">
      <header className="users-page__header">
        <div>
          <Eyebrow>Administration</Eyebrow>
          <h1 id="users-title">Staff accounts</h1>
          <p className="text-muted">
            Create accounts, change roles and remove staff who have left.
          </p>
        </div>
        <Button onClick={openCreate}>
          <IconPlus /> Add staff
        </Button>
      </header>

      <Card className="users-page__filters" title="Find staff">
        <div className="users-page__filter-grid">
          <Field label="Search">
            {(props) => (
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <IconSearch />
                </span>
                <input
                  {...props}
                  className="input"
                  type="search"
                  placeholder="Name or email"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            )}
          </Field>
          <Field label="Role">
            {(props) => (
              <select
                {...props}
                className="select"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="">All roles</option>
                {ALL_ROLES.map((value) => (
                  <option key={value} value={value}>
                    {ROLE_LABELS[value]}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </div>
      </Card>

      {loadError ? (
        <Alert tone="error" title="Could not load staff accounts">
          <p>{loadError}</p>
          <Button variant="secondary" size="sm" onClick={load}>
            Try again
          </Button>
        </Alert>
      ) : null}

      <Card className="users-page__table-card">
        {loading ? (
          <div className="card__body">
            <Skeleton variant="table" label="Loading staff accounts" lines={5} />
          </div>
        ) : rows.length === 0 ? (
          <EmptyState title="No staff accounts found">
            <p>
              {debouncedSearch || role
                ? 'Try a different search or role filter.'
                : 'Add the first staff account to get started.'}
            </p>
          </EmptyState>
        ) : (
          <div className="table-scroll">
            <table className="table table--cards">
              <caption className="sr-only">
                Staff accounts. Showing {range}. Page {meta.page} of {Math.max(meta.totalPages, 1)}.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Role</th>
                  <th scope="col">Joined</th>
                  <th scope="col" className="table__actions-head">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.id}
                    className="users-page__row"
                    style={{ '--i': index }}
                  >
                    <td data-label="Name">
                      <div className="users-page__person">
                        <Avatar name={row.name} size="sm" />
                        <span className="users-page__name">
                          {row.name}
                          {isSelf(row) ? <Badge tone="saffron">You</Badge> : null}
                        </span>
                      </div>
                    </td>
                    <td data-label="Email" className="text-muted">
                      {row.email}
                    </td>
                    <td data-label="Role">
                      <Badge tone={row.role === 'admin' ? 'primary' : 'neutral'}>
                        {ROLE_LABELS[row.role] || row.role}
                      </Badge>
                    </td>
                    <td data-label="Joined" className="text-muted tabular-nums">
                      {row.createdAt ? formatDate(row.createdAt) : '—'}
                    </td>
                    <td data-label="Actions">
                      <div className="users-page__row-actions">
                        <IconButton label={`Edit ${row.name}`} onClick={() => openEdit(row)}>
                          <IconEdit />
                        </IconButton>
                        <IconButton
                          label={`Delete ${row.name}`}
                          className="icon-btn--danger"
                          onClick={() => setPendingDelete(row)}
                          disabled={isSelf(row)}
                          title={isSelf(row) ? 'You cannot delete your own account' : undefined}
                        >
                          <IconTrash />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && rows.length > 0 ? (
          <footer className="users-page__pager">
            <span className="text-muted tabular-nums" aria-live="polite">
              {range}
            </span>
            <div className="users-page__pager-buttons">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={meta.page <= 1}
              >
                Previous
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPage((current) => current + 1)}
                disabled={meta.page >= meta.totalPages}
              >
                Next
              </Button>
            </div>
          </footer>
        ) : null}
      </Card>

      <Modal
        open={formOpen}
        title={editing ? 'Edit staff account' : 'Add staff account'}
        onClose={closeForm}
        footer={
          <>
            <Button variant="ghost" onClick={closeForm} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" form="user-form" disabled={saving}>
              {saving ? <Spinner label="Saving" /> : editing ? 'Save changes' : 'Create account'}
            </Button>
          </>
        }
      >
        <form id="user-form" className="users-page__form" onSubmit={handleSubmit} noValidate>
          <Field label="Full name" error={formErrors.name} required>
            {(props) => (
              <input
                {...props}
                className="input"
                name="name"
                autoComplete="name"
                value={formValues.name}
                onChange={updateForm('name')}
              />
            )}
          </Field>
          <Field label="Email" error={formErrors.email} required>
            {(props) => (
              <input
                {...props}
                className="input"
                type="email"
                name="email"
                autoComplete="email"
                value={formValues.email}
                onChange={updateForm('email')}
              />
            )}
          </Field>
          <Field
            label={editing ? 'New password' : 'Password'}
            hint={
              editing
                ? 'Leave blank to keep the current password.'
                : 'At least 8 characters (maximum 72 bytes).'
            }
            error={formErrors.password}
            required={!editing}
          >
            {(props) => (
              <input
                {...props}
                className="input"
                type="password"
                name="password"
                autoComplete="new-password"
                value={formValues.password}
                onChange={updateForm('password')}
              />
            )}
          </Field>
          <Field label="Role" error={formErrors.role} required>
            {(props) => (
              <select
                {...props}
                className="select"
                value={formValues.role}
                onChange={updateForm('role')}
              >
                {ALL_ROLES.map((value) => (
                  <option key={value} value={value}>
                    {ROLE_LABELS[value]}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </form>
      </Modal>

      <Modal
        open={Boolean(pendingDelete)}
        title="Delete staff account"
        onClose={() => (deleting ? null : setPendingDelete(null))}
        footer={
          <>
            <Button variant="ghost" onClick={() => setPendingDelete(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? <Spinner label="Deleting" /> : 'Delete'}
            </Button>
          </>
        }
      >
        <p>
          This permanently removes <strong>{pendingDelete?.name}</strong> ({pendingDelete?.email})
          and their access to the staff portal.
        </p>
        <p className="text-muted">This action cannot be undone.</p>
      </Modal>
    </section>
  );
}
