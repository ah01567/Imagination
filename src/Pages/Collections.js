import React from 'react';
import { doc, setDoc, increment } from "firebase/firestore";
import { db } from "../Firebase"; 
import { Box, Typography, Grid, Card, CardMedia, CardActionArea, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import cosyImage from '../Img/CosyRoom.png';
import gamingImage from '../Img/GamingRoom.png';
import bohoImage from '../Img/bohoRoom.jpg';

// const cosyImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FChatGPT%20Image%20Aug%2015%2C%202025%2C%2009_59_09%20PM.png_1755292147939?alt=media&token=6899c03f-ba0d-4e41-8013-5bfed522b6d1";
// const bohoImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FbohoBox.jpg_1754764877155?alt=media&token=c38a1e94-d621-4cbb-b895-a99c1392e8de";
// const gamingImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fa9f34c9b-1a83-41e7-aeb2-49dec8c1784c.jpeg_1755012563469?alt=media&token=f6e0df76-edc1-499f-a748-c391703728d4";
// const pinkImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FgirlyVibe.png_1754332401918?alt=media&token=30cfe354-1cd7-4678-8bda-69bec8be7f0c";

const collectionData = [
  {
    title: 'Cosy vibe',
    image: cosyImage,
    path: '/collections/CozyBox',
    key: 'CosyCollection',
  },
  {
    title: 'Gaming vibe',
    image: gamingImage,
    path: '/collections/GamingBox',
    key: 'GamingCollection',
  },
  {
    title: 'Boho vibe',
    image: bohoImage,
    path: '/collections/BohoBox',
    key: 'BohoCollection',
  },
  // {
  //   title: 'Girly vibe',
  //   image: pinkImage,
  //   path: '/collections/GirlyBox',
  //.  key: 'GirlyCollection',
  // },
];


export default function Collection() {

  const navigate = useNavigate();


  // update collections page analysis through clicks
  const handleCollectionClick = async (collectionKey, path) => {
    try {
      const ref = doc(db, "analysis", "collectionsPage");

      navigate(path);

      await setDoc(
        ref,
        {
          [collectionKey]: increment(1),
        },
        { merge: true } 
      );

    } catch (err) {
      console.error("Error updating collection count:", err);
    }
  };



  return (
    <Box
      sx={{
        backgroundColor: '#f1f2e9',
        minHeight: '100vh',
        py: 8,
        px: { xs: 2, sm: 6, md: 12 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: '600',
          color: '#2e361a',
          mb: 6,
          textAlign: { xs: 'center', sm: 'left' },
        }}
      >
        Collections
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {collectionData.map((collection, index) => (
          <Grid item xs="auto" key={index}>
            <Card
              sx={{
                // Same width everywhere, but clamp for small screens
                width: { xs: 'clamp(260px, 88vw, 300px)', sm: 300, md: 320 },
                borderRadius: 4,
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                backgroundColor: '#f9f9f5',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <CardActionArea onClick={() => handleCollectionClick(collection.key, collection.path)}>
                {/* Fixed media area using aspect ratio so all images render identical size */}
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
                  <CardMedia
                    component="img"
                    image={collection.image}
                    alt={collection.title}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </Box>

                {/* Fixed content height so different titles don't change card size */}
                <CardContent
                  sx={{
                    textAlign: 'center',
                    color: '#2e361a',
                    fontWeight: 500,
                    fontSize: '1.6rem',
                    fontFamily: 'serif',
                    minHeight: 64,                
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {collection.title} →
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
