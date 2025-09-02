// Quiz.js
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  LinearProgress,
  Button,
  TextField,
  CircularProgress,
} from '@mui/material';
import { getFirestore, collection, addDoc, serverTimestamp, doc, setDoc, increment } from "firebase/firestore";
import { db } from "../Firebase";
import { useNavigate } from 'react-router-dom';

const fullDecoration = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-fulldecoration.jpg_1754332401917?alt=media&token=a815b9a1-30e1-49ee-90d0-d593f0789557";
const minimalist = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-minimalist.jpg_1754332401917?alt=media&token=650a0d3b-cc4a-4d6b-96a1-a0eeb223f0f3";
const cosyPoster = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-cosyPoster.png_1754332401916?alt=media&token=bf9e66bf-0693-4b07-b441-7693c7ea8880";
const bohoPoster = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-bohoPoster.png_1754332401916?alt=media&token=4ba39e3c-5b64-4e42-8b21-38e2c1623197";
const gamingPoster = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FScreenshot%202025-08-18%20at%2021.13.11.png_1755548009019?alt=media&token=80d99e2f-3426-4e88-9361-563ad7aaaa73";
const lightMode = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-lightMode.png_1754332401917?alt=media&token=35637b7f-d204-48c0-97f7-0edd28dea6e9";
const darkMode = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-darkMode.jpg_1754332401916?alt=media&token=0a1a84a0-776b-4c12-b4e9-bedc7291e4e2";
const cosyBed = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-cosyBed.jpg_1754332401916?alt=media&token=fbb432b4-f8d7-4bfe-a423-38f087387fa1";
const bohoBed = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-bohoBed.png_1754332401915?alt=media&token=8d113338-6ecf-4965-9a52-e76b723904e8";
const gamingBed = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FStylish%20Gaming%20Bedroom%20for%20Teen%20Boys%20%E2%80%93%20Modern%20%26%20Functional!.jpeg_1755548150800?alt=media&token=3171e174-77bb-49ef-a452-10a8ad1e97ff";
const cosyMirror = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-cosyMirror.png_1754332401916?alt=media&token=38b1babd-a297-4a0f-a1dc-cd62081cf69d";
const bohoMirror = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-bohoMirror.jpg_1754332401915?alt=media&token=2a3fd8e4-d08a-409f-9b10-4791f96d4c45";
const gamingMirror = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2F_.jpeg_1755548385746?alt=media&token=ce76ff7a-c1b2-4a16-a3fa-7551391c8a6b";
const cosyMat = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-cosyMat.png_1754332401916?alt=media&token=c409212b-2046-4298-94ae-67bf6fd2ae0a";
const bohoMat = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fquiz-bohoMat.jpg_1754332401915?alt=media&token=1e18f724-1f47-40c8-b530-d65cce451a45";
const gamingMat = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FVIKAMA%20Creative%20Design%20Living%20Room%20Bedroom%20Sofa%20Tea%20Table%20Carpet%20Imitation%20Cashmere%20Soft%20Dirt.jpeg_1755548536685?alt=media&token=e05b2fa0-449b-4d61-8bb4-5217b3f776c6";


const questions = [
  'Intuitively, choose one of these colour combinations?',
  'Do you prefer your room to be full of decorations or minimalist?',
  'Choose your favourite wall poster?',
  'Do you prefer Dark mood or Light mood vibes?',
  'Choose your favourite bed?',
  'Choose your favourite mirror?',
  'Choose your favourite mat?',
  'What do you like to do in your free time?',
  'What pet would you adopt in this room?',
  'Are you a student?',
  "What's your favourite app?",
];

