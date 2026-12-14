// EmptyState: shared "nothing here yet" panel featuring the Moonstone ornament
// when no custom icon is passed.
import { Moonstone } from '../ornaments/Ornaments';
import './EmptyState.css';

export default function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="empty-state">
      {Icon ? (
        <span className="empty-state__icon" aria-hidden="true">
          <Icon />
        </span>
      ) : (
        <span className="empty-state__ornament" aria-hidden="true">
          <Moonstone size={72} />
        </span>
      )}
      <h2 className="empty-state__title">{title}</h2>
      {children ? <div className="empty-state__text">{children}</div> : null}
      {action ? <div className="empty-state__action">{action}</div> : null}
    </div>
  );
}
