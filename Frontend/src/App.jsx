// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import SignIn from "./Auth/SignIn";
// import Home from "./pages/Home";
// import SignUp from "./Auth/SignUp";
// import Layout from "./Layout";
// import { UserContextProvider } from "./UserContext";

// const App = () => {
//   return (
//     <UserContextProvider>
//     <Router>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           <Route index element={<Home />} />
//           <Route path="/signin" element={<SignIn />} />
//           <Route path="/signup" element={<SignUp />} />
//         </Route>
//       </Routes>
//     </Router>
//     </UserContextProvider>
//   );
// };

// export default App;

import React from 'react';
import Bos from './components/Bos';
import { boxes } from '../boxes';


export default function App() {
  const [squareBoxes, setSquareBoxes] = React.useState(boxes);

  function toggle(id) {
    setSquareBoxes((prevBoxes) => {
      return prevBoxes.map((box) => {
        return box.id === id ? { ...box, on: !box.on } : box;
      });
    });
  }

  const squareElements = squareBoxes.map((box) => (
    <Bos
      key={box.id}
      id={box.id}
      on={box.on}
      toggle={toggle}
      />
  ));

  return (
    <main className='bg-white'>
      { squareElements }
    </main>
  );
}