import React from 'react';
import Tooltip from './Tooltip';

function UsingTooltip() {
  return (
    <div style={{ padding: '2rem' }}>
      <Tooltip text="This is a tooltip!">
        <button>Hover me</button>
      </Tooltip>

      <Tooltip text="Another tooltip" position="right">
        <span style={{ marginLeft: '2rem' }}>Hover over me too</span>
      </Tooltip>
    </div>
  );
}

export default UsingTooltip;