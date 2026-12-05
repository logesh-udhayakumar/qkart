import { Avatar, Button, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import React from "react";
import { useHistory } from "react-router-dom";
import "./Header.css";

const Header = ({ children, hasHiddenAuthButtons }) => {
  const history = useHistory();
  const username = localStorage.getItem("username");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("balance");
    history.push("/");
    window.location.reload();
  };

  return (
    <Box className="header">
      <Box className="header-title">
        <img src="logo_light.svg" alt="QKart-icon" />
      </Box>
      {children}

      {hasHiddenAuthButtons ? (
        // Login / Register pages
        <Button
          className="explore-button"
          startIcon={<ArrowBackIcon />}
          variant="text"
          onClick={() => history.push("/")}
        >
          Back to explore
        </Button>
      ) : username ? (
        // Logged in
        <Stack direction="row" spacing={1} alignItems="center">
          <Avatar src="avatar.png" alt={username} />
          <p className="username-text">{username}</p>
          <Button variant="text" onClick={logout}>Logout</Button>
        </Stack>
      ) : (
        // Logged out → the buttons from your design
        <Stack direction="row" spacing={1}>
          <Button variant="text" onClick={() => history.push("/login")}>Login</Button>
          <Button variant="contained" onClick={() => history.push("/register")}>Register</Button>
        </Stack>
      )}
    </Box>
  );
};

export default Header;