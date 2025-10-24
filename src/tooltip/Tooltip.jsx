import React, { useState } from 'react';

function Tooltip({ children, text, position = 'top' }) {
  const [visible, setVisible] = useState(false);

  const tooltipStyle = {
    position: 'absolute',
    padding: '0.4rem 0.6rem',
    backgroundColor: 'black',
    color: 'white',
    borderRadius: '4px',
    fontSize: '0.8rem',
    whiteSpace: 'nowrap',
    zIndex: 1000,
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.2s',
    pointerEvents: 'none',
  };

  const containerStyle = {
    position: 'relative',
    display: 'inline-block',
    cursor: 'pointer',
  };

  const getPositionStyle = () => {
    switch (position) {
      case 'top':
        return { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '0.4rem' };
      case 'bottom':
        return { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '0.4rem' };
      case 'left':
        return { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: '0.4rem' };
      case 'right':
        return { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: '0.4rem' };
      default:
        return {};
    }
  };

  return (
    <div
      style={containerStyle}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <div style={{ ...tooltipStyle, ...getPositionStyle() }}>
        {text}
      </div>
    </div>
  );
}

export default Tooltip;