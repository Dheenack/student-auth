import Login from "./Login";
import Register from "./Register";

function App() {
  return (
    <div className="container mt-5">
      <h2>Django Authentication Demo</h2>

      <Register />
      <hr />
      <Login />
    </div>
  );
}

export default App;