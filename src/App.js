import React from "react";
import Login from "./components/Login";
// import Register from "./components/Register";
import ipConfig from "./ipConfig.json";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";

export const config = {
  endpoint: ipConfig.backendEndpoint || `http://${ipConfig.workspaceIp}:8082/api/v1`,
import Register from "./components/Register";
import ipConfig from "./ipConfig.json";
import { Route, Switch } from "react-router-dom";
import Login from "./components/Login";
import Products from "./components/Products";

export const config = {
  //  endpoint: ipConfig.backendEndpoint || `http://${ipConfig.workspaceIp}:8082/api/v1`,
};

function App() {
  return (
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        <div className="App">
          {/* <Register /> */}
          <Login />
        </div>
      </ThemeProvider>
    </React.StrictMode>
  );
}

export default App;
    <div className="App">
      {/* TODO: CRIO_TASK_MODULE_LOGIN - To add configure routes and their mapping */}
          <Register />
    </div>
  );
}

export default App;
