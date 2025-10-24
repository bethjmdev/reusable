import React from 'react';
import Table from './Table';

function UsingTable() {
  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { 
      header: 'Actions', 
      accessor: 'actions', 
      render: (_, row) => <button onClick={() => alert(`Delete ${row.name}`)}>Delete</button>
    },
  ];

  const data = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' },
  ];

  return (
    <div style={{ padding: '2rem' }}>
      <Table columns={columns} data={data} />
    </div>
  );
}

export default UsingTable;