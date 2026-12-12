// Button: one component for buttons and links, with variants, sizes and a
// loading state. Use as="a" with href, or as={Link} with to, for navigation.
import { forwardRef } from 'react';
import Spinner from './Spinner';
import './Button.css';

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    as: Tag = 'button',
    className = '',
    children,
    disabled,
    ...props
  },
  ref,
) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`];

  if (fullWidth) classes.push('btn--full');
  if (className) classes.push(className);

  const isButton = Tag === 'button';

  return (
    <Tag
      ref={ref}
      type={isButton ? props.type || 'button' : undefined}
      className={classes.join(' ')}
      disabled={isButton ? disabled || loading : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          <Spinner label="Working" />
          {children}
        </>
      ) : (
        children
      )}
    </Tag>
  );
});

export default Button;
