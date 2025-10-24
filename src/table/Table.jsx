import React from 'react';

export default function Table({ columns, data }) {
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.accessor}
              style={{
                borderBottom: '2px solid #ccc',
                textAlign: 'left',
                padding: '0.5rem',
              }}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} style={{ borderBottom: '1px solid #eee' }}>
            {columns.map((col) => (
              <td key={col.accessor} style={{ padding: '0.5rem' }}>
                {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
