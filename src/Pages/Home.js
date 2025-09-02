import React from 'react';
import { redirect, useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Box,
  Button, 
  Grid, 
  Card, 
  CardContent,
  Fab, 
  Tooltip
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import ChatIcon from "@mui/icons-material/Chat";
import ExploreIcon from "@mui/icons-material/Explore";
import heroImage from '../Img/LandingFirstImg.jpeg';
import CosyRoom from '../Img/CosyRoom.png';
import GamingRoom from '../Img/GamingRoom.png';
import bohoRoom from '../Img/bohoRoom.jpg';


function Home() {

  const navigate = useNavigate();
  const roomDecorImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FlandingImg2.jpeg_1755379715167?alt=media&token=7ba6f392-4aba-439c-90f3-27fdb2dc4006";
  const wallLogo = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FWallLogo.png_1754332401920?alt=media&token=92635363-27b4-4bb7-8ddd-85c13e7a227b";
  const QuizLandingImg = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FLandingQuizImg.jpeg_1755450494159?alt=media&token=59c39651-7214-49a1-bfcd-a5afebec83ba"
  const van = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FWhatsApp%20Image%202025-08-18%20at%2019.37.32.jpeg_1755542272756?alt=media&token=22d5bf8e-6f6a-42e3-8878-2d9f3b998371"
  const stores = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FScreenshot%202025-08-20%20at%2013.16.59.png_1755692251425?alt=media&token=0e8575f1-3a04-44e3-9a68-8bd70a4367da"
  const step01 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FScreenshot_2025-08-19_at_13.00.30-removebg-preview.png_1755607978081?alt=media&token=f888f2e0-e7ff-41a2-adf7-3053b073b421"
  const step02 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FScreenshot_2025-08-19_at_14.09.42-removebg-preview.png_1755609008508?alt=media&token=25955006-a525-41be-af05-016db8bb4649"
  const step03 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FChatGPT%20Image%20Aug%2019%2C%202025%2C%2012_56_07%20PM.png_1755604734373?alt=media&token=47fffa1f-18ff-49ff-9035-ad6abdf36a8e"


  return (
    <div>
    <div style={{ backgroundColor: '#f5f5f2', textAlign: 'center', fontFamily: 'Segoe UI, sans-serif' }}>
      
      {/* Hero Image */}
      <div>
        {/* Responsive style override for small screens */}
        <style>
          {`
            @media (max-width: 768px) {
              .responsive-hero-img {
                height: 50vh !important;
                object-fit: cover;
              }
            }
          `}
        </style>

        <div style={{ width: '100%' }}>
          <img
            src={heroImage}
            alt="Room design"
            className="responsive-hero-img"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block'
            }}
          />
        </div>
      </div>

      {/* Text Content */}
      <div style={{ padding: '30px 20px' }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontFamily: 'Georgia, serif',
          lineHeight: '1.3',
          fontWeight: '600',
          color: '#1d1d1d',
          marginBottom: '12px'
        }}>
          Transform your Imagination
        </h1>

        <p style={{
          fontSize: '1.4rem',
          color: '#4a4a4a',
          marginBottom: '24px'
        }}>
          into a daily environment
        </p>

        {/* Buttons */}
        <>
          <style>
            {`
              @media (min-width: 600px) {
                .button-group {
                  flex-direction: row !important;
                }
              }
            `}
          </style>

          <div
            className="button-group"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <button
              onClick={() => navigate('/Collections')}
              style={{
                backgroundColor: '#2c3915',
                color: 'white',
                fontSize: '1rem',
                fontWeight: '500',
                padding: '14px 28px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
               Decorate your room Now!
            </button>

            <button
              onClick={() => navigate('/contactUs')}
              style={{
                backgroundColor: 'transparent',
                border: '2px solid #2c3915',
                color: '#2c3915',
                fontSize: '1rem',
                fontWeight: '500',
                padding: '12px 26px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Learn more
            </button>
          </div>
        </>
      </div>
    </div>


    {/* Horizontal Scroll Collections */}
    <div>
      <Typography px= {2} mt={3} variant="h5" fontWeight={900} fontFamily='Georgia, serif' color='#2c3915' gutterBottom>Choose your Vibe:</Typography>

      <div style={{
        padding: '20px',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        display: 'flex',
        gap: '16px',
        msOverflowStyle: 'none', 
        scrollbarWidth: 'none'
      }}>
        {[
          {
            title: 'Cozy Vibes',
            image: CosyRoom,
            rating: 5,
            url: '/collections/CozyBox'
          },
          {
            title: 'Gaming Vibes',
            image: GamingRoom,
            rating: 5,
            url: '/collections/GamingBox'
          },
          {
            title: 'Boho Chic',
            image: bohoRoom,
            rating: 4,
            url: '/collections/BohoBox'
          }
          // Add more collections here
        ].map((collection, index) => (
          <div
            key={index}
            onClick={() => navigate(collection.url)}
            style={{
              display: 'inline-block',
              backgroundColor: '#fff',
              fontFamily: 'Georgia, serif' ,
              cursor: 'pointer',
              maxWidth: '200px',
              flex: '0 0 auto',
              textAlign: 'center'
            }}
          >
            <img
              src={collection.image}
              alt={collection.title}
              style={{
                width: '100%',
                height: '250px',
                objectFit: 'cover',
              }}
            />
            <h3
              style={{
                display: 'flex',
                textAlign: 'center',
                fontSize: '1.2rem',
                fontWeight: '500',
                marginTop: '5px',
                color: '#1d1d1d',
              }}
            >
              {collection.title}
            </h3>
            <div
              style={{
                display: 'flex',
                marginTop: '-13px',
                fontSize: '0.8rem',
              }}
            >
              Get this Vibe Now
            </div>
            <Box
              sx={{
                display: 'flex',
                pr: 1,
                mb: 1,
              }}
            >
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  sx={{
                    color: i < Math.round(collection.rating || 0) ? '#facc15' : '#e0e0e0',
                    fontSize: 20,
                  }}
                />
              ))}
            </Box>
          </div>
        ))}
      </div>
    </div>

    <div style={{
      padding: '40px 10px',
      textAlign: 'center'
      }}>
        <p style={{
          fontSize: '2rem',
          fontWeight: '500',
          fontFamily: 'Georgia, serif',
          color: '#1d1d1d',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          "Your outer world is a reflection of your inner world."
        </p>
        <p style={{
          marginTop: '20px',
          fontSize: '1rem',
          color: '#4a4a4a',
          fontWeight: '400'
        }}>
          T. Harv Eker
        </p>
      </div>

      
      <Box sx={{ px: 2, textAlign: 'center' }}>
        {/* Section Title */}
        <Typography 
          variant="h4" 
          sx={{ fontWeight: 600, mb: 6, fontFamily: 'Georgia, serif' }}
        >
          How It Works
        </Typography>

        {/* Steps */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {/* Step 1 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <img src={step01} alt="Customizable" style={{ width: 100, borderRadius: 8 }} />
            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Choose a Decoration Vibe </Typography>
              <Typography variant="body2" color="text.secondary">
                First, you need to select the vibe you want to see on your room (cosy, boho ...) from our collection. If you are not sure which vibe you want, go ahead and pass our quiz to help you chose a vibe
              </Typography>
            </Box>
          </Box>

          {/* Step 2 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <img src={step02} alt="Stay in Control" style={{ width: 100, borderRadius: 8 }} />
            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Customise Your Box</Typography>
              <Typography variant="body2" color="text.secondary">
                First, pick your favorite room vibe from our collection (Cozy, Boho, Princess & more). Not sure? Take our quick quiz to find your perfect match!
              </Typography>
            </Box>
          </Box>

          {/* Step 3 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <img src={step03} alt="Shop Anytime" style={{ width: 100, borderRadius: 8 }} />
            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Request Your Box</Typography>
              <Typography variant="body2" color="text.secondary">
                Then, select the box size that fits you best (Small, Medium, Large) — the bigger the box, the more items inside. Or go custom and build your own!
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* CTA Button */}
        <Button
          onClick={() => navigate('/Collections')}
          variant="contained"
          sx={{
            mt: 6,
            mb: 3,
            backgroundColor: 'Black',
            color: 'white',
            borderRadius: '24px',
            px: 4,
            py: 1.2,
            fontSize: '1rem',
            textTransform: 'uppercase',
            fontWeight: 600,
            '&:hover': { backgroundColor: '#333' }
          }}
        >
          Get Your Box NOW
        </Button>
      </Box>

      <Box
        sx={{
          backgroundColor: '#fff',
          mt: '30px',
          px: 2,
          py: 4,
          borderRadius: '12px',
          boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
          maxWidth: '600px',
          margin: '0 auto',
        }}
      >
        {/* Image */}
        <Box sx={{ width: '100%' }}>
          <img
            src={roomDecorImage}
            alt="Room Decorations"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '8px',
            }}
          />
        </Box>

        {/* Headline */}
        <Typography
          variant="h4"
          sx={{
            display: 'flex',
            textAlign: 'center',
            fontWeight: 700,
            fontFamily: 'Georgia, serif',
            mt: 3,
            mb: 2,
            color: '#1d1d1d'
          }}
        >
          THIS ISN’T JUST A DECORATION BOX 
        </Typography>

        {/* Paragraph */}
        <Typography
          variant="body1"
          sx={{
            color: '#444',
            fontSize: '1rem',
            lineHeight: 1.7,
            px: { xs: 1, sm: 4 },
          }}
        >
          It’s the environment that calms <strong>Your Mind</strong>, the setup that reflects your <strong>Inner Balance</strong>, the daily reminder to <strong>Unwind And Recharge</strong>
        </Typography>

        {/* Button */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <button
            onClick={() => navigate('/Collections')}
            style={{
              display: 'flex',
              backgroundColor: '#2c3915',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: '500',
              padding: '14px 28px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              marginTop: '24px'
            }}
          >
            Create Your Environment
          </button>
        </div>

      </Box>


    {/*Why shop with us*/}
    <Box
      sx={{
        py: 6,
        px: { xs: 2, sm: 6, md: 10 },
        backgroundColor: '#fff',
        textAlign: "center",
      }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, mb: 4, fontFamily: "Georgia, serif" }}
      >
        Why Decorate Your Room With Us?
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#2c3915" }}>
                Customised for Student Accommodation
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                Our boxes are designed specifically for student living spaces — compact, stylish, 
                and practical. Every item is chosen to make your space feel like home.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#2c3915" }}>
                Everything in One Place
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                No need to search across multiple stores. We bring all your essentials 
                and decorations together in one box, saving you time, stress, and extra delivery costs.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Box sx={{ width: '100%' }}>
          <img
            src={stores}
            alt="Room Decorations"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '8px',
            }}
          />
        </Box>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#2c3915" }}>
                <u>satisfaction</u> OR <u>100% Cash-Back</u>
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                Clients satisfaction is our top priority. We are 100% certain you are going to LOVE your Imagination Box
                Otherwise, If you still wish to return the box, we will FULLY REFUND your money back. All you have to do is provide us with the reason 
                of the return and the send the box items, into our address, which must be on their perfect condition
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#2c3915" }}>
                Shop Comfortably from Home
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                Skip the exhausting trips to decoration shops. Order your vibe box straight 
                to your door. If you don’t like it, you can always swap or request a refund — stress-free.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#2c3915" }}>
                Contribute feeding Palestinian children through every purchase
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                For every box sold, £1 is donated to help feed Palestinian children and families. 
                With us, you decorate your room and contribute to something bigger.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Box sx={{ width: '100%' }}>
          <img
            src={van}
            alt="Room Decorations"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '8px',
            }}
          />
        </Box>

        <Button
          onClick={() => navigate('/collections')}
          variant="contained"
          size="large"
          sx={{
            mt: -2,
            backgroundColor: '#2c3915',
            color: '#fff',
            borderRadius: '999px',
            px: 5,
            py: 1.5,
            fontWeight: 600,
            '&:hover': {
              backgroundColor: '#333',
            },
          }}
        >
          Order Now
        </Button>
      </Grid>
    </Box>


      {/* Membership Call-to-Action Section */}
      <Box
        sx={{
          px: 2, 
          mt: '30px',
        }}
      >
        <Box
          sx={{
            backgroundImage: `url(${QuizLandingImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: { xs: '600px', sm: '700px' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          <Box
            sx={{
              backgroundColor: 'white',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              textAlign: 'center',
              padding: { xs: 3, sm: 5 },
              maxWidth: 500,
              width: '80%',
            }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              gutterBottom
              sx={{ fontFamily: 'Georgia, serif', color: '#1d1d1d' }}
            >
              Not sure what's your Vibe? This Quiz is for You
            </Typography>

            <Button
              onClick={() => navigate('/quiz')}
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                backgroundColor: '#000',
                color: '#fff',
                borderRadius: '999px',
                px: 5,
                py: 1.5,
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: '#333',
                },
              }}
            >
              GET STARTED
            </Button>
          </Box>
        </Box>
      </Box>



      <div style={{ backgroundColor: '#ffffff', textAlign: 'left', padding: '0 20px 50px', maxWidth: '500px', margin: '0 auto', marginTop: '40px' }}>
        {/* Image */}
        <div style={{ width: '100%' }}>
          <img
            src={wallLogo}
            alt="About Imagination"
            style={{ width: '100%', height: '70vh', display: 'block', borderRadius: '20px' }}
          />
        </div>

        {/* Text */}
        <div style={{ paddingTop: '32px' }}>
          <h2 style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            fontFamily: 'Georgia, serif',
            marginBottom: '20px',
            color: '#1d1d1d',
            padding: '10px 10px'
          }}>
            About us
          </h2>

          <p style={{
            fontSize: '1rem',
            color: '#4a4a4a',
            lineHeight: '1.7',
            marginBottom: '30px', 
            padding: '0px 10px'
          }}>
            We aim to provide you with all the decoration items needed to make your Room match your Vibe
          </p>

          {/* Button */}
          <button 
            onClick={() => navigate('/about')}
            style={{
              backgroundColor: 'transparent',
              border: '2px solid #2c3915',
              color: '#2c3915',
              fontSize: '1rem',
              fontWeight: '500',
              padding: '12px 26px',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Learn more
          </button>
        </div>
      </div>

      {/* Floating "Discover Your Vibe" (bottom-left) */}
      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          left: 24,
          zIndex: 1300, 
        }}
      >
        <Button
          variant="contained"
          startIcon={<ExploreIcon />}
          onClick={() => navigate("/quiz")}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            fontSize: "20px",
            borderRadius: "50px",
            padding: "10px 20px",
            background: "linear-gradient(135deg, #ff4081, #e73370)",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
            "&:hover": {
              background: "linear-gradient(135deg, #e73370, #c2185b)",
              boxShadow: "0px 6px 16px rgba(0,0,0,0.25)",
            },
          }}
        >
          Quiz
        </Button>
      </Box>

      {/* Floating "Support" (bottom-right) */}
      <Tooltip title="Support" placement="left">
        <Fab
          color="secondary"
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            backgroundColor: "#000000",
            "&:hover": { backgroundColor: "#333333" },
          }}
          onClick={() => {
            navigate('/contactUs')
          }}
        >
          <ChatIcon sx={{fontSize: "30px",}}/> 
        </Fab>
      </Tooltip>
    </div>
  );
}

export default Home;
