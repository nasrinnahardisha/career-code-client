import React, { Suspense } from 'react';
import Banner from './Banner';
import HotJobs from './HotJobs';

const Home = () => {
 
const jobsPromise = fetch('http://localhost:5000/jobs');
    return (
        <div>
            <Banner></Banner>
            <Suspense fallback={<div>Loading...</div>}>
              <HotJobs jobsPromise={jobsPromise}></HotJobs>
            </Suspense>
        </div>
    );
};

export default Home;