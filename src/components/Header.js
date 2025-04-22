import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Avatar, Button, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import React from "react";
import { useHistory, Link } from "react-router-dom";
import "./Header.css";

const Header = ({ children, hasHiddenAuthButtons }) => {

  const history=useHistory();

  const logout=()=>{

    localStorage.clear();
    window.location.reload();

  };


    if(hasHiddenAuthButtons)
    {
      return (
       
        <Box className="header">
          <Box className="header-title">
              <img src="logo_light.svg" alt="QKart-icon"></img>
          </Box>
          <Button
            className="explore-button"
            startIcon={<ArrowBackIcon />}
            variant="text"
            onClick={() => history.push("/")}
          >
           Back to explore
          </Button>
        </Box>
      );
    }

    return (
      <Box className="header">
        <Box className="header-title">
            <img src="logo_light.svg" alt="QKart-icon"></img>
        </Box>
          {children}
        <Stack direction="row" spacing={2} alignItems="center">


          {localStorage.getItem('token') ? 
          <>
            <Avatar
          src="avatar.png"
          alt={localStorage.getItem('username')}
          />
            <p>{localStorage.getItem('username')}</p>

            <Button
              // startIcon={<ArrowBackIcon />}
              variant="contained"
              onClick={logout}
            >
              Logout
            </Button>
          </>  
          :  
          <>
            <Button
              // startIcon={<ArrowBackIcon />}
              variant="text"
              onClick={()=>{
                history.push("/login");
              }}
            >
              Login
            </Button>

            <Button
              // startIcon={<ArrowBackIcon />}
              variant="contained"
              onClick={()=>{
                history.push("/register");
              }}
            >
              Register
            </Button>
          </>}


        </Stack>
      </Box>
    );

    
};

export default Header;
