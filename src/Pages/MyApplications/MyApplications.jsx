import ApplicationStats from "./ApplicationStats";
import {Suspense} from "react";
import ApplicationList from "./ApplicationList";
// import { myApplicationsPromise } from "../../api/applicationsApi";
import UseAuth from "../../hooks/useAuth";

const MyApplications = () => {
    //   const { user } = UseAuth();
    return (
        <div>
            <ApplicationStats></ApplicationStats>
                <Suspense fallback={'loading your applications'}>
                     <ApplicationList
                    // myApplicationsPromise={myApplicationsPromise(user.email)}
                ></ApplicationList>
            </Suspense>
        </div>
    );
};

export default MyApplications;


