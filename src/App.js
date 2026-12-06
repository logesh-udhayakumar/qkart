import React from "react";
import { Route, Switch } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import ipConfig from "./ipConfig.json";
import theme from "./theme";
import Login from "./components/Login";
import Register from "./components/Register";
import Products from "./components/Products";

export const config = {
  endpoint:
    ipConfig.backendEndpoint || `http://${ipConfig.workspaceIp}:8082/api/v1`,
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        {/* TODO: CRIO_TASK_MODULE_LOGIN - To add configure routes and their mapping */}
        <Switch>
          <Route exact path="/" component={Products} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
        </Switch>
      </div>
    </ThemeProvider>
  );
}

export default App;
