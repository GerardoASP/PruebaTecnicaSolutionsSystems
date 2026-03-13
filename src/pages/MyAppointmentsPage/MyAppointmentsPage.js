import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, Modal, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import GitHubIcon from '@mui/icons-material/GitHub';
import './MyAppointmentsPage.scss';

const MyAppointmentsPage = () => {
  const [userData, setUserData] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [appointmentsPerPagePerPage] = useState(5);

  useEffect(() => {
    const fetchDataUserByType = async () => {
      try {
        const verifyCode = localStorage.getItem('verifyCode');
        const response = await fetch(`https://bansobackend-production.up.railway.app/api/v1/users/get-user-by-verify-code/${verifyCode}`);
        const jsonData = await response.json();
        setUserData(jsonData);

      } catch (error) {
        console.error('Error fetching data2:', error);
      }
    };
    fetchDataUserByType();
    const intervalId = setInterval(fetchDataUserByType, 1000);
    return () => clearInterval(intervalId);
  }, []); 

  useEffect(() => {
    const verifyCode = localStorage.getItem('verifyCode');
    fetch(`https://bansobackend-production.up.railway.app/api/v1/users/${verifyCode}/projects`)
      .then(response => response.json())
      .then(data => setAppointments(data));
  }, [userData]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const filteredAppointments = appointments.filter(appointment => {
    return appointment.nameAppointment.toLowerCase().includes(searchTerm.toLowerCase()) ||
           appointment.descriptionAppointment.toLowerCase().includes(searchTerm.toLowerCase()) ||
           appointment.stateAppointment.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleDelete = async (_id) => {
    const verifyCode = localStorage.getItem('verifyCode');
    try {
      const response = await fetch(`https://bansobackend-production.up.railway.app/api/v1/projects/${_id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify({"userVerifyCode":verifyCode})
      });
      if (response.status === 204) {
        setAppointments(appointments.filter(appointment => appointment._id !== _id));
      } else {
        console.log("Deletion failed");
      }
    } catch (error) {
      console.log(error);
    }
  }

  const indexOfLastAppointment = currentPage * appointmentsPerPage;
  const indexOfFirstAppointment = indexOfLastProject -appointmentsPerPage;
  const currentAppointments = filteredAppointments.slice(indexOfFirstAppointment, indexOfLastAppointment);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className='projects-view'>
      <Typography variant="h2" style={{ marginBottom: '20px' }}>Lista de Mis Citas</Typography>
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
            <th>Titulo de la cita</th>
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
                <td>
                  <IconButton onClick={() => handleDelete(appointment._id)}>
                    <DeleteIcon />
                  </IconButton>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No tienes citas propias en la base de datos</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="pagination">
        {filteredAppointments.length > appointmentsPerPage && (
          <ul>
            {Array.from({ length: Math.ceil(filteredAppointments.length / appointmentsPerPagePerPage) }).map((_, index) => (
              <li key={index}>
                <button onClick={() => paginate(index + 1)} style={{ padding: '8px', margin: '5px', borderRadius: '5px', border: '1px solid #ccc', background: currentPage === index + 1 ? '#63C2DE' : 'transparent', color: currentPage === index + 1 ? '#fff' : '#333' }}>{index + 1}</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MyAppointmentsPage;