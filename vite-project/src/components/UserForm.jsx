import React, { useState } from "react";

function UserForm({ fetchUsers }) {
  const [name, setName] = useState("");
  const [day, setDay] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !day || !date || !time) {
    alert("Please fill all fields before adding the task.");
    return;
  }
    await fetch("http://127.0.0.1:5500/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, day, date, time }),
    });

    setName("");
    setDay("");
    setDate("");
    setTime("");

    fetchUsers();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Task name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Day"
        value={day}
        onChange={(e) => setDay(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button>Add Task</button>
    </form>
  );
}

export default UserForm;
