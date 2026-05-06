import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import type { User } from '../types';

const UserViewer = () => {
  const [userId, setUserId] = useState(1);
  const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
  const { data: user, loading, error } = useFetch<User>(url);

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newId = parseInt(e.target.value);
    if (newId >= 1 && newId <= 10) setUserId(newId);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Visor de Usuarios</h1>
      <label>
        ID del Usuario (1-10):
        <input
          type="number"
          min="1"
          max="10"
          value={userId}
          onChange={handleIdChange}
          style={{ marginLeft: '10px', padding: '5px' }}
        />
      </label>
      <hr />
      {loading && <p style={{ color: 'blue' }}>Cargando Usuario #{userId}...</p>}
      {error && <p style={{ color: 'red' }}>🚨 Error: {error}</p>}
      {user && !loading && (
        <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
          <h2>👤 {user.name}</h2>
          <p><strong>Usuario:</strong> @{user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Teléfono:</strong> {user.phone}</p>
          <p><strong>Sitio web:</strong> {user.website}</p>
          <p><strong>Ciudad:</strong> {user.address.city}</p>
          <p><strong>Empresa:</strong> {user.company.name}</p>
        </div>
      )}
    </div>
  );
};

export default UserViewer;