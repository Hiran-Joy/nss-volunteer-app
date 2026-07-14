import axios from "axios";
import React, { useState } from "react";

const AddVol = () => {
  const [input, changeInput] = useState({
    volunteerId: "",
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    department: "",
    yearOfStudy: "",
    campName: "",
    hoursCompleted: "",
    address: "",
    unitNumber: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const inputHandler = (e) => {
    changeInput({ ...input, [e.target.name]: e.target.value });
  };

  const readValues = () => {
    axios
      .post("http://localhost:3000/add_volunteer", input)
      .then(() => {
        setMessage("Volunteer added successfully");
        setError("");

        changeInput({
          volunteerId: "",
          fullName: "",
          email: "",
          phone: "",
          dateOfBirth: "",
          gender: "",
          bloodGroup: "",
          department: "",
          yearOfStudy: "",
          campName: "",
          hoursCompleted: "",
          address: "",
          unitNumber: "",
        });
      })
      .catch((err) => {
        setMessage("");

        if (err.response) {
          setError(err.response.data.message);
        } else {
          setError("Error");
        }
      });
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <h3 className="mb-4">Volunteer Registration</h3>

          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Volunteer ID</label>
              <input
                type="text"
                className="form-control"
                name="volunteerId"
                value={input.volunteerId}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="fullName"
                value={input.fullName}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={input.email}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={input.phone}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Date of Birth</label>
              <input
                type="date"
                className="form-control"
                name="dateOfBirth"
                value={input.dateOfBirth}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Gender</label>
              <select
                className="form-control"
                name="gender"
                value={input.gender}
                onChange={inputHandler}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Blood Group</label>
              <input
                type="text"
                className="form-control"
                name="bloodGroup"
                value={input.bloodGroup}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-control"
                name="department"
                value={input.department}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Year of Study</label>
              <input
                type="text"
                className="form-control"
                name="yearOfStudy"
                value={input.yearOfStudy}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Camp Name</label>
              <input
                type="text"
                className="form-control"
                name="campName"
                value={input.campName}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Hours Completed</label>
              <input
                type="number"
                className="form-control"
                name="hoursCompleted"
                value={input.hoursCompleted}
                onChange={inputHandler}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                name="address"
                value={input.address}
                onChange={inputHandler}
              ></textarea>
            </div>

            <div className="col-md-6">
              <label className="form-label">Unit Number</label>
              <input
                type="text"
                className="form-control"
                name="unitNumber"
                value={input.unitNumber}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12">
              <button className="btn btn-primary" onClick={readValues}>
                Add Volunteer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddVol;
