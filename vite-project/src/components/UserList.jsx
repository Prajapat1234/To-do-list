import React from "react";
import "./UserList.css";

function UserList({ users, fetchUsers }) {
  const deleteUser = async (id) => {
    await fetch(`http://127.0.0.1:5500/users/${id}`, {
      method: "DELETE",
    });

    fetchUsers();
  };

  const updateUser = async (id) => {
    const name = prompt("Enter new name:");

    // if user pressed Cancel
    if (name === null) return;

    // prevent empty or spaces
    if (!name.trim()) {
      alert("Name cannot be empty");
      return;
    }

    await fetch(`http://127.0.0.1:5500/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    fetchUsers();
  };

  return (
    <ul className="task-list">
      {users.map((user, index) => (
        <li key={user._id} className="task-card">
          <input type="checkbox" className="task-check" />

          <div className="task-info">
            <p className="task-time">
              {user.day} | {user.date} | {user.time}
            </p>

            <b className="task-title">
              {index + 1}. {user.name}
            </b>
          </div>

          <div className="task-buttons">
            <button className="edit-btn" onClick={() => updateUser(user._id)}>
              Edit
            </button>
            <button
              className="delete-btn"
              onClick={() => {
                const confirmDelete = window.confirm(
                  "Do you want to delete this task?",
                );

                if (confirmDelete) {
                  deleteUser(user._id);
                }
              }}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default UserList;
