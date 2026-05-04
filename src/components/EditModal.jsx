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

export default function EditModal({
     openEdit,
  setOpenEdit,
 handleOpenEdit,
  nameEdit,
  setNameEdit,
  descEdit,
  setDescEdit,
  fileEdit,
  setFileEdit,
}) {
  return (
     <Dialog
      open={openEdit}
      onClose={() => setOpenEdit(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog"
    >
      <DialogTitle id="alert-dialog-title">{"Edit todo"}</DialogTitle>
      <DialogContent>
        <Uploader onChange={(e) => setFileEdit(e.target.files[0])} />
        <TextField
          value={nameEdit}
          onChange={(e) => setNameEdit(e.target.value)}
          label="Name"
        />
        <TextField
          value={descEdit}
          onChange={(e) => setDescEdit(e.target.value)}
          label="Description"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenEdit(false)} autoFocus>
          Disagree
        </Button>
        <Button onClick={handleOpenEdit}>Agree</Button>
      </DialogActions>
      </Dialog>
  )
}
