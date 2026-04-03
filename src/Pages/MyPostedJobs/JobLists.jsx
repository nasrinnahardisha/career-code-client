import React, {  useContext, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';

const JobLists = () => {
   const { user } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);


useEffect(() => {
  if (!user?.email) return;

  async function fetchData() {
    const res = await fetch(
      `http://localhost:5000/jobs/applications?email=${user.email}`,
      {
        credentials: "include" // 🔥 THIS IS THE FIX
      }
    );

    const data = await res.json();
    setApplications(Array.isArray(data) ? data : []);
  }

  fetchData();
}, [user?.email]);


    return (
        <div>
            <h2 className="text-3xl">Jobs created by you: {applications.length}</h2>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Job Title</th>
                            <th>Deadline</th>
                            <th>Count</th>
                            <th>View Applications</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* rows */}
                        {
                            applications.map((job, index) => <tr key={job._id}>
                                <th>{index + 1}</th>
                                <td>{job.title}</td>
                                <td>{job.deadline}</td>
                                <td>{job.application_count}</td>
                                {console.log(job.application_count)}
                                <td><Link to={`/applications/${job._id}`}>View Applications</Link></td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default JobLists;