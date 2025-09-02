import React, { useState } from 'react';
import { Box, TextField, Typography, Button } from '@mui/material';
import { db } from '../Firebase'; 
import { collection, addDoc, serverTimestamp, doc, setDoc, increment } from 'firebase/firestore';
import { Alert } from '@mui/material';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // handle field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: '', message: '' }); 

    // ✅ Basic validation
    if (!formData.name || !formData.email || !formData.comment) {
      setFeedback({ type: 'error', message: 'Please fill in all required fields.' });
      setIsSubmitting(false);
      return;
    }

    try {
      // 1. Save to Firestore
      await addDoc(collection(db, 'ContactUs'), {
        ...formData,
        createdAt: serverTimestamp(),
      });

      // 2. Update AdminNotifications counter
      const notifRef = doc(db, "AdminNotifications", "main");
      await setDoc(
        notifRef,
        { messages: increment(1) },
        { merge: true }
      );

      // 3. Reset form
      setFormData({ name: '', email: '', phone: '', comment: '' });
      setFeedback({ type: 'success', message: 'Message sent successfully!' });
    } catch (error) {
      console.error("Error saving message:", error);
      setFeedback({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 8,
        px: 3,
        fontFamily: `'Georgia', 'Times New Roman', serif`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Title */}
      <Typography
        variant="h3"
        sx={{
          fontWeight: 600,
          mb: 4,
          alignSelf: 'flex-start',
          width: '100%',
          maxWidth: '600px',
        }}
      >
        Contact us:
      </Typography>

      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: '100%',
          maxWidth: '600px',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <TextField
          name="name"
          label="Name"
          value={formData.name}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          sx={inputStyles}
        />

        <TextField
          name="email"
          label="Email *"
          type="email"
          value={formData.email}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          sx={inputStyles}
        />

        <TextField
          name="phone"
          label="Phone number"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          sx={inputStyles}
        />

        <TextField
          name="comment"
          label="Comment"
          value={formData.comment}
          onChange={handleChange}
          multiline
          minRows={4}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          sx={inputStyles}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          sx={{
            backgroundColor: '#2c3915',
            color: '#fff',
            fontWeight: 500,
            fontSize: '1rem',
            borderRadius: '8px',
            padding: '10px 32px',
            width: '140px',
            alignSelf: 'flex-start',
            '&:hover': {
              backgroundColor: '#1d2910',
            },
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting ? 'Sending...' : 'Send'}
        </Button>

        {feedback.message && (
          <Alert 
            severity={feedback.type} 
            sx={{ mb: 2, width: '90%', maxWidth: '600px' }}
          >
            {feedback.message}
          </Alert>
        )}
      </Box>
    </Box>
  );
}

// Reusable input styles
const inputStyles = {
  backgroundColor: '#e6e6de',
  borderRadius: '8px',
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#2c3915',
    },
    '&:hover fieldset': {
      borderColor: '#2c3915',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#2c3915',
    },
  },
  '& input, & textarea': {
    color: '#2c3915',
  },
  '& label': {
    color: '#2c3915',
    fontWeight: 500,
  },
};
