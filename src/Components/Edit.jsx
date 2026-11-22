import React from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import { Stack } from '@mui/material';
import { useRef } from 'react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  display:'flex',
  flexDirection:'column',
  boxShadow: 24,
  maxHeight: '90vh',
  overflowY: 'auto',
  p: 4,
};

const Edit = ({resumeDetails,setResumeDetails}) => {
  console.log(resumeDetails)
    const skillRef = useRef()
     const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const addSkill =(skills)=> {
    console.log(skills);
    
  }
  return (
    <div>
      <Button onClick={handleOpen}>Edit</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Paper elevation={3}>
               <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
           Edit resume
          </Typography>
          <Typography variant='h6'>
            basic informations
          </Typography>
            <TextField value={resumeDetails.name} onChange={(e)=>setResumeDetails({...resumeDetails,name:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
             <TextField value={resumeDetails.location} onChange={(e)=>setResumeDetails({...resumeDetails,location:e.target.value})} sx={{width:'750px'}} id="filled-basic" label="Location" variant="standard" />
            <TextField value={resumeDetails.jobTitle} id="standard-basic" label="Choose Job Title" variant="standard" />
          <Typography variant='h6'>
            Contact details
          </Typography>
          <TextField value={resumeDetails.email} onChange={(e)=>setResumeDetails({...resumeDetails,email:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
          <TextField value={resumeDetails.contactNumber} onChange={(e)=>setResumeDetails({...resumeDetails,contactNumber:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
          <TextField value={resumeDetails.github} onChange={(e)=>setResumeDetails({...resumeDetails,github:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
          <Typography variant='h6'>
            Education Details
          </Typography>
            <TextField value={resumeDetails.degree} onChange={(e)=>setResumeDetails({...resumeDetails,degree:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
            <TextField value={resumeDetails.college} onChange={(e)=>setResumeDetails({...resumeDetails,college:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
            <TextField value={resumeDetails.year} onChange={(e)=>setResumeDetails({...resumeDetails,yea:e.target.value})} id="standard-basic" label="FullName" variant="standard" />
          <Typography variant='h4' sx={{fontWeight:'bold'}}>
            Skills
          </Typography>
          <Stack direction="row" spacing={2} sx={{display:'flex',alignItems:'center'}}>
               <TextField inputRef={skillRef} onChange={(e)=>setResumeDetails({...resumeDetails,skills:e.target.value})} id="standard-basic" label="skill" variant="standard" />
              <Button onClick={()=>addSkill(skillRef)} variant="outlined" sx={{width:'10px',height:'40px',color:'brown'}}>Add</Button>
          {
            resumeDetails?.skills?.map(item=>(
              <Button>{item}</Button>
            ))
          }
          </Stack>
        </Box>
        </Paper>
      </Modal>
    </div>
  )
}

export default Edit
