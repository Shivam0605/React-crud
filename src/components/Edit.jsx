import { FormControl, FormGroup, Input, InputLabel, Button, styled, Typography } from '@mui/material'
import { useEffect, useState } from 'react';
import { editUser, getUsers } from '../service/api';
import { useNavigate, useParams } from 'react-router-dom';

const FormOut = styled(FormGroup)`
   width: 50%; 
   margin: 5% 0 0 25%;
   & > * {
   margin-top: 20px; 
   }
`;

const IncreaseType = styled(Typography)`
   font-size:40px;
`;

const Btn = styled(Button)`
   margin-top: 30px;
   background-color: #126fbbff;
   color: #ffffff;
`;


const initialValues = {
    name: "",
    username: "",
    email: "",
    phone: ""
}



const Edit = () => {
    const [user,setUser] = useState(initialValues);
    const {name, username, email, phone} = user;

    const {id} = useParams();
    const navigate = useNavigate();

    useEffect( ()=>  {
      loadUserData();
    },[])
     
    const loadUserData = async() => {
        const response =  await getUsers(id);
        setUser(response.data);
    }

     const onValueChange = (e) => {
        setUser({...user, [e.target.name] : e.target.value})
     }


     const editUserDetails = async () => {
        await editUser(user);
        navigate('/all');
     }
  return (
   
    <FormOut>
        <IncreaseType>Edit User</IncreaseType>
        <FormControl>
            <InputLabel>  Name  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name= 'name' value={name}/>
        </FormControl>

        <FormControl>
            <InputLabel>  Username  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name='username'value={username}/>
        </FormControl>


        <FormControl>
            <InputLabel>  Email  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name='email' value={email}/>
        </FormControl>



        <FormControl>
            <InputLabel>  Phone  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name='phone' value={phone}/>
        </FormControl>

        <Btn onClick={() => editUserDetails()}>Edit User</Btn>

    </FormOut>
  )
}

export default Edit