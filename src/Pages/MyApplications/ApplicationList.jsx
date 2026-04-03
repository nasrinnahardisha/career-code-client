import React, {  use, useEffect, useState } from "react";
import JobApplicationRow from "./JobApplicationRow";
import { AuthContext } from "../../Contexts/AuthContext";

const ApplicationList = () => {
  // const applications = use(myApplicationsPromise);
  const { user } = use(AuthContext);
  const [applications, setApplications] = useState([]);

// useEffect(() => {
//   const fetchData = async () => {
//     const response = await fetch(`http://localhost:5000/applications?email=${user.email}`);
//     const data = await response.json();
//     console.log("DATA FROM SERVER:", data); 
//     setApplications(data);
//   };

//   fetchData();
// }, [setApplications, user.email]);
useEffect(() => {
  if (!user?.email) return;

  fetch(`http://localhost:5000/applications?email=${user.email}`, {
    credentials: "include",
    headers:{
      authorization: `Bearer ${user.accessToken}`
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log("DATA FROM SERVER:", data);
      setApplications(Array.isArray(data) ? data : []);
    });
}, [user?.email]);


  return (
    <div>
      <h3 className="text-3xl">Jobs Applied so far: {applications.length}</h3>

      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Job</th>
              <th>Favorite Color</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application, index) => (
              <JobApplicationRow
                key={application._id}
                index={index}
                application={application}
              ></JobApplicationRow>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


export default ApplicationList;



// import React, { use } from 'react';
// import JobApplicationRow from './JobApplicationRow';

// const ApplicationList = ({ myApplicationsPromise }) => {
//     const applications = use(myApplicationsPromise);
//     return (
//         <div>
//             <h3 className="text-3xl">Jobs Applied so far: {applications.length}</h3>

//             <div className="overflow-x-auto">
//                 <table className="table">
//                     {/* head */}
//                     <thead>
//                         <tr>
//                             <th>
//                                 #
//                             </th>
//                             <th>Name</th>
//                             <th>Job</th>
//                             <th>Favorite Color</th>
//                             <th></th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {
//                             applications.map((application, index) => <JobApplicationRow
//                                 key={application._id}
//                                 index ={index}
//                                 application={application}
//                             ></JobApplicationRow>)
//                         }
//                     </tbody>
                    
//                 </table>
//             </div>

//         </div>
//     );
// };

// export default ApplicationList;