import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }

        const data = await response.json();

        // Only first 5 users
        setUsers(data.slice(0, 5));
      } catch (error) {
        setErrorMessage("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <h1 className="message">Loading users...</h1>;
  }

  if (errorMessage) {
    return <h1 className="message">{errorMessage}</h1>;
  }

  return (
    <div className="container">
      <h1 className="title">User Directory</h1>

      {users.map((user) => (
        <div className="card" key={user.id}>
          <p className="label">Name:</p>
          <div className="info-box">{user.name}</div>

          <p className="label">Email:</p>
          <div className="info-box">{user.email}</div>

          <p className="label">Company Name:</p>
          <div className="info-box">{user.company.name}</div>
        </div>
      ))}
    </div>
  );
}