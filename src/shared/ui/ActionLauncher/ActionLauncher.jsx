import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ModalFrame from '../ModalFrame/ModalFrame';
import StatusBadge from '../StatusBadge/StatusBadge';
import './ActionLauncher.css';

export default function ActionLauncher({
  items = [],
  title = 'Quick actions',
  description = 'Choose the next action from one compact launcher instead of spreading buttons across the page header.',
  buttonLabel = 'Open quick actions',
  className = '',
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const visibleItems = useMemo(() => (items || []).filter(Boolean), [items]);

  const handleSelect = (item) => {
    if (!item || item.disabled) return;
    setOpen(false);
    item.onSelect?.();
    if (item.to) {
      navigate(item.to);
    }
  };

  return (
    <>
      <button
        type="button"
        className={`ui-action-launcher-btn ${className}`.trim()}
        onClick={() => setOpen(true)}
        aria-label={buttonLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        +
      </button>

      <ModalFrame
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        description={description}
        size="sm"
        variant="drawer"
        bodyClassName="ui-action-launcher-body"
      >
        <div className="ui-action-launcher-list">
          {visibleItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`ui-action-launcher-item ${item.danger ? 'is-danger' : ''}`.trim()}
              onClick={() => handleSelect(item)}
              disabled={item.disabled}
            >
              <div className="ui-action-launcher-copy">
                <div className="ui-action-launcher-copy-top">
                  <strong>{item.label}</strong>
                  {item.badge ? <StatusBadge tone={item.badgeTone || 'neutral'}>{item.badge}</StatusBadge> : null}
                </div>
                {item.description ? <small>{item.description}</small> : null}
              </div>
            </button>
          ))}
        </div>
      </ModalFrame>
    </>
  );
}
