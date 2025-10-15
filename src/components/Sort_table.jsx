import { useState } from 'react';

export default function SortableTable() {
  const [data, setData] = useState([
    { name: 'Alice', department: 'HR', salary: 50000 },
    { name: 'Bob', department: 'IT', salary: 70000 },
    { name: 'ravi', department: 'Finance', salary: 30000 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Sort function
  const sortBy = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sorted = [...data].sort((a, b) => {
      if (typeof a[key] === 'string') {
        return direction === 'asc'
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key]);
      } else {
        return direction === 'asc' ? a[key] - b[key] : b[key] - a[key];
      }
    });

    setData(sorted);
    setSortConfig({ key, direction });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Employee Table (Click Headers to Sort)</h2>
      <table
        style={{
          margin: '0 auto',
          borderCollapse: 'collapse',
          width: '60%',
        }}
      >
        <thead>
          <tr>
            <th style={thStyle} onClick={() => sortBy('name')}>
              Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
            <th style={thStyle} onClick={() => sortBy('department')}>
              Department {sortConfig.key === 'department' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
            <th style={thStyle} onClick={() => sortBy('salary')}>
              Salary {sortConfig.key === 'salary' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr key={index} style={index % 2 ? rowEven : rowOdd}>
              <td style={tdStyle}>{emp.name}</td>
              <td style={tdStyle}>{emp.department}</td>
              <td style={tdStyle}>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ✅ Styles
const thStyle = {
  backgroundColor: 'black',
  color: 'white',
  padding: '10px',
  cursor: 'pointer',
};

const tdStyle = {
  padding: '10px',
  border: '1px solid #ddd',
};

const rowEven = { backgroundColor: '#f2f2f2' };
const rowOdd = { backgroundColor: 'white' };
