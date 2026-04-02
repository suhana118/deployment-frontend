import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateUser = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://deployment-backend-1-5a1e.onrender.com/getUser/" + id)
      .then((result) => {
        console.log(result);
        setName(result.data.name);
        setEmail(result.data.email);
        setAge(result.data.age);
      })
      .catch((err) => console.log(err));
  }, []);

  const Update = (e) => {
    e.preventDefault();

    axios
      .put("https://deployment-backend-1-5a1e.onrender.com/updateUser/" + id, { name, email, age })
      .then((result) => {
        console.log(result);
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 bg-light justify-content-center align-items-center">
      <div
        className="card shadow-lg border-0"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <div className="card-body p-4 p-md-5">
          <h2 className="text-center mb-4 text-primary fw-bold">Update User</h2>

          <form onSubmit={Update}>
            <div className="form-floating mb-3">
              <input
                type="text"
                id="updateName"
                className="form-control"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <label htmlFor="updateName" className="text-muted">
                Full Name
              </label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                id="updateEmail"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="updateEmail" className="text-muted">
                Email Address
              </label>
            </div>

            <div className="form-floating mb-4">
              <input
                type="number"
                id="updateAge"
                className="form-control"
                placeholder="25"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                min="1"
              />
              <label htmlFor="updateAge" className="text-muted">
                Age
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fs-5 fw-semibold rounded-3"
            >
              Save
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateUser;