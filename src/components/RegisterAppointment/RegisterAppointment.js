import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import './RegisterAppointment.scss';

const RegisterAppointment = () => {
  const [userData, setUserData] = useState({});

  useEffect(() => {
    const fetchDataUserByType = async () => {
      try {
        const verifyCode = localStorage.getItem('verifyCode');
        const response = await fetch(`http://localhost:3000/api/v1/users/get-user-by-verify-code/${verifyCode}`);
        const jsonData = await response.json();
        setUserData(jsonData);

        // Aquí establecemos el autor en el estado de publicación
        setAppointment(prevState => ({
          ...prevState,
          appointmentUser: jsonData.id // Asegúrate de que jsonData tenga el formato esperado
        }));
      } catch (error) {
        console.error('Error fetching datos del usuario:', error);
      }
    };
    fetchDataUserByType();
    const intervalId = setInterval(fetchDataUserByType, 1000);
    return () => clearInterval(intervalId);
  }, []); 


  const [appointment, setAppointment] = useState({
    nameAppointment: "",
    stateAppointment: "PENDING", // Valor por defecto
    dateStart: "",
    descriptionAppointment: "",
    appointmentUser:"",
    linkAppointment: "",
  });
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment({ ...appointment, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviado(true);

    // Validación del formulario
    if (!appointment.nameAppointment || !appointment.dateStart || !appointment.descriptionAppointment) {
      setError("Por favor completa todos los campos requeridos.");
      return;
    }
    console.log(appointment)
    try {
      const response = await fetch("http://localhost:3000/api/v1/appointments/new-appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointment),
      });
      
      if (response.ok) {
        setAppointment({
          nameAppointment: "",
          stateAppointment: "PENDING",
          dateStart: "",
          descriptionAppointment: "",
          appointmentUser:`${userData.id}`,
          linkAppointment: ""
        });
        alert("¡Felicidades! Has creado un nueva cita.");
      } else {
        const json = await response.json();
        setError(json.body.error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="contenedor">
      <form onSubmit={handleSubmit} className="formulario">
        <h1 className="titulo">Creando Cita</h1>
        {!!error && <div className="mensaje-error">{error}</div>}
        <div className="grupo-formulario">
          <label className="etiqueta">Titulo de la cita *</label>
          <input
            className={`entrada-formulario ${enviado && !appointment.nameAppointment && 'error'}`}
            type="text"
            name="nameAppointment"
            onChange={handleChange}
            value={appointment.nameAppointment}
            required
          />
        </div>
        <div className="grupo-formulario">
          <label className="etiqueta">Estado *</label>
          <select
            className={`entrada-formulario ${enviado && !appointment.stateAppointment && 'error'}`}
            name="stateAppointment"
            onChange={handleChange}
            value={appointment.stateAppointment}
            required
          >
            <option value="En formulación">PENDING</option>
            <option value="En proceso">CANCELLED</option>
            <option value="Finalizado">POSTPONED</option>
            <option value="En revisión">IN_PROGRESS</option>
          </select>
        </div>
        <div className="grupo-formulario">
          <label className="etiqueta">Fecha de la cita *</label>
          <input
            className={`entrada-formulario ${enviado && !appointment.dateStart && 'error'}`}
            type="date"
            name="dateStart"
            onChange={handleChange}
            value={appointment.dateStart}
            required
          />
        </div>
        <div className="grupo-formulario">
          <label className="etiqueta">Descripción de la cita*</label>
          <textarea
            className={`entrada-formulario ${enviado && !appointment.descriptionAppointment && 'error'}`}
            name="descriptionAppointment"
            onChange={handleChange}
            value={appointment.descriptionAppointment}
            required
          ></textarea>
        </div>
        <div className="grupo-formulario">
          <label className="etiqueta">Link de la cita *</label>
          <input
            className={`entrada-formulario ${enviado && !appointment.linkAppointment && 'error'}`}
            type="text"
            name="linkAppointment"
            onChange={handleChange}
            value={appointment.linkAppointment}
          />
        </div>
        <button className="boton-formulario">Crear Cita</button>
      </form>
    </div>
  );
}
export default RegisterAppointment;