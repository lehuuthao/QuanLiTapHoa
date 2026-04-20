import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col justify-center ">       
         <Outlet />
    </div>
  );
};

export default AuthLayout;