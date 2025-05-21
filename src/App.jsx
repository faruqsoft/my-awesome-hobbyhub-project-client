import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import AllGroups from "./pages/AllGroups";
import MyGroups from "./pages/MyGroups";
import CreateGroup from "./pages/CreateGroup";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from './routes/PrivateRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="groups" element={<AllGroups />} />
        
        <Route path="myGroups" element={<MyGroups />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<h1 className="text-center text-2xl mt-10">404 Not Found</h1>} />
        <Route path="createGroup" element={<PrivateRoute><CreateGroup /></PrivateRoute>} />
        <Route path="myGroups" element={<PrivateRoute><MyGroups /></PrivateRoute>} />
      </Route>
    </Routes>
  );
}

export default App;
