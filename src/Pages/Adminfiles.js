import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import { storage } from '../Firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import ImagesIcon from '../Img/imagesIcon.png';
import { listAll, getMetadata } from 'firebase/storage';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { IconButton, Tooltip } from '@mui/material';


const Adminfiles = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Fetch images already in storage
  useEffect(() => {
    const fetchImagesFromStorage = async () => {
       try {
       const folderRef = ref(storage, 'adminUploads/');
       const res = await listAll(folderRef);

       const imageData = await Promise.all(
          res.items.map(async (itemRef) => {
           const url = await getDownloadURL(itemRef);
           const metadata = await getMetadata(itemRef);

           return {
              url,
              name: metadata.name,
              size: metadata.size,
              type: metadata.contentType,
              date: metadata.updated,
           };
         })
        );

        setUploadedImages(imageData);
        } catch (error) {
        console.error('Failed to fetch files from storage:', error);
        }
    };

    fetchImagesFromStorage();
    }, []);



  // Upload image in storage
  const handleUpload = async () => {
    // Step 1: Create a temporary hidden file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true; // ✅ Allow multiple selection
    input.style.display = 'none';

    // Step 2: Handle selected files
    input.onchange = async (event) => {
    const selectedFiles = event.target.files;

    if (!selectedFiles || selectedFiles.length === 0) {
        setSnackbar({ open: true, message: 'Please select at least one image.', severity: 'warning' });
        return;
    }

    setUploading(true);

    try {
        const uploadPromises = Array.from(selectedFiles).map(async (file) => {
        const storageRef = ref(storage, `adminUploads/${file.name}_${Date.now()}`);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);

        return {
            name: file.name,
            url: downloadURL,
            date: new Date().toISOString(),
            size: file.size,
        };
        });

        const uploaded = await Promise.all(uploadPromises);

        setUploadedImages((prev) => [...prev, ...uploaded]);
        setSnackbar({ open: true, message: 'All images uploaded!', severity: 'success' });
    } catch (err) {
        console.error('Upload error:', err);
        setSnackbar({ open: true, message: 'One or more uploads failed.', severity: 'error' });
    } finally {
        setUploading(false);
    }
    };

    // Step 3: Trigger file selection
    document.body.appendChild(input);
    input.click();
    input.remove();

    // Step 4: Remove input after use
    input.remove();
  };


// Drag & Drop Upload
const handleDrop = async (event) => {
  event.preventDefault();
  const droppedFiles = event.dataTransfer.files;

  if (!droppedFiles || droppedFiles.length === 0) {
    setSnackbar({ open: true, message: 'Please drop at least one image.', severity: 'warning' });
    return;
  }

  setUploading(true);

  try {
    const uploadPromises = Array.from(droppedFiles).map(async (file) => {
      const storageRef = ref(storage, `adminUploads/${file.name}_${Date.now()}`);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);

      return {
        name: file.name,
        url: downloadURL,
        date: new Date().toISOString(),
        size: file.size,
      };
    });

    const uploaded = await Promise.all(uploadPromises);

    setUploadedImages((prev) => [...prev, ...uploaded]);
    setSnackbar({ open: true, message: 'Images uploaded via drag & drop!', severity: 'success' });
  } catch (err) {
    console.error('Upload error:', err);
    setSnackbar({ open: true, message: 'Drag & drop upload failed.', severity: 'error' });
  } finally {
    setUploading(false);
  }
};


return (
    
  <Box
    sx={{ px: 4, py: 6 }}
    onDragOver={(e) => e.preventDefault()}   
    onDrop={handleDrop}              
  >

    <Box
    display="flex"
    alignItems="center"
    justifyContent="space-between"
    mb={2}
    >
    <Typography
        variant="h4"
        fontWeight={700}
        fontFamily="Georgia, serif"
    >
        Files
    </Typography>

    <Button
        variant="contained"
        size="small"
        sx={{
            backgroundColor: 'black',
            borderRadius: '8px',
            fontSize: '0.80rem',
            padding: '4px 12px',
            textTransform: 'none',
            height: '32px',
            minWidth: 'auto',
        }}
        onClick={handleUpload}
        >
        Upload image
    </Button>


    {/* Hidden input to trigger file selection */}
    <input
        id="fileInput"
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => setFile(e.target.files[0])}
    />
    </Box>


    {/* If no images uploaded, show empty state */}
    {uploadedImages.length === 0 ? (
      <Box
        sx={{
          border: '1px solid #e0e0e0',
          borderRadius: 2,
          backgroundColor: '#fafafa',
          py: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <img
          src={ImagesIcon}
          alt="No files"
          style={{ width: 120, opacity: 0.6 }}
        />
        <Typography fontWeight={600}>First up: upload a file</Typography>
        <Typography color="text.secondary" fontSize="0.875rem" textAlign="center">
          Before you can use media in your designs or collections,<br /> you need to upload your images.
        </Typography>

      </Box>
    ) : (
      <>

        {/* Table-like layout */}
        <Box sx={{ border: '1px solid #ddd', borderRadius: 2 }}>
        {/* Header row */}
        <Box
            sx={{
            display: 'grid',
            gridTemplateColumns: '32px 60px 1fr 1fr 1fr 1fr',
            fontWeight: 600,
            px: 2,
            py: 1.5,
            backgroundColor: '#f9f9f9',
            borderBottom: '1px solid #eee',
            fontSize: '0.85rem'
            }}
        >
            <Box></Box>
            <Box></Box>
            <Box>File name</Box>
            <Box>Alt text</Box>
            <Box>Date added</Box>
            <Box>Size</Box>
        </Box>

        {/* Image rows */}
        {uploadedImages.map((img, index) => (
          <Box
            key={index}
            sx={{
                display: 'grid',
                gridTemplateColumns: '32px 60px 1fr 1fr 1fr 1fr 40px', // Added a 7th column for the icon
                alignItems: 'center',
                px: 2,
                py: 1.5,
                borderBottom: index !== uploadedImages.length - 1 ? '1px solid #eee' : 'none',
                fontSize: '0.85rem',
            }}
            >
            <input type="checkbox" />
            <Box sx={{ width: 40, height: 40 }}>
                <img
                src={img.url}
                alt={img.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 4 }}
                />
            </Box>
            <Box>{img.name}</Box>
            <Box>—</Box>
            <Box>{new Date(img.date).toLocaleDateString('en-GB')}</Box>
            <Box>{(img.size / 1024).toFixed(2)} KB</Box>

            {/* 🔗 Link Icon */}
            <Box>
                <Tooltip title="Copy link">
                <IconButton
                    size="small"
                    onClick={() => {
                    navigator.clipboard.writeText(img.url);
                    setSnackbar({ open: true, message: 'Link copied!', severity: 'info' });
                    }}
                >
                    <ContentCopyIcon fontSize="small" />
                </IconButton>
                </Tooltip>
            </Box>
            </Box>
        ))}
        </Box>
      </>
    )}

    <Snackbar
      open={snackbar.open}
      autoHideDuration={3000}
      onClose={() => setSnackbar({ ...snackbar, open: false })}
    >
      <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
    </Snackbar>
  </Box>
);

};

export default Adminfiles;
