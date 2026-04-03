import React, { Suspense } from 'react';
import JobLists from './JobLists';

const MyPostedJobs = () => {
    return (
        <div>
                   <Suspense fallback={'loading your applications'}>
                                 <JobLists
                               
                            ></JobLists>
                        </Suspense>
        </div>
    );
};

export default MyPostedJobs;