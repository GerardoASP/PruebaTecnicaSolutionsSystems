import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage/WelcomePage';
import RegisterForm from './components/RegisterForm/RegisterForm';
import LoginForm from './components/LoginForm/LoginForm';
import DashboardGeneral from './pages/DashboardGeneral/DashboardGeneral';
import DashboardAdmin from './pages/DashboardAdmin/DashboardAdmin';
import RegisterAppointment from './components/RegisterAppointment/RegisterAppointment';

function App() {
  return (
   <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<WelcomePage />}/>
          <Route path="/register" element={<RegisterForm />}/>
          <Route path="/register_appointment" element={<RegisterAppointment />}/>
          <Route path="/login" element={<LoginForm />}/>
          <Route path="/dashboard_general" element={<DashboardGeneral />}/>
          <Route path="/dashboard_admin" element={<DashboardAdmin />}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
