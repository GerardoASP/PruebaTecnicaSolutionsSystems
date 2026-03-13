import React from 'react';
import Logo from '../../assests/images/solutions_systemssas_logo.jpg';
import { Link } from 'react-router-dom';
import { FaUserPlus, FaSignInAlt, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'; // Importamos iconos de FontAwesome
import './WelcomePage.scss';

const WelcomePage = () => {
  return (
    <div className='welcome-page'>
      <div className='welcome-page__content'>
        <div className='welcome-page__logo'>
          <img src={Logo} alt="Logo" className='welcome-page__logo-icon' />
        </div>
        <h1 className='welcome-page__title'>Bienvenidos a la beta de Sys</h1>
        <p className='welcome-page__description'>Plataforma de citas</p>
      </div>
      <div className='welcome-page__actions'>
        <Link to="/register" className='welcome-page__button-link'>
          <button type='submit' className='welcome-page__button welcome-page__button--register'>
            <FaUserPlus className='welcome-page__icon' />
            <span>Registro</span>
          </button>
        </Link>
        <Link to="/login" className='welcome-page__button-link'>
          <button type='submit' className='welcome-page__button welcome-page__button--login'>
            <FaSignInAlt className='welcome-page__icon' />
            <span>Iniciar sesión</span>
          </button>
        </Link>
        <Link to="/dashboard_general" className='welcome-page__button-link'>
          <button type='submit' className='welcome-page__button welcome-page__button--login'>
            <FaSignInAlt className='welcome-page__icon' />
            <span>Dashboard 1 General</span>
          </button>
        </Link>
        <Link to="/dashboard_admin" className='welcome-page__button-link'>
          <button type='submit' className='welcome-page__button welcome-page__button--login'>
            <FaSignInAlt className='welcome-page__icon' />
            <span>Dashboard 2 General</span>
          </button>
        </Link>
      </div>
      <div className='welcome-page__feature'>
        <h2 className='welcome-page__feature-title'>Descubre nuestras ventajas</h2>
        <p className='welcome-page__feature-description'>En Sys ofrecemos un ambiente acogedor</p>
      </div>
      <div className='welcome-page__footer'>
        <div className='welcome-page__footer-content'>
          Desarrollado por : Gerardo Antonio Sánchez Pinilla
        </div>
        <div className='welcome-page__footer-content'>
          Ingeniero de sistemas
        </div>
      </div>
    </div>
  )
}

export default WelcomePage;