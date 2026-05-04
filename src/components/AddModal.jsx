import React from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import Uploader from './Uploader';



export default function AddModal({
    open,
  setOpen,
  addUser,
  name,
  setName,
  desc,
  setDesc,
  file,
  setFile,
}) {
    
  return (
     <Dialog
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog"
    >
      <DialogTitle id="alert-dialog-title">{"Add new todo"}</DialogTitle>
      <DialogContent>
        <Uploader onChange={(e) => setFile(e.target.files[0])} />
        <TextField
          value={name}
          onChange={(e) => setName(e.target.value)}
          label="Name"
        />
        <TextField
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          label="Description"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpen(false)} autoFocus>
          Disagree
        </Button>
        <Button onClick={addUser}>Agree</Button>
      </DialogActions>
    </Dialog>
  )
}
