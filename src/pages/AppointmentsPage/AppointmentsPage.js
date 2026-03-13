import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, Modal, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import GitHubIcon from '@mui/icons-material/GitHub';
import './AppointmentsPage.scss';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [appointmentsPerPage] = useState(5);

  useEffect(() => {
    fetch('https://bansobackend-production.up.railway.app/api/v1/projects')
      .then(response => response.json())
      .then(data => setAppointments(data));
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const filteredProjects = appointments.filter(appointment => {
    return appointment.nameAppointment.toLowerCase().includes(searchTerm.toLowerCase()) ||
           appointment.descriptionAppointment.toLowerCase().includes(searchTerm.toLowerCase()) ||
           appointment.stateAppointment.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleDelete = async (_id) => {
    try {
      const response = await fetch(`https://bansobackend-production.up.railway.app/api/v1/projects/${_id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });
      if (response.status === 204) {
        setProjects(projects.filter(project => project._id !== _id));
      } else {
        console.log("Deletion failed");
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const indexOfLastAppointment = currentPage * appointmentsPerPage;
  const indexOfFirstAppointment = indexOfLastAppointment - appointmentsPerPage;
  const currentAppointments = filteredProjects.slice(indexOfFirstAppointment, indexOfLastAppointment);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className='projects-view'>
      <Typography variant="h2" style={{ marginBottom: '20px' }}>Lista de Proyectos</Typography>
      <Box className="search-container" style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Buscar" 
          value={searchTerm}
          onChange={handleSearch}
          style={{ marginRight: '10px', padding: '8px', borderRadius: '5px', border: '1px solid #ccc', width: '200px' }}
        />
        <Button variant="contained" color="primary" style={{ padding: '8px' }}>
          <SearchIcon />
        </Button>
      </Box>
      <table>
        <thead>
          <tr>
            <th>Titulo</th>
            <th>Descripción Cita</th>
            <th>Estado Cita</th>
          </tr>
        </thead>
        <tbody>
          {currentAppointments && currentAppointments.length > 0 ? (
            currentAppointments.map((appointment) => (
              <tr key={appointment._id}>
                <td>{appointment.nameAppointment}</td>
                <td>{appointment.descriptionAppointment}</td>
                <td>{appointment.stateAppointment}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No hay citas en la base de datos</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AppointmentsPage;