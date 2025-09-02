import React from 'react';
import { Box, Typography, Divider } from '@mui/material';

export default function About() {

  const Ahmed = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FAhmedAboutPage.png_1754332401918?alt=media&token=128031fb-09cb-44a2-b1e9-79636b1df1b7";
  const Mo = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FMoAboutPage.png_1754332401919?alt=media&token=2dfb4e99-40a0-491c-b089-654057fa0be0";
  const Surrey = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FSurreyAboutPage.png_1754332401920?alt=media&token=bf1b9b36-7633-4b48-8f11-9095b51620ba";
  const Friends = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FFriendsAboutPage.png_1754332401918?alt=media&token=4e38ee84-5914-4a88-b9ec-7fa8594f4f2d";
  const Library = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FLibraryAboutPage.png_1754332401919?alt=media&token=926c17e3-f86c-49bc-a355-1d289e96e9f5";
  const Coding = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FCodingAboutPage.png_1754332401918?alt=media&token=8dd845f5-5920-4524-b16e-5624c36edd05";
  const Sm = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FSmAboutPage.png_1754332401920?alt=media&token=4fd4c12c-7c76-4bfe-b403-e55fae2aea47";

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 8,
        px: 3,
        textAlign: 'center',
        fontFamily: `'Georgia', 'Times New Roman', serif`,
        color: '#2c3341',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Typography
        variant="h3"
        sx={{
            fontWeight: 600,
            mb: 3,
            textAlign: 'left',  
            width: '100%',         
            maxWidth: '600px'        
        }}
        >
        About us
      </Typography>


      {/* Ahmed's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Ahmed}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
        sx={{
            backgroundColor: '#e6e6de',
            textAlign: 'center',
            py: 4,
            px: 4,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
        }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            This is me, Ahmed
        </Typography>
        </Box>
      </Box>

    {/* Mo's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Mo}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
        sx={{
            backgroundColor: '#e6e6de',
            textAlign: 'center',
            py: 4,
            px: 4,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
        }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            This is Mo
        </Typography>

        <Typography
            sx={{
            fontSize: '18px',
            fontWeight: 400,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            The one who came up with the 'ImagiNation' business idea
        </Typography>
        </Box>

      </Box>

    {/* Mo's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Surrey}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
          sx={{
            backgroundColor: '#e6e6de',
            fontSize: '20px',
            textAlign: 'center',
            py: 4,
            px: 4,
            fontWeight: 500,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
          }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            How did it all start ?
        </Typography>

        <Typography
            sx={{
            fontSize: '18px',
            fontWeight: 400,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            We were chilling by Stag Hill campus interance complaining about Life expenses... Then we reliased life isnt expensive, its Us who are Broke        </Typography>    
       </Box>
      </Box>

    {/* Mo's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Friends}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
          sx={{
            backgroundColor: '#e6e6de',
            fontSize: '20px',
            textAlign: 'center',
            py: 4,
            px: 4,
            fontWeight: 500,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
          }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            How the idea appeared ?
        </Typography>

        <Typography
            sx={{
            fontSize: '18px',
            fontWeight: 400,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            so we started suggesting some business ideas (e.g. Food track in Guildford town, Weekend market table...). Then, Ahmed suggested to do something related to Uni ! That's when hero Mo jumped in and suggested the 'Imagine Nation' concept
        </Typography>
        </Box>
      </Box>

    {/* Mo's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Library}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
          sx={{
            backgroundColor: '#e6e6de',
            fontSize: '20px',
            textAlign: 'center',
            py: 4,
            px: 4,
            fontWeight: 500,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
          }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            How we planned the Business ?
        </Typography>

        <Typography
            sx={{
            fontSize: '18px',
            fontWeight: 400,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            Ahmed started dragging Mo at the library every morning since that day and the plan initially focused on 2 simple polls: SOCIAL MEDIA CONTENT & COOL WEBSITE
        </Typography>
        </Box>
      </Box>

    {/* Mo's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Coding}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
          sx={{
            backgroundColor: '#e6e6de',
            fontSize: '20px',
            textAlign: 'center',
            py: 4,
            px: 4,
            fontWeight: 500,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
          }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            What does Ahmed do?
        </Typography>

        <Typography
            sx={{
            fontSize: '18px',
            fontWeight: 400,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            As a computer scientist graduate, Ahmed decided to take responsibility of all what is technical: Websites, Applications, AI. Ahmed've also been fascinated by Marketing for a long time now, so he is also responsible for the business growth now
        </Typography>
        </Box>
      </Box>


          {/* Mo's Ticket Card */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '30px',
          boxShadow: 4,
          maxWidth: 600,
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #d6d6cd',
          mb: 3,
        }}
      >
        {/* Ticket Top (Image Section) */}
        <Box
          sx={{
            p: 2,
            backgroundColor: '#f8f8f3',
            borderTopLeftRadius: '30px',
            borderTopRightRadius: '30px',
          }}
        >
          <Box
            component="img"
            src={Sm}
            alt="Ahmed"
            sx={{
              width: '100%',
              maxHeight: '300px',
              borderRadius: '20px',
              objectFit: 'cover',
            }}
          />
        </Box>

        {/* Ticket Divider */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginLeft: '-8px',
            }}
          />
          <Divider
            sx={{
              borderColor: '#2c3341',
              borderStyle: 'dashed',
              flexGrow: 1,
              borderBottomWidth: 1,
            }}
          />
          <Box
            sx={{
              width: 16,
              height: 16,
              backgroundColor: '#e6e6de',
              borderRadius: '50%',
              marginRight: '-8px',
            }}
          />
        </Box>

        {/* Ticket Bottom (Text Section) */}
        <Box
          sx={{
            backgroundColor: '#e6e6de',
            fontSize: '20px',
            textAlign: 'center',
            py: 4,
            px: 4,
            fontWeight: 500,
            borderBottomLeftRadius: '30px',
            borderBottomRightRadius: '30px',
          }}
        >
        <Typography
            sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 1,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            What does Mo do?
        </Typography>

        <Typography
            sx={{
            fontSize: '18px',
            fontWeight: 400,
            fontFamily: `'Georgia', 'Times New Roman', serif`,
            color: '#2c3341',
            }}
        >
            Mo feels more creative when it comes to social media content, relating business service concepts with current trends as well as cool memes. Mo uses his imagination to expand the startup's service quality and a better student's environment and life style
        </Typography>
        </Box>
      </Box>
    </Box>
  );
}