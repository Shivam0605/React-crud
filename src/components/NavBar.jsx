import React from "react";
import { AppBar, Toolbar, Typography, styled } from "@mui/material";
import { NavLink } from "react-router-dom";

const NavStyle = styled(AppBar)({
  background: "#111",
  
});

const Tabcolor = styled(NavLink)`
   color: #ffffff;
   text-decoration: none;
   margin: 20px;
   font-size: 20px;
`;


const NavBar = () => {
  return (
    <NavStyle position="static">
      <Toolbar>
        <Tabcolor to= './'>
          CRUD APP
        </Tabcolor>
        <Tabcolor to='/all'>
          All Users
        </Tabcolor>
        <Tabcolor to= '/add'>
          Add User
        </Tabcolor>
      </Toolbar>
    </NavStyle>
  );
};

export default NavBar;
