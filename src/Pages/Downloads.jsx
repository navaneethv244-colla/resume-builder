
import React, { useEffect, useState } from 'react'

import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Divider from '@mui/material/Divider'
import { displayDownloads } from '../services/apiServices'
import Chart from '../Components/Chart'

import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const Downloads = () => {
  const [downloadData, setDownloadData] = useState([])

  const getAllHistory = async () => {
    try {
      const res = await displayDownloads()
      if (res?.data) {
        setDownloadData(res.data)
      }
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getAllHistory()
  }, [])
 
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <Box sx={{ p: 2 }}>

      {/* Heading */}

      <Stack
        direction="row" spacing={80}
      >
        <Typography variant="h5">
          All Downloaded Resume Details
        </Typography>

          <div>
      <Button onClick={handleOpen}>View chart</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
        <Chart/>
        </Box>
      </Modal>
    </div>
      </Stack>

      {/* Total Downloads */}

      <Typography sx={{ fontSize: '14px', mb: 2 }}>
        Total downloaded resumes from our site
        <Box component="span" sx={{ color: 'red', fontWeight: 'bold', ml: 1 }}>
          {downloadData?.length || 0}
        </Box>
      </Typography>

      {/* Resume Cards */}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          gap: 2,
          width: '100%',
          overflowX: 'auto',
          alignItems: 'stretch'
        }}
      >

        {
        downloadData.length > 0 ? (
            downloadData.map((item, index) => (
              <Paper id='pdf' key={item.id || index} elevation={3} sx={{
                flex: '1 1 0',
                minWidth: '280px',
                p: 1.5,
                overflowWrap: 'anywhere'
              }}>

                <Typography sx={{ fontSize: '13px', fontWeight: 'bold' }}>
                  {item.name}
                </Typography>

                <Typography sx={{ fontSize: '10px' }}>
                  Phone: {item.contactNumber}
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  Email: {item.email}
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  LinkedIn: {item.linkedIn}
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  Location: {item.location}
                </Typography>

                <Divider sx={{ my: 1 }} />

                <Typography sx={{ fontSize: '11px', fontWeight: 'bold' }}>
                  Professional Summary
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  {item.summary}
                </Typography>

                <Divider sx={{ my: 1 }} />

                <Typography sx={{ fontSize: '11px', fontWeight: 'bold' }}>
                  Technical Skills
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {Array.isArray(item.skills) && item.skills.map((skill, sIndex) => (
                    <button key={sIndex} style={{ fontSize: '10px', padding: '2px 6px', margin: '2px' }}>
                      {skill}
                    </button>
                  ))}
                </Box>

                <Divider sx={{ my: 1 }} />

                <Typography sx={{ fontSize: '11px', fontWeight: 'bold' }}>
                  Education
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  {item.degree}
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  {item.college}
                </Typography>
                <Typography sx={{ fontSize: '10px' }}>
                  Year of Graduation: {item.year || item.degree}
                </Typography>

              </Paper>
            ))
          ) : (
            <Typography sx={{ p: 2, color: 'gray' }}>No downloaded resumes found.</Typography>
          )
        }

      </Box>

    </Box>
    
  )
}

export default Downloads
