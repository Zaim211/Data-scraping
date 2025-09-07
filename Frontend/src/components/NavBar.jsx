// import React, { useContext } from 'react';
// import { FiLogIn, FiUserPlus, FiSearch, FiUser, FiLogOut } from 'react-icons/fi';
// import { useNavigate } from 'react-router-dom';
// import { UserContext } from '../UserContext'; // Adjust path as needed

// const NavBar = () => {
//   const navigate = useNavigate();
//   const { decodedToken,  setToken } = useContext(UserContext);

//   const handleLogout = () => {
//     setToken(null); 
//     navigate('/');
//   }

//   return (
//     <section className="bg-black/50 backdrop-blur-md border-b border-gray-800 fixed w-full z-50 py-3">
//       <div className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between">
//           {/* Left side - Logo with Icon */}
//           <div 
//             className="flex items-center space-x-2 cursor-pointer" 
//             onClick={() => navigate('/')}
//           >
//             <FiSearch className="text-blue-400 text-xl" />
//             <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
//               25GenerateLeads
//             </span>
//           </div>

//           {/* Right side - Conditional rendering based on auth state */}
//           <div className="flex items-center space-x-3">
//             {decodedToken ? (
//               <div className="flex items-center space-x-4">
//                 <div className="flex items-center space-x-2">
//                   <FiUser className="text-blue-400" />
//                   <span className="text-white font-medium">
//                     {decodedToken.name}
//                   </span>
//                 </div>
//                 <button 
//                   onClick={handleLogout}
//                   className="flex cursor-pointer items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-pink-600 rounded-md hover:from-red-700 hover:to-pink-700 transition-all shadow hover:shadow-red-500/20"
//                 >
//                   <FiLogOut className="mr-1.5" />
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <button 
//                   onClick={() => navigate('/signin')} 
//                   className="flex cursor-pointer items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-md hover:from-blue-700 hover:to-indigo-700 transition-all shadow hover:shadow-blue-500/20"
//                 >
//                   <FiLogIn className="mr-1.5" />
//                   Sign In
//                 </button>
                
//                 <button 
//                   onClick={() => navigate('/signup')} 
//                   className="flex cursor-pointer items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-md hover:from-blue-700 hover:to-indigo-700 transition-all shadow hover:shadow-blue-500/20"
//                 >
//                   <FiUserPlus className="mr-1.5" />
//                   Sign Up
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default NavBar;
import React, { useContext } from 'react';
import { FiLogIn, FiUserPlus, FiSearch, FiUser, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../UserContext';

const NavBar = () => {
  const navigate = useNavigate();
  const { decodedToken, logout } = useContext(UserContext);

  return (
    <section className="bg-black/50 backdrop-blur-md border-b border-gray-800 fixed w-full z-50 py-3">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Logo with Icon */}
          <div 
            className="flex items-center space-x-2 cursor-pointer" 
            onClick={() => navigate('/')}
          >
            <FiSearch className="text-blue-400 text-xl" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              25GenerateLeads
            </span>
          </div>

          {/* Right side - Conditional rendering based on auth state */}
          <div className="flex items-center space-x-3">
            {decodedToken ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FiUser className="text-blue-400" />
                  <span className="text-white font-medium">
                    {decodedToken.name}
                  </span>
                </div>
                <button 
                  onClick={logout}
                  className="flex cursor-pointer items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-pink-600 rounded-md hover:from-red-700 hover:to-pink-700 transition-all shadow hover:shadow-red-500/20"
                >
                  <FiLogOut className="mr-1.5" />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => navigate('/signin')} 
                  className="flex cursor-pointer items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-md hover:from-blue-700 hover:to-indigo-700 transition-all shadow hover:shadow-blue-500/20"
                >
                  <FiLogIn className="mr-1.5" />
                  Sign In
                </button>
                
                <button 
                  onClick={() => navigate('/signup')} 
                  className="flex cursor-pointer items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-md hover:from-blue-700 hover:to-indigo-700 transition-all shadow hover:shadow-blue-500/20"
                >
                  <FiUserPlus className="mr-1.5" />
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NavBar;