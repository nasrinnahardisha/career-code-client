import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Pages/Shared/Header';
import Footer from '../Pages/Shared/Footer';

const RootLayout = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;