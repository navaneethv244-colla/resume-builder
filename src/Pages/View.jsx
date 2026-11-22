import React, { useEffect, useState } from 'react'
import Preview from '../Components/Preview'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import EditIcon from '@mui/icons-material/Edit';
import { useParams } from 'react-router-dom'
import HomeIcon from '@mui/icons-material/Home';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Edit from '../Components/Edit';
import { viewResumeAPI } from '../services/apiServices';


const View = () => {
  const [resumeDetails,setResumeDetails]=useState({})
  const {id} = useParams()
  console.log(id)
  
  const getResume = async(id)=>{
    try{
      const res = await viewResumeAPI(id)
      console.log(res);
      setResumeDetails(res.data)
      console.log(resumeDetails)
    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    getResume(id)
  },[id])
  return (
    <Box sx={{
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      p: 2,
      overflowX: 'hidden'
    }}>

      <Paper
        elevation={4}
        sx={{
          width: '100%',
          maxWidth: '800px',
          minWidth: 0,
          p:4,
          overflowWrap: 'break-word',
          boxSizing: 'border-box'
        }}
      >
       <Stack spacing={2} direction="row" sx={{display:'flex',justifyContent:'center'}}>
      <Button variant="text"><SimCardDownloadIcon/> Dowmload CV</Button>
   <Edit resumeDetails={resumeDetails} setResumeDetails={setResumeDetails}/>
      <Button variant="text"><HomeIcon/>Home</Button>
    </Stack>
   
        <h6>{resumeDetails.name}</h6>
        <h6>{resumeDetails.jobTitle}</h6>
        <h6>{resumeDetails.email}</h6>
        <h6>{resumeDetails.degree}</h6>
        <h6>{resumeDetails.github}</h6>
        <h6>{resumeDetails.linkedIn}</h6>
        <h6>{resumeDetails.location}</h6>
        <h6>{resumeDetails.college}</h6>
        <h6>{resumeDetails.contactNumber}</h6>

      </Paper>

    </Box>
  )
}

export default View