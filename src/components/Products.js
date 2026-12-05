import { Search, SentimentDissatisfied } from "@mui/icons-material";
import {
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
} from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import React, { useEffect, useState } from "react";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";
import "./Products.css";



const Products = () => {







  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Header />
      <Box className="hero" flexGrow={1}>
        <p className="hero-heading">
          India’s <span className="hero-highlight">FASTEST DELIVERY</span> to your door step
        </p>
      </Box>
      <Footer />
    </Box>
  );
};

export default Products;
