import React from 'react'
import { Avatar, ListItem, ListItemAvatar, ListItemText } from '@mui/material'
import ImageIcon from '@mui/icons-material/Image';
import { Link } from 'react-router-dom';

function UserItem(props) {

    const userProfileUrl = `/users/${props.id}`;

    return (
        <Link to={userProfileUrl}>
            <ListItem>
                <ListItemAvatar>
                    <Avatar>
                        <ImageIcon />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText primary={props.username} secondary={props.email} />
            </ListItem>
        </Link>
    )
}

export default UserItem