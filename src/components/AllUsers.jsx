import React, { useEffect, useState } from 'react'
import { getUsers, deleteUser } from '../service/api';
import { Link } from 'react-router-dom';
import { TableBody, TableCell, TableHead, TableRow, Table, styled, Button } from '@mui/material';

const Maintable = styled(Table)`
   width: 90%;
   margin: 50px 0 0 50px;
`;

const Thead = styled(TableHead)`
    background: #000000;
`;

const Tcell = styled(TableCell)`
    color: #ffffff;
    font-size: 18px;
    font-weight: 700;

`;

const Btn = styled(Button)`
   
   background-color: #126fbbff;
   color: #ffffff;
   margin: 0 20px  0 0;

`;

const Btn2 = styled(Button)`
   
   background-color: #df0808ff;
   color: #ffffff;

`;




const AllUsers = () => {

    const [users, setUsers] = useState([]);


    useEffect (() => {
        getAllUsers();

    }, []);
  
    const getAllUsers = async() => {
        const response = await getUsers();
        
        setUsers(response.data);
    }

    const deleteUserData = async(id) => {
        await deleteUser(id);
        getAllUsers();
    }

  return (
    <Maintable>
        <Thead>
            <TableRow>
                <Tcell>id</Tcell>
                <Tcell>name</Tcell>
                <Tcell>username</Tcell>
                <Tcell>phone no.</Tcell>
                <Tcell>mail</Tcell>
                <Tcell>mail</Tcell>

            </TableRow>
        </Thead>
            <TableBody>
                {

                   users.map(user => (

                  <TableRow>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                        <Btn component={Link} to={`/edit/${user.id}`} >Edit</Btn>
                        <Btn2 component={Link} onClick={() => deleteUserData(user.id)}>Delete</Btn2>

                    </TableCell>


                  </TableRow>

                   ))


                }
               
            </TableBody>
        
    </Maintable>
  )
}

export default AllUsers



