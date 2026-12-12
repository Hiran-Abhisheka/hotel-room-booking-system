// Select: a native select with a label, hint and error, reusing Field so the
// aria wiring stays in one place.
import Field from './Field';

export default function Select({ label, hint, error, required = false, children, ...props }) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(fieldProps) => (
        <select {...fieldProps} {...props} className={`select ${props.className || ''}`.trim()}>
          {children}
        </select>
      )}
    </Field>
  );
}
