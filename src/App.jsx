import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Crud from "./components/Crud.jsx";
import AllUsers from "./components/AllUsers.jsx";
import AddUser from "./components/AddUser.jsx";
import NotFound from "./components/NotFound.jsx";
import Edit from "./components/Edit.jsx";
import "./App.css";


function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Crud />} />
        <Route path="/all" element={<AllUsers />} />
        <Route path="/add" element={<AddUser />} /> 
        <Route path="*" element={<NotFound />} /> 
        <Route path="/edit/:id" element={<Edit />} /> 


      </Routes>
    </BrowserRouter>
  );
}

export default App;
