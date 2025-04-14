import Register from "./components/Register";
// import Login from "./components/Login";
import ipConfig from "./ipConfig.json";

export const config = {
  endpoint: `http://${ipConfig.workspaceIp}:8082//api/v1`,
};

function App() {
  return (
    <div className="App">
          {/* <Register /> */}
          <Login />
    </div>
  );
}

export default App;
