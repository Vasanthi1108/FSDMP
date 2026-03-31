import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddProperty from "./pages/AddProperty";
import EditProperty from "./pages/EditProperty";

function App() {

  return (

    <Router>

      <Routes>

        <Route path="/" element={<Login/>} />

        <Route path="/register" element={<Register/>} />

        <Route path="/dashboard" element={<Dashboard/>} />

        <Route path="/add" element={<AddProperty/>} />

        <Route path="/edit/:id" element={<EditProperty/>} />

      </Routes>

    </Router>

  );

}

export default App;