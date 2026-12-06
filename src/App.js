import React from "react";
import { Route, Switch } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import ipConfig from "./ipConfig.json";
import theme from "./theme";
import Login from "./components/Login";
import Register from "./components/Register";
import Products from "./components/Products";
import Checkout from "./components/Checkout";
import Thanks from "./components/Thanks";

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
          <Route path="/checkout" component={Checkout} />
          <Route path="/thanks" component={Thanks} />
        </Switch>
      </div>
    </ThemeProvider>
  );
}

export default App;
