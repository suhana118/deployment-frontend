import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateUser = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [age, setAge] = useState();
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();

    axios
      .post("https://deployment-backend-1-5a1e.onrender.com/createUser", { name, email, age })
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
          <h2 className="text-center mb-4 text-primary fw-bold">
            Add New User
          </h2>

          <form onSubmit={Submit}>
            <div className="form-floating mb-3">
              <input
                type="text"
                id="nameInput"
                className="form-control"
                placeholder="John Doe"
                onChange={(e) => setName(e.target.value)}
                required
              />
              <label htmlFor="nameInput" className="text-muted">
                Full Name
              </label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                id="emailInput"
                className="form-control"
                placeholder="name@example.com"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="emailInput" className="text-muted">
                Email Address
              </label>
            </div>

            <div className="form-floating mb-4">
              <input
                type="number"
                id="ageInput"
                className="form-control"
                placeholder="25"
                onChange={(e) => setAge(e.target.value)}
                required
                min="1"
              />
              <label htmlFor="ageInput" className="text-muted">
                Age
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fs-5 fw-semibold rounded-3"
            >
              Add User
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;