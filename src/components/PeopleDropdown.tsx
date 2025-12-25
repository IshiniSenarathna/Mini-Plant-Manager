import React, { useEffect, useState } from "react";
import { getUsers, type User } from "../services/UserService";

type Props = {
  onSelect?: (user: User | null) => void;
};

const PeopleDropdown: React.FC<Props> = ({ onSelect }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedId, setSelectedId] = useState<number | "">("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((data) => {
        setUsers(data);
        setError(null);
      })
      .catch(() => setError("Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (value: string) => {
    if (!value) {
      setSelectedId("");
      setSelectedUser(null);
      onSelect?.(null);
      return;
    }
    const id = Number(value);
    setSelectedId(id);
    const user = users.find((u) => u.id === id) || null;
    setSelectedUser(user);
    onSelect?.(user);
  };

  return (
    <div className="mb-3 text-start">
      <label className="form-label">Select a person</label>

      {loading && (
        <div className="d-flex align-items-center mb-2">
          <div
            className="spinner-border spinner-border-sm me-2"
            role="status"
          />
          <span>Loading users...</span>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      <select
        className="form-select mb-2"
        value={selectedId}
        onChange={(e) => handleChange(e.target.value)}
      >
        <option value="">Choose...</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} {user.email ? `(${user.email})` : ""}
          </option>
        ))}
      </select>

      {selectedUser && (
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-1">{selectedUser.name}</h5>
            {selectedUser.email && (
              <p className="card-text mb-1">
                <strong>Email:</strong> {selectedUser.email}
              </p>
            )}
            {selectedUser.phone && (
              <p className="card-text mb-1">
                <strong>Phone:</strong> {selectedUser.phone}
              </p>
            )}
            {selectedUser.company?.name && (
              <p className="card-text mb-0">
                <strong>Company:</strong> {selectedUser.company.name}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PeopleDropdown;
