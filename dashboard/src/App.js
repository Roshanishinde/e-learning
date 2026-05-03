import React from "react";
import "./App.css";
import Sidebar from "./Component/Sidebar";
import { BrowserRouter as Router, Routes,Route,} from "react-router-dom";
import Tabledata from "./Pages/Tabledata";
import Resources from "./Pages/Resources";
import Logout from "./Pages/Logout";
import Dashboard from "./Pages/Dashboard";
import Contactus from "./Pages/Contactus";
// import Registration from "./Pages/Registration";
//import Login from "./Pages/Login";
//import { Table } from "react-bootstrap";


function App() {
    return (
        <>
        

            {/* <Login/>      */}
        <Router>
            <Sidebar />
            <Routes>
                <Route
                    path="/Dashboard"
                    element={<Dashboard />}
                />
               
                <Route
                    path="/Tabledata"
                    element={<Tabledata />}
    
                />

              <Route
               path="/Resources"
               element={<Resources />}
                />
               
               {/* <Route
               path="/Registration"
               element={<Registration />}
               /> */}

               <Route
               path="/Contactus"
               element={<Contactus />}
               />
                
               
                <Route
                    path="/Logout"
                    element={<Logout />}
                />
            </Routes>
        </Router>
       </> 
    );

}



export default App;
