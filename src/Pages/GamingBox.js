import React, {useState} from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  Paper, 
  TextField,
  Modal,
  IconButton,
  Collapse, 
  Divider
} from '@mui/material';
import { getFirestore, collection, addDoc, serverTimestamp, doc, setDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "../Firebase";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import StarIcon from '@mui/icons-material/Star';
import { useNavigate } from 'react-router-dom';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CloseIcon from '@mui/icons-material/Close';
import ButtonBase from '@mui/material/ButtonBase';
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';
import cosyImage from '../Img/GamingRoom.png';

//const cosyImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fa9f34c9b-1a83-41e7-aeb2-49dec8c1784c.jpeg_1755012563469?alt=media&token=f6e0df76-edc1-499f-a748-c391703728d4";
const cozy1 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming1.png_1755007808220?alt=media&token=f7463a06-fcc1-4c49-8951-5f5112b9c0ba";
const cozy2 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming2.png_1755007808223?alt=media&token=dd9bfe2a-80aa-4fcc-83f5-6a1ca9d8d755";
const cozy3 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming3.png_1755007808223?alt=media&token=19f99868-29ac-4feb-9007-5a90dca0ff74";
const cozy4 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming4.png_1755007808224?alt=media&token=11fc34fd-bc52-4222-aa7e-a8cdc0bc2e12";
const cozy5 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming5.png_1755007808225?alt=media&token=fbc8faf0-3e7e-467d-bfdd-39af76ad503d";
const cozy6 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming6.png_1755007808226?alt=media&token=98ad0dba-cc3c-40cf-918d-cc7e785509ef";
const cozy7 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fgaming7.png_1755007808226?alt=media&token=7c13662b-eba1-4ec1-bafe-4fefbf71cb27";

// const p1 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp1.png_1754332401915?alt=media&token=316ceb5b-412e-432c-a481-6095a85f9403";
// const p2 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp2.png_1754332401915?alt=media&token=6d120613-0831-4fbf-8bf6-63b26719b728";
// const p3 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp3.png_1754332401915?alt=media&token=3aff038e-b70a-4239-9369-f8fec91ce9a5";
// const p4 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp4.png_1754332401915?alt=media&token=8c9ad264-1523-4896-872c-7d692068f58b";


const images = [
  cosyImage, 
  cozy1,
  cozy2,
  cozy3,
  cozy4,
  cozy5,
  cozy6,
  cozy7,       
];

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  appendDots: dots => (
    <Box sx={{ mt: 1, display: 'flex', justifyContent: 'center' }}>
      <ul style={{ margin: 0, padding: 0, display: 'flex' }}>{dots}</ul>
    </Box>
  ),
};


const boxItems = [
  { title: 'Gaming energy LED light', image: cozy6 },
  { title: 'Gaming room light switch decor', image: cozy4 },
  { title: 'Gaming mouse pad 60cm x 30cm', image: cozy5 },

  { title: '5 Gaming wall posters 30cm x 40cm', image: cozy3 },
  { title: 'Gaming stand headset hang', image: cozy1 },
  { title: 'Gaming controller hand stand', image: cozy7 },
  { title: 'Gaming designed cloths basket', image: cozy2 },
];

const testimonials = [
  {
    name: 'Alex G.',
    content: 'This Gaming Box turned my dull room into a legit gamer setup. The lights are insane!',
    rating: 5,
    date: '2025-07-25',
  },
  {
    name: 'Sophie M.',
    content: 'Loved the attention to detail. It made my late-night gaming sessions so much more immersive.',
    rating: 4,
    date: '2025-07-23',
  },
];

// const relatedProducts = [
//   { title: '2 Soft white pillows', image: p1, size: '60cm x 32cm', price: '15.99£', rating: '4' },
//   { title: 'Cosy creamy duvet', image: p2, size: '80cm x 100cm', price: '21.99£', rating: '5'   },
//   { title: 'Cosy bear slippers', image: p3, size: '12cm x 18cm', price: '9.99£', rating: '3'   },
//   { title: 'cosy sleepy cat light', image: p4, size: '10cm x 12cm', price: '5.99£', rating: '5'   },
// ];

