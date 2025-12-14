
import Login from "./components/Login";
import Register from "./components/Register";
import Checkout from "./components/Checkout";
import Thanks from "./components/Thanks";
import ipConfig from "./ipConfig.json";
import {BrowserRouter, Route, Switch } from "react-router-dom";
import Products from "./components/Products";

// export const config = {
//   endpoint: `http://${ipConfig.workspaceIp}:8082/api/v1`,
// };

export const config = {
  endpoint: `https://vinitrock40-me-qkart-frontend-v2-2.onrender.com/api/v1`,
};

function App() {
  return (
    <div className="App">

        <BrowserRouter>
                <Switch>
                    <Route exact path="/" component={Products}/>
                    <Route exact path="/register" component={Register}/>
                    <Route exact path="/login" component={Login}/>
                    <Route exact path="/checkout" component={Checkout} />
                    <Route exact path="/thanks" component={Thanks} />
                </Switch>
        </BrowserRouter>
        
    </div>
  );
}

export default App;
