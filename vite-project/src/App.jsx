import React, { useState, useEffect } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./app.css";

function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await fetch("http://127.0.0.1:5500/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <div className="container">
        <div className="card">
          <div className="User-Manager">
            <img
              src="https://www.vhv.rs/dpng/d/606-6065307_manager-cartoon-clip-art-manager-clipart-transparent-background.png"
              alt="edit icon"
              width="16"
            />
            <h2>User Manager</h2>
          </div>
          <UserForm fetchUsers={fetchUsers} />
        </div>
      </div>

      <div className="list-container">
        <UserList users={users} fetchUsers={fetchUsers} />
      </div>
    </>
  );
}

export default App;
