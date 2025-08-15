import { FormControl, FormGroup, Input, InputLabel, Button, styled, Typography } from '@mui/material'
import { useState } from 'react';
import { addUser } from '../service/api';
import { useNavigate } from 'react-router-dom';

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



const AddUser = () => {
    const [user,setUser] = useState(initialValues);
    const {name, username, email, phone} = user;

    const navigate = useNavigate();

     const onValueChange = (e) => {
        setUser({...user, [e.target.name] : e.target.value})
     }


     const addUserDetails = async () => {
        await addUser(user);
        navigate('/all');
     }
  return (
   
    <FormOut>
        <IncreaseType>Add User</IncreaseType>
        <FormControl>
            <InputLabel>  Name  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name= 'name'/>
        </FormControl>

        <FormControl>
            <InputLabel>  Username  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name='username'/>
        </FormControl>


        <FormControl>
            <InputLabel>  Email  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name='email'/>
        </FormControl>



        <FormControl>
            <InputLabel>  Phone  </InputLabel>
               <Input onChange={(e) => onValueChange(e)} name='phone'/>
        </FormControl>

        <Btn onClick={() => addUserDetails()}>Add User</Btn>

    </FormOut>
  )
}

export default AddUser