const Quiz = () => {

  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(''));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);


  const colorOptions = [
  { id: 1, colors: ['#DCC6B0', '#A67B5B'], label: 'Brown & white' },
  { id: 2, colors: ['#E0C097', '#A9B388'], label: 'Green & Beige' },
  { id: 3, colors: ['#0f0f1e', '#8a2be2'], label: 'Gaming Vibe' },
  ];

  const decorStyleOptions = [
    { id: 'minimal', image: minimalist, label: 'Minimalist'},
    { id: 'full', image: fullDecoration, label: 'Full of Decorations'},
  ];

  const postersOptions = [
    { id: 'cozy', image: cosyPoster, label: 'Full of Decorations'},
    { id: 'girly', image: gamingPoster, label: 'Gaming'},
    { id: 'boho', image: bohoPoster, label: 'Minimalist'},
  ];

  const lightsOptions = [
    { id: 'lightMode', image: lightMode, label: 'Full of Decorations'},
    { id: 'darkMode', image: darkMode, label: 'Minimalist'},
  ];

  const bedsOptions = [
    { id: 'cozy', image: cosyBed, label: 'cozy bed'},
    { id: 'girgamingly', image: gamingBed, label: 'girly bed'},
    { id: 'boho', image: bohoBed, label: 'boho bed'},
  ];

  const mirrorOptions = [
    { id: 'cozy', image: cosyMirror, label: 'cozy bed'},
    { id: 'girly', image: gamingMirror, label: 'girly bed'},
    { id: 'boho', image: bohoMirror, label: 'boho bed'},
  ];

  const MatsOptions = [
    { id: 'cozy', image: cosyMat, label: 'cozy bed'},
    { id: 'gaming', image: gamingMat, label: 'girly bed'},
    { id: 'boho', image: bohoMat, label: 'boho bed'},
  ];

  const textOptionSets = {
    7: ['Watching movies', 'Reading books', 'Painting', 'Playing games', 'Other'],
    8: ['Cat', 'Dog', 'Hamster', 'No pet', 'Other'],
    9: ['Yes', 'No'],
    10: ['Facebook', 'Instagram', 'TikTok', 'Pinterest', 'Other'],
  };


  // Submit Quiz 
  const handleSubmit = () => {
    setAnalyzing(true);
    let progressValue = 0;

    const interval = setInterval(() => {
      progressValue += 3.33;
      setProgress(progressValue);
    }, 100);

    setTimeout(async () => {
      clearInterval(interval);
      setAnalyzing(false);
      setSubmitted(true);
      setProgress(0);

      const boxTitle = getMatchedVibe();

      try {
        // 1. Save the quiz submission
        await addDoc(collection(db, 'quizzes'), {
          name: name.trim(),
          email: email.trim(),
          boxTitle,
          submittedAt: serverTimestamp(),
        });

        // 2. Ensure AdminNotifications/main exists and increment quizzes
        const notifRef = doc(db, "AdminNotifications", "main");
        await setDoc(
          notifRef,
          { quizzes: increment(1) },
          { merge: true }
        );

        console.log('Quiz submitted successfully');
      } catch (error) {
        console.error('Error saving quiz data:', error);
      }
    }, 3000);
  };


  // Match the rtesults with the VIBE
  const getMatchedVibe = () => {
    const bedAnswer = answers[4]?.toLowerCase();
    if (bedAnswer.includes('cozy')) return 'Cozy Vibe';
    if (bedAnswer.includes('boho')) return 'Boho Vibe';
    if (bedAnswer.includes('girly')) return 'Girly Vibe';
    return 'Mystery Vibe';
  };


  return (
    <Container>
      <Box textAlign="center" py={6}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Discover Your Room Vibe ✨
        </Typography>

        <Typography variant="subtitle1" color="textSecondary" mb={4}>
          Take our quick quiz to find the decoration box that matches your style best.
        </Typography>

        {!submitted && (
          <>
            <LinearProgress
              variant="determinate"
              value={(step / (questions.length + 1)) * 100}
              sx={{ height: 10, borderRadius: 5, mb: 4 }}
            />

            {step < questions.length ? (
              <>
                <Typography variant="h6" mb={2} fontWeight={700}>
                  {questions[step]}
                </Typography>
                <Box display="flex" justifyContent="center" gap={3} mb={3}>
                    {step === 0 && (
                    <Box display="flex" justifyContent="center" gap={3} mb={3}>
                        {colorOptions.map((option) => (
                        <Box
                            key={option.id}
                            onClick={() => {
                            const newAnswers = [...answers];
                            newAnswers[step] = option.label;
                            setAnswers(newAnswers);
                            setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                            width: 100,
                            height: 100,
                            borderRadius: '50%',
                            background: `linear-gradient(45deg, ${option.colors[0]}, ${option.colors[1]})`,
                            border:
                                answers[step] === option.label
                                ? '3px solid #000'
                                : '2px solid #ccc',
                            cursor: 'pointer',
                            }}
                            title={option.label}
                        />
                        ))}
                    </Box>
                    )}

                    {step === 1 && (
                      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3} mb={3}>
                        {decorStyleOptions.map((option) => (
                          <Box
                            key={option.id}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option.label;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              width: '300px',
                              height: '200px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border:
                                answers[step] === option.label ? '3px solid #000' : '2px solid #ccc',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={option.image}
                              alt={option.label}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </Box>
                        ))}
                      </Box>
                    )}

                    {step === 2 && (
                      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3} mb={3}>
                        {postersOptions.map((option) => (
                          <Box
                            key={option.id}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option.label;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              width: '300px',
                              height: '400px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border:
                                answers[step] === option.label ? '3px solid #000' : '2px solid #ccc',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={option.image}
                              alt={option.label}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </Box>
                        ))}
                      </Box>
                    )}

                    {step === 3 && (
                      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3} mb={3}>
                        {lightsOptions.map((option) => (
                          <Box
                            key={option.id}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option.label;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              width: '300px',
                              height: '200px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border:
                                answers[step] === option.label ? '3px solid #000' : '2px solid #ccc',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={option.image}
                              alt={option.label}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </Box>
                        ))}
                      </Box>
                    )}

                    {step === 4 && (
                      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3} mb={3}>
                        {bedsOptions.map((option) => (
                          <Box
                            key={option.id}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option.label;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              width: '300px',
                              height: '200px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border:
                                answers[step] === option.label ? '3px solid #000' : '2px solid #ccc',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={option.image}
                              alt={option.label}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </Box>
                        ))}
                      </Box>
                    )}

                    {step === 5 && (
                      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3} mb={3}>
                        {mirrorOptions.map((option) => (
                          <Box
                            key={option.id}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option.label;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              width: '300px',
                              height: '200px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border:
                                answers[step] === option.label ? '3px solid #000' : '2px solid #ccc',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={option.image}
                              alt={option.label}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </Box>
                        ))}
                      </Box>
                    )}

                    {step === 6 && (
                      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3} mb={3}>
                        {MatsOptions.map((option) => (
                          <Box
                            key={option.id}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option.label;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              width: '300px',
                              height: '200px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              border:
                                answers[step] === option.label ? '3px solid #000' : '2px solid #ccc',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={option.image}
                              alt={option.label}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </Box>
                        ))}
                      </Box>
                    )}

                    {step >= 7 && step <= 10 && (
                      <Box 
                        display="flex" 
                        flexWrap="wrap"       
                        gap={2} 
                        mb={3}
                      >
                        {textOptionSets[step].map((option) => (
                          <Box
                            key={option}
                            onClick={() => {
                              const newAnswers = [...answers];
                              newAnswers[step] = option;
                              setAnswers(newAnswers);
                              setTimeout(() => setStep((prev) => prev + 1), 400);
                            }}
                            sx={{
                              padding: 2,
                              minWidth: '150px',           
                              flex: '1 1 calc(45% - 16px)', 
                              borderRadius: 2,
                              backgroundColor: answers[step] === option ? '#000' : '#f5f5f5',
                              color: answers[step] === option ? '#fff' : '#000',
                              border: '1px solid #ccc',
                              textAlign: 'center',
                              fontWeight: '500',
                              cursor: 'pointer',
                              transition: '0.3s',
                              '&:hover': {
                                backgroundColor: answers[step] === option ? '#000' : '#e0e0e0',
                              },
                            }}
                          >
                            {option}
                          </Box>
                        ))}
                      </Box>
                    )}

                </Box>
              </>
            ) : (
              <>
                <TextField
                  fullWidth
                  label="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  sx={{ mb: 2 }}
                  required
                />

                <TextField
                  fullWidth
                  label="Your Email"
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{ mb: 3 }}
                  required
                />

                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={name.trim() === '' || email.trim() === ''}
                >
                  Submit
                </Button>

              </>
            )}
          </>
        )}

        {analyzing && (
          <Box mt={4} width="100%" maxWidth="400px" mx="auto">
            <Typography variant="body1" mb={1} fontWeight={500}>
              Analyzing your answers...
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 12,
                borderRadius: 5,
                backgroundColor: '#eee',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#2c3915',
                },
              }}
            />
          </Box>
        )}


        {submitted && !analyzing && (
          <Box
            mt={4}
            p={4}
            sx={{
              backgroundColor: '#f5f5f5',
              borderRadius: 4,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              maxWidth: 600,
              mx: 'auto',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" fontWeight={700} color="#2c3915" gutterBottom>
              🎉 We Found Your Room Vibe!
            </Typography>
            <Typography variant="h4" fontWeight={600} color="primary" gutterBottom>
              {getMatchedVibe()}
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={3}>
              Based on your answers, especially your bed choice, this vibe suits you best!
            </Typography>
            <Button
              variant="contained"
              color="primary"
              sx={{ fontWeight: 600, borderRadius: 2 }}
              onClick={() => {
                const vibe = getMatchedVibe();
                if (vibe === 'Cozy Vibe') navigate('/collections/CozyBox');
                else if (vibe === 'Boho Vibe') navigate('/collections/GamingBox'); 
                else if (vibe === 'Girly Vibe') navigate('/collections/GirlyBox');
                else navigate('/collections'); 
              }}
            >
              See the Matching Box
            </Button>

          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Quiz;