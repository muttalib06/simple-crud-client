import React, { use, useState } from "react";
import { NavLink } from "react-router";

const Users = ({ userPromise }) => {
  const initialUsers = use(userPromise);
  const [users, setUsers] = useState(initialUsers);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const user = { name, email };
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          user._id = data.insertedId;
          const newUser = [...users, user];
          setUsers(newUser);
          e.target.reset();
        }

        console.log(data);
      });
  };

  const handDeleteUser = (id) => {
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.deletedCount) {
          const remainingUsers = users.filter((user) => user._id !== id);
          setUsers(remainingUsers);
        }
      });
  };

  return (
    <div>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" id="" placeholder="Name" /> <br />
        <input type="email" name="email" id="" placeholder="Email" /> <br />
        <button type="submit">Add User</button>
      </form>

      <div>
        {users.map((user) => (
          <p key={user._id}>
            Name: {user.name} Email: {user.email}{" "}
            <NavLink to={`/users-detail/${user._id}`}>Detail</NavLink>
            <button onClick={() => handDeleteUser(user._id)}>x</button>{" "}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
