// Button: shared pill action for buttons and links, plus ArrowAction which
// pairs a pill with an adjacent 44px circle arrow button.
import { forwardRef } from 'react';
import Spinner from './Spinner';
import { IconArrowUpRight } from './icons';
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

export function ArrowAction({
  variant = 'primary',
  size = 'md',
  as: Tag = 'button',
  className = '',
  children,
  ...props
}) {
  const isSand = variant === 'sand';
  const classes = ['arrow-action', isSand ? 'arrow-action--sand' : '', className]
    .filter(Boolean)
    .join(' ');
  const isButton = Tag === 'button';

  return (
    <Tag className={classes} type={isButton ? props.type || 'button' : undefined} {...props}>
      <span className={`btn btn--${variant} btn--${size}`}>{children}</span>
      <span className="arrow-action__circle" aria-hidden="true">
        <IconArrowUpRight />
      </span>
    </Tag>
  );
}

export default Button;
