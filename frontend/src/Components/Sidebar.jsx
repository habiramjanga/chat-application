import React, { useState,useEffect } from 'react'
import withAuthentication from '../utils/withAuthentication'
import axios from 'axios';
import { LinearProgress,List,Box } from '@mui/material';
import UserItem from './UserItem';

function Sidebar() {

  const BASE_URL = "http://127.0.0.1:8000/";
  const [userList,setUserList] = useState([]);
  const [userLoader,setUserLoader] = useState(true);

  const getAuthTokenFromCookie = () => {
    const cookies = document.cookie.split(';');
    for(const cookie of cookies){
      const [name, value] = cookie.trim().split('=');
      if (name === 'token') {
        return value;
      }
    }
    return null;
  };

  useEffect(() => {
    const token = getAuthTokenFromCookie();
    if (token) {
      axios.get(`${BASE_URL}api/chat/users/`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      .then(response => {
        setUserList(response.data);
        setUserLoader(false);
        console.log('User List:', response.data);
      })
      .catch(error => {
        console.error('Error fetching user list:', error);
      });
    }else{
      console.log("No token found");
    }
  }, []);

  return (
    <div className='sidebar'>
      {userLoader ? (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      ) : (
        <List sx={{width: '100%', maxWidth: 360, bgcolor: 'background.paper'}}>
          {userList.map((user,index) => (
            <UserItem email={user.email} 
            username={`${user.first_name} ${user.last_name}`}
            id={user.id} key={index} />
          ))}
        </List>
      )}
    </div>
  )
}

export default withAuthentication(Sidebar)