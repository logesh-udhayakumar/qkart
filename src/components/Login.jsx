import React from "react";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      minHeight="100vh"
    >
      <Box className="content">
        <Stack spacing={2} className="form">
          <Typography variant="h5" className="title">
            Login
          </Typography>
          <TextField
            id="username"
            label="username"
            variant="outlined"
            title="Username"
            name="username"
            placeholder="Enter Username"
            fullWidth
          />
          <TextField
            id="password"
            label="password"
            variant="outlined"
            type="password"
            title="Password"
            name="password"
            placeholder="Enter Password"
            fullWidth
          />
          <Button
            className="button"
            variant="contained"
            color="primary"
          >
            LOGIN TO QKART
          </Button>
          <p className="secondary-action">
            Don’t have an account?{" "}
            <Link className="link" to="/register">
              Register now
            </Link>
          </p>
        </Stack>
      </Box>
    </Box>
  );
};

export default Login;