import { Avatar, Button, Card, CardContent, Typography } from '@mui/material'
import React from 'react'
import { IMAGE_URL } from './Config'


export default function Item(props) {
let {item, onDelete, onEdit} = props
    return (
    <div>
    <Card
    sx={{
        width:200,
        display:'flex ',
        flexDirection:'column',
        alignItems:'center',
        gap:2,
    }}
    >
        <Avatar
        sx={{width:56, height:56,}}
         src={`${IMAGE_URL}${item.images?.[0]?.imageName}`}
        />
        <CardContent>
        <Typography sx={{fontSize:14}}>{item.name}</Typography>
        <Typography sx={{fontSize:12}}>{item.description}</Typography>
        <p>{item.isCompleted?"Completed" : "Not Completed"}</p>
        <Button onClick={onDelete} color='error' variant='outlined'>
            Delete
        </Button>
        <Button onClick={onEdit} color='primery' variant='outline'>
          Edit
        </Button>
        </CardContent>
        </Card>
    </div>
  )
}
