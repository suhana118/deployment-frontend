import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://deployment-backend-1-5a1e.onrender.com")
      .then((result) => setUsers(result.data))
      .catch((err) => console.log(err));
  }, [users]);

  const handleDelete = (id) => {
    axios
      .delete("https://deployment-backend-1-5a1e.onrender.com/deleteUser/" + id)
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 bg-light justify-content-center align-items-start pt-5 p-3">
      <div
        className="card shadow border-0 w-100"
        style={{ maxWidth: "900px", borderRadius: "15px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Link
              to="/create"
              className="btn btn-primary shadow-sm px-4 fw-semibold rounded-pill"
            >
              + Add New User
            </Link>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="text-secondary fw-semibold border-bottom-0 pb-3">
                    Name
                  </th>
                  <th className="text-secondary fw-semibold border-bottom-0 pb-3">
                    Email
                  </th>
                  <th className="text-secondary fw-semibold border-bottom-0 pb-3">
                    Age
                  </th>
                  <th className="text-secondary fw-semibold border-bottom-0 pb-3 text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="border-top-0">
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <span className="fw-medium text-dark">{user.name}</span>
                    </td>
                    <td className="text-muted">{user.email}</td>
                    <td>{user.age}</td>
                    <td className="d-flex justify-content-center gap-2 border-bottom-0">
                      <Link
                        to={`/update/${user._id}`}
                        className="btn btn-sm btn-outline-primary rounded-3 px-3 fw-medium"
                      >
                        Edit
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger rounded-3 px-3 fw-medium"
                        onClick={() => handleDelete(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;