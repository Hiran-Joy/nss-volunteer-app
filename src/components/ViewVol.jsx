import axios from "axios";
import React, { useEffect, useState } from "react";

const ViewVol = () => {
  const [volunteerData, changeData] = useState([]);

  const fetchData = () => {
    axios
      .get("http://localhost:3000/view_volunteer")
      .then((response) => {
        changeData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <div className="table-responsive">
              <table className="table table-striped table-hover table-bordered align-middle text-center">
                <thead className="table-primary">
                  <tr>
                    <th>Volunteer ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Date of Birth</th>
                    <th>Gender</th>
                    <th>Blood Group</th>
                    <th>Department</th>
                    <th>Year of Study</th>
                    <th>Camp Name</th>
                    <th>Hours Completed</th>
                    <th>Address</th>
                    <th>Unit Number</th>
                  </tr>
                </thead>

                <tbody>
                  {volunteerData.map((value, index) => {
                    return (
                      <tr key={index}>
                        <td>{value.volunteerId}</td>
                        <td>{value.fullName}</td>
                        <td>{value.email}</td>
                        <td>{value.phone}</td>
                        <td>{value.dateOfBirth}</td>
                        <td>{value.gender}</td>
                        <td>{value.bloodGroup}</td>
                        <td>{value.department}</td>
                        <td>{value.yearOfStudy}</td>
                        <td>{value.campName}</td>
                        <td>{value.hoursCompleted}</td>
                        <td>{value.address}</td>
                        <td>{value.unitNumber}</td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewVol;