import React, { useEffect, useState } from 'react';
import Logo from '../../assests/images/solutions_systemssas_logo.jpg';
import { Link } from 'react-router-dom';
import { FiUser, FiHome, FiHelpCircle, FiSearch, FiPlus, FiLogOut, FiChevronLeft, FiChevronRight, FiInstagram, FiFacebook, FiX } from 'react-icons/fi';
import CampaignIcon from '@mui/icons-material/Campaign';
import "./DashboardAdmin.scss";


const DashboardAdmin = () => {
  const [publications, setPublications] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 3;

  useEffect(() => {
      fetch(`http://localhost:3000/api/v1/appointments`)
        .then(response => response.json())
        .then(data => setPublications(data))
        .catch(error => console.error('Error fetching appointments:', error));
  }, []);

  const logout = async () => {
    try {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("verifyCode");
      window.location.href = "/"; 
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const handleClose = () => {
    const universityInfo = document.querySelector('.university-info');
    if (universityInfo) {
      universityInfo.style.display = 'none'; 
    }
  };  

  const handlePrevClick = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - itemsPerPage);
    }
  };

  const handleNextClick = () => {
    if (startIndex + itemsPerPage < publications.length) {
      setStartIndex(startIndex + itemsPerPage);
    }
  };

  return (
    <div className='dashboard-container'>
      <div className='sidebar'>
        <div className='logo-container'>
          <img src={Logo} alt="Logo" className='logo'/>
          <h1>Sys</h1>
        </div>
        <div className='nav-links'>
          <Link to="/dashboard_general" className='nav-link'><FiHome className='nav-icon'/>Inicio</Link>
          <Link to="/register-appointment" className='nav-link'><FiPlus className='nav-icon'/>Crear Cita</Link>
          <Link to="/myappointment" className='nav-link'><FiSearch className='nav-icon'/>Ver Citas Propias</Link>
          <Link to="/users" className='nav-link'><FiUser className='nav-icon'/>Lista de Usuarios</Link>
        </div>
        <button className='logout-button' onClick={logout}><FiLogOut className='nav-icon'/>Cerrar Sesión</button>
        <div className="university-info">
          
        </div>
      </div>
      <div className='main-content'>
        <h1>Bienvenido a tu plataforma de citas</h1>
        <p>Explora las opciones disponibles en el menú lateral para acceder a diferentes secciones y funcionalidades.</p>
        <p>Desarrollado por: Gerardo Antonio Sanchez Pinilla y Jhonatan Tamayo Suarez</p>
        <div className='floating-buttons'>
          <Link to="/register-publication" className='create-publication-button'>
            <CampaignIcon className='create-icon' />
          </Link>
          <Link to="/register-project" className='create-project-button'>
            <FiPlus className='create-icon' />
          </Link>
        </div>
        <div className='projects-container'>
          <h2>Citas Recientes</h2>
          <div className='projects-wrapper'>
            <button className='prev-button' onClick={handlePrevClick}><FiChevronLeft className='arrow-icon'/></button>
            <div className='project-carousel'>
              {Array.isArray(publications) && publications.slice(startIndex, startIndex + itemsPerPage).map(project => (
                <div className='project-card' key={project.id}>
                  <img src={Logo} alt={project.nameProject} />
                  <div className='project-details'>
                    <h3>{project.name_appointment}</h3>
                    <p>{project.description_appointment}</p>
                    <p>{project.state_appointment}</p>
                    <p>{project.link_appointment}</p>
                    <p>{"Para más información enviar mensaje a : " + project.contact}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className='next-button' onClick={handleNextClick}><FiChevronRight className='arrow-icon'/></button>
          </div>
        </div>
        <div className='social-section'>
          <a href="https://www.instagram.com/"><FiInstagram className='social-icon' /></a>
          <a href="https://www.facebook.com/"><FiFacebook className='social-icon' /></a>
          <button className='close-button' onClick={handleClose}><FiX /></button>
        </div>
      </div>
    </div>
  );
}

export default DashboardAdmin;