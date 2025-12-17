import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Register from "./components/Register";
import Help from "./components/Help";
import Profile from "./components/Profile";
import Home from "./components/Home";
import Logout from "./components/Logout";
import Notification from "./components/Notification";
import Cropdisease from "./components/Cropdisease";
import Analytics from "./components/Analytics";
import MarketPrices from "./components/MarketPrices"


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/Cropdisease" element={<Cropdisease />} />
        <Route path="/Analytics" element={<Analytics />} />
        <Route path="/MarketPrices" element={<MarketPrices />} />
        <Route path="/help" element={<Help />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/Notification" element={<Notification />} />
      </Routes>
    </Router>
  );
};

export default App;

//import Home from "./components/Home";
// import Login from "./components/Login";
// import Home from "./Home";

{/* <Route path="/" element={<Home />} /> */}
{/* <Route path="/home" element={<Home />} /> */}
{/* <Route path="/login" element={<Login />} />
<Route path="/home" element={<Home />} /> */}

<Route path="/Cropdisease" element={<Cropdisease />} /> 
