import { Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import MyApplications from "./pages/MyApplications";
import CreateJob from "./pages/CreateJob";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import EditJob from "./pages/EditJob";


export default function App() {
 return(
  <>
    <Navbar/>
    <Routes>
      <Route path="/login" element={
            <Login/>
      }/>
      <Route path="/" element={
        <ProtectedRoute>
          <Home/>
        </ProtectedRoute>
      }/>
      <Route path="/register" element={
          <Register/>
      }/>
      <Route path="/MyApplications" element={
        <ProtectedRoute role="student"> 
          <MyApplications/>
        </ProtectedRoute>
      }>
      </Route>
      <Route path="/CreateJob" element={
        <ProtectedRoute>
          <CreateJob/>
        </ProtectedRoute>
      }>
      </Route>
      <Route path="/RecruiterDashboard" element={
        <ProtectedRoute role="recruiter">
          <RecruiterDashboard/>
        </ProtectedRoute>
      }></Route>
      <Route path="/EditJob/:id" element={
        <EditJob/>
      }></Route>
    </Routes>
  </>
);
}