const faqs = [
  {
    q: 'Delivery policy',
    a: 'Your box will arrive at your doorstep within 7 days MAX.',
  },
  {
    q: 'Return policy',
    a: 'Clients satisfaction is our top priority. If they wish to return the box, we will FULLY REFUND their money back as long as they provide us with the reason of the return and the returned items must be on their perfect condition',
  },
  {
    q: 'What exactly is included in the Gaming Box ?',
    a: 'It depends on the Box size you are buying. For example small boxes contain 3 decoration items while Large boxes contain 12. You can view the exact items on the top of this page. ',
  },
  {
    q: 'Will the items in my box look exactly like the pictures?',
    a: 'Our aim is to be super transparent with our clients. Therefore, we try to display our box items on the webpage almost EXACTLY as you will receive them. Also, we provide all the necessary information for each item (e.g weight, size ...)',
  },
];


const CollectionBox = () => {

  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('S');
  const [price, setPrice] = useState('£19.99');
  const [visibleItems, setVisibleItems] = useState(boxItems.slice(0, 3));
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleIncrease = () => setQuantity(prev => prev + 1);
  const handleDecrease = () => {if (quantity > 1) setQuantity(prev => prev - 1);};
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);



  // Save submitted form in DB
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSize) {
      alert("Please select a box size before reserving.");
      return;
    }
    setIsSubmitting(true);

    const formData = {
      fullName,
      phone,
      email,
      address,
      quantity,
      boxTitle: 'Cosy Box',
      selectedSize,
      price,
      createdAt: serverTimestamp(),
    };


    try {
      await addDoc(collection(db, "orders"), formData);
      setFormSubmitted(true);

      const notifRef = doc(db, "AdminNotifications", "main");
      await setDoc(
        notifRef,
        { orders: increment(1) }, 
        { merge: true }       
      );

    } catch (error) {
      console.error("Error submitting request:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <Box>
      {/* 1. Hero Image */}
      <Box sx={{ width: '90%', mx: 'auto', mt: 2 }}>

        {/* 1. Hook Title & Description */}
        <Box>
          {/* Back Link */}
          <Typography
            onClick={() => navigate('/collections')}
            sx={{
              fontSize: '0.9rem',
              color: '#2c3915',
              cursor: 'pointer',
              display: 'flex',            
              alignItems: 'center',     
              gap: '4px',                 
              mb: 1,
              fontFamily: 'Georgia, serif',
              textDecoration: 'underline', 
              width: 'fit-content'     
            }}
          >
            <ArrowLeftIcon fontSize="small" />
            Back to Collections
          </Typography>

          <Typography variant="h4" fontWeight={300} fontFamily='Georgia, serif' color='#2c3915' gutterBottom>Gaming Box:</Typography>
          <Typography variant="subtitle1" color="text.secondary" fontFamily='Georgia, serif'  mx="auto">
            Make the nights you spend in room feel like a game adventure 
          </Typography>
        </Box>

        <Box display="flex">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} sx={{ color: '#facc15', fontSize: 22, mb: 2 }} />
          ))}
        </Box>

        {/* 2. Image Carousel */}
        <Slider {...settings}>
          {images.map((img, idx) => (
            <Box
              key={idx}
              component="img"
              src={img}
              alt={`slide-${idx}`}
              sx={{
                width: '100%',
                height: '70vh',
                objectFit: 'cover',
                borderRadius: 1,
              }}
            />
          ))}
        </Slider>

        {/* Custom CSS to move dots below */}
        <style>
          {`
            .slick-dots {
              position: static !important;
              margin-top: 10px;
            }

            .slick-dots li button:before {
              font-size: 12px;
              color: #ccc;
            }

            .slick-dots li.slick-active button:before {
              color: #444;
            }
          `}
        </style>
      </Box>

      {/* Box sizes section*/}
      <Box>
        <Box px={2} py={3}>
          <Box display="flex" justifyContent="space-between" alignItems="center" >
            <Typography
              variant="h5"
              fontWeight={900}
              fontFamily="Georgia, serif"
              gutterBottom
              color="#2c3915"
            >
              Box Size
            </Typography>

          {/* Price */}
          <Typography fontWeight={600} fontSize="28px" fontFamily="Georgia, serif" color="darkgreen">
            {price}
          </Typography>
          </Box>

          <Box display="flex" gap={2} flexWrap="wrap">
            {['S', 'M', 'L'].map((size) => (
              <ButtonBase
                key={size}
                onClick={() => {
                  setSelectedSize(size);
                  if (size === 'S') {
                    setPrice('£19.99');
                    setVisibleItems(boxItems.slice(0, 3));
                  } else if (size === 'M') {
                    setPrice('£43.99');
                    setVisibleItems(boxItems.slice(0, 5));
                  } else if (size === 'L') {
                    setPrice('£63.99');
                    setVisibleItems(boxItems);
                  }
                }}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: '30px',
                  border: selectedSize === size ? '2px solid' : '2px solid #ccc',
                  borderColor: selectedSize === size ? 'primary.main' : '#ccc',
                  fontWeight: 600,
                  fontFamily: 'Georgia, serif',
                  fontSize: '12px',
                  backgroundColor: selectedSize === size ? '#5072A7' : '#fff',
                  color: selectedSize === size ? '#fff' : '#333',
                  transition: 'all 0.3s ease',
                }}
              >
                {size}
              </ButtonBase>
            ))}
          </Box>
        </Box>
      </Box>


      {/* 3. What's in the Box */}
      <Box px={2} py={1}>
        <Typography
          variant="h5"
          fontWeight={900}
          fontFamily="Georgia, serif"
          color="#2c3915"
          gutterBottom
        >
          What's Inside the Box?
        </Typography>

        {/* Flex container instead of Grid */}
        <Box display="flex" flexWrap="wrap" gap={2}>
          {visibleItems.map((item, index) => (
            <Paper
              key={index}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: { xs: 1.5, sm: 2 },
                borderRadius: 1,
                width: '40%',
                minWidth: { xs: 'auto', sm: 200 }, 
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              }}
            >
              <Typography
                fontWeight={500}
                fontFamily="Georgia, serif"
                fontSize={{ xs: '0.9rem', sm: '1rem' }} 
              >
                {item.title}
              </Typography>
              <CardMedia
                component="img"
                image={item.image}
                alt={item.title}
                sx={{
                  height: { xs: 45, sm: 60 },
                  width: { xs: 45, sm: 60 },
                  borderRadius: 1,
                  objectFit: 'cover',
                }}
              />
            </Paper>
          ))}
        </Box>

      </Box>

      {/* 4. Delivery Info */}
      <Box px={2} py={2}>
        <Typography variant="h6" fontWeight={900} fontFamily='Georgia, serif' color='#2c3915' gutterBottom>Delivery Information 🚚</Typography>
        <Typography variant="body1" fontFamily='Georgia, serif' color="text.secondary">
          Once your box is requested, it will be shipped in no more than 4 days and delivered to your doorstep within 3 days. (Total of 7 days max)
        </Typography>
      </Box>

      {/* 5. Call to Action */}
      <Box textAlign="center" py={2}>
        <Button
          variant="contained"
          size="large"
          onClick={handleOpen}
          sx={{
            borderRadius: 2,
            px: 5,
            py: 1.5,
            width: '90%',
            fontFamily: 'Georgia, serif',
            backgroundColor: '#2c3915',
            color: 'White', 
            '&:hover': {
              backgroundColor: '#d6d6ce', 
            },
          }}
        >
          Request your Gaming Box now →
        </Button>
      </Box>

      {/* 6. Key Benefits */}
      {/* 6. Key Benefits */}
      <Box px={2} py={2}>
        <Typography
            variant="h6"
            fontWeight={700}
            gutterBottom
            sx={{ fontFamily: 'Georgia, serif', color: '#2c3915' }}
        >
            Why Choose the Gaming Box? 🎮
        </Typography>

        <Box sx={{ pl: 2 }}>
            <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif', mb: 1.5 }}
            >
            <strong>* Game-Ready Atmosphere</strong> – LED lights, themed decor, and immersive accessories transform your space into the ultimate gamer zone.
            </Typography>

            <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif', mb: 1.5 }}
            >
            <strong>* All Essentials in One Box</strong> – Save time hunting for gaming vibes. We’ve curated everything for you in one sleek pack.
            </Typography>

            <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif', mb: 1.5 }}
            >
            <strong>* Built for Student Budgets</strong> – Affordable, aesthetic, and high-quality—ideal for gamers on a uni allowance.
            </Typography>

            <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif' }}
            >
            <strong>* Boost Focus & Fun</strong> – From Gaming lighting to inspiring wall art, it’s designed to enhance both your chill and game time.
            </Typography>
        </Box>
      </Box>


      {/* 7. Testimonials */}
      <Box px={2} py={2}>
        <Typography
          variant="h6"
          gutterBottom
          fontWeight={900}
          sx={{ fontFamily: 'Georgia, serif' }}
        >
          What Our Customers Say?
        </Typography>

        {/* Horizontal scroll container */}
        <Box
          sx={{
            display: 'flex',
            overflowX: 'auto',
            overflowY: 'visible', 
            gap: 3,
            pb: 1,
            px: 1,
            scrollSnapType: 'x mandatory',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {testimonials.map((t, index) => (
            <Box
              key={index}
              sx={{
                width: 300,             
                flexShrink: 0,
                scrollSnapAlign: 'start',
                position: 'relative',
              }}
            >
              {/* Star Rating Row */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  pr: 1,
                  mb: 1,
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    sx={{
                      color: i < Math.round(t.rating) ? '#facc15' : '#e0e0e0',
                      fontSize: 20,
                    }}
                  />
                ))}
              </Box>

              {/* Testimonial Ticket */}
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: '#f5f5f2',
                  boxShadow: 3,
                  height: 'auto', 
                  overflow: 'visible',
                  textAlign: 'center'
                }}
              >
                <Typography fontWeight={600}>{t.name}</Typography>
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  justifyContent="center"  
                  color="text.secondary"
                  mb={1}
                >
                  <CalendarMonthIcon fontSize="small" />
                  <Typography variant="caption">{t.date}</Typography>
                </Box>
                <Typography color="text.secondary">
                  “{t.content}”
                </Typography>
              </Paper>
            </Box>
          ))}
        </Box>
      </Box>

      {/* 8. Related Products 
      <Box px={2} py={2}>
        <Typography
          variant="h6"
          fontWeight={900}
          fontFamily="Georgia, serif"
          gutterBottom
        >
          You Might Also Like ...
        </Typography>

        <Box
          sx={{
            display: 'flex',
            overflowX: 'auto',
            gap: 3,
            py: 1,
            scrollbarWidth: 'none', 
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {relatedProducts.map((product, index) => (
            <Card
              key={index}
              onClick={() => navigate(product.path)}
              sx={{
                width: 250,
                flex: '0 0 auto',
                borderRadius: 1,
                cursor: 'pointer',
              }}
            >
              <CardMedia
                component="img"
                image={product.image}
                alt={product.title}
                sx={{ height: 200, objectFit: 'cover' }}
              />
              <CardContent>
                <Typography fontWeight={500} fontFamily='Georgia, serif'>{product.title}</Typography>
                <Typography fontWeight={100} fontFamily='Georgia, serif' fontSize='12px' color='gray'>{product.size}</Typography>
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography
                    fontWeight={100}
                    fontFamily="Georgia, serif"
                    fontSize="18px"
                    color="darkgreen"
                  >
                    {product.price}
                  </Typography>

                  {/* Rating Stars 
                  <Box display="flex" alignItems="center">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        sx={{ color: i < product.rating ? '#facc15' : '#ccc', fontSize: 18 }}
                      />
                    ))}
                  </Box>

                </Box>
                <Box display="flex" alignItems="center" justifyContent="center"> <AddShoppingCartIcon sx={{border: 'solid black 1px', mt: 1, borderRadius: '20px', padding: '8px 30px', alignItems:"center"}}/> </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
      */}


      {/* 10. FAQ */}
      <Box px={2} py={2} sx={{width: '95%'}}>
        <Typography
          variant="h5"
          fontWeight={900}
          sx={{ fontFamily: 'Georgia, serif', color: '#2c3915', mb: 1 }}
        >
          FAQ:
        </Typography>

        <Divider />

        {faqs.map((item, i) => (
          <Box key={i}>
            <Box
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                py: 2,
                cursor: 'pointer',
              }}
            >
              <Typography
                sx={{ fontFamily: 'Georgia, serif', fontSize: '1.1rem', fontWeight: 500 }}
              >
                {item.q}
              </Typography>

              <Typography
                sx={{ fontSize: 28, lineHeight: 1, fontWeight: 300, userSelect: 'none' }}
              >
                {openFaq === i ? '−' : '+'}
              </Typography>
            </Box>

            <Collapse in={openFaq === i} timeout="auto" unmountOnExit>
              <Box sx={{ pb: 2, pr: 1 }}>
                <Typography color="text.secondary" sx={{ fontFamily: 'Georgia, serif' }}>
                  {item.a}
                </Typography>
              </Box>
            </Collapse>

            <Divider />
          </Box>
        ))}
      </Box>


      {/* 9. Final CTA */}
      <Box textAlign="center" py={2}>
        <Button
          variant="contained"
          size="large"
          onClick={handleOpen}
          sx={{
            borderRadius: 2,
            px: 5,
            py: 1.5,
            width: '90%',
            fontFamily: 'Georgia, serif',
            backgroundColor: '#2c3915',
            color: 'White', 
            '&:hover': {
              backgroundColor: '#d6d6ce', 
            },
          }}
        >
          Request your Gaming Box now →
        </Button>
      </Box>


      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'white',
            width: { xs: '80%', md: 500 },
            maxHeight: '70vh',
            overflowY: 'auto',
            p: 4,
            borderRadius: 4,
            boxShadow: 24,
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={handleClose}
            sx={{ position: 'absolute', top: 8, right: 8 }}
          >
            <CloseIcon />
          </IconButton>

          {formSubmitted ? (
            <Box textAlign="center">
              <Typography variant="h5" fontFamily="Georgia, serif" fontWeight={600}>
                🎉 Thank you!
              </Typography>
              <Typography fontFamily="Georgia, serif" mt={1}>
                Your Gaming Box request was successfully submitted. We will reach out to you very soon!
              </Typography>
            </Box>
          ) : isSubmitting ? (
            <Box display="flex" justifyContent="center" alignItems="center" height="200px">
              <Typography fontFamily="Georgia, serif">Submitting...</Typography>
            </Box>
          ) : (
            <>
          {/* Product Image */}
          <Box
            component="img"
            src={cosyImage} 
            sx={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 2, mb: 2, mt: 2 }}
          />

          {/* Title + Price + Quantity */}
          <Typography variant="h6" fontWeight={700} fontFamily='Georgia, serif' fontSize= '20px' gutterBottom>Make the nights you spend in room feel like a game adventure </Typography>
          <Typography variant="h6" fontWeight={100} fontFamily='Georgia, serif' fontSize= '12px' gutterBottom>Your box is estimated to arrive to your door step within the next 3 days!</Typography>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography fontWeight={600} fontSize="28px" color="darkgreen"> {price} </Typography>

            <Box sx={{ alignItems: 'center', gap: 1 }}>
            <Box display="flex" alignItems="center" sx={{ mb: 2, mt:2 }}>
              <Typography sx={{ mr: 2, color: 'gray' }}>Quantity</Typography>
              <Box display="flex" alignItems="center" border="1px solid #ccc" borderRadius={2}>
                <Button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  sx={{ minWidth: 30, fontSize: 18 }}
                >
                  -
                </Button>
                <Box px={2}>{quantity}</Box>
                <Button
                  onClick={() => setQuantity(quantity + 1)}
                  sx={{ minWidth: 30, fontSize: 18 }}
                >
                  +
                </Button>
              </Box>
            </Box>
            </Box>

          </Box>

          {/* Form Fields */}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Full Name"
              fullWidth
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              sx={{ mb: 2 }}
              required
            />
            <TextField
              label="Phone Number"
              fullWidth
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              sx={{ mb: 2 }}
              required
            />
            <TextField
              label="Email address"
              type="email"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
              required
            />
            <TextField
              label="Address Post Code"
              fullWidth
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              sx={{ mb: 2 }}
              required
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                mt: 2,
                borderRadius: 3,
                fontFamily: 'Georgia, serif',
                backgroundColor: '#2c3915',
              }}
            >
              Reserve my Gaming Box
            </Button>
            </form>
           </>
          )}
        </Box>
      </Modal>

    </Box>
  );
};

export default CollectionBox;