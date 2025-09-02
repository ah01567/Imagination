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
import cosyImage from '../Img/CosyRoom.png';

//const cosyImage = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FChatGPT%20Image%20Aug%2015%2C%202025%2C%2009_59_09%20PM.png_1755292147939?alt=media&token=6899c03f-ba0d-4e41-8013-5bfed522b6d1";
const cozy1 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy1.png_1754332401912?alt=media&token=2fac8019-836b-4f2a-a524-1281386268f0";
const cozy2 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy2.png_1754332401913?alt=media&token=a0190854-b9e0-47dd-a30a-8593f704b81a";
const cozy3 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy3.png_1754332401913?alt=media&token=62aaaff5-0ec3-4ac1-98fe-206e6f6cc785";
const cozy4 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy4.png_1754332401913?alt=media&token=d596385c-8b46-442c-aacc-fec75f0d694d";
const cozy5 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy5.png_1754332401914?alt=media&token=86f6133f-4030-41d4-ac0b-fb958b33d8b3";
const cozy6 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy6.png_1754332401914?alt=media&token=15191bb4-1a7c-428e-a082-7382f171d86e";
const cozy7 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy7.png_1754332401914?alt=media&token=7891520e-a04d-47e5-8097-533b57dad6a2";
const cozy8 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy8.png_1754332401914?alt=media&token=cdf4c9c0-ec09-4aec-9f74-e00a713c5d98";
const cozy9 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fcozy9.png_1754332401914?alt=media&token=2fec4a12-9545-484b-9477-37a23f032713";

const p1 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp1.png_1754332401915?alt=media&token=316ceb5b-412e-432c-a481-6095a85f9403";
const p2 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp2.png_1754332401915?alt=media&token=6d120613-0831-4fbf-8bf6-63b26719b728";
const p3 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp3.png_1754332401915?alt=media&token=3aff038e-b70a-4239-9369-f8fec91ce9a5";
const p4 = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fp4.png_1754332401915?alt=media&token=8c9ad264-1523-4896-872c-7d692068f58b";


const images = [
  cosyImage, 
  cozy1,
  cozy2,
  cozy3,
  cozy4,
  cozy5,
  cozy6,
  cozy7,
  cozy8,
  cozy9,            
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
  { title: 'LED string lights (2m - 20 lights)', image: cozy2 },
  { title: 'Wooden clip copper wire light string', image: cozy1 },
  { title: 'Cat wall posters (6 posters)', image: cozy5 },
  { title: '2 hanging plants', image: cozy8 },
  { title: 'Rubbit plush toy', image: cozy4 },
  { title: 'Digital alarm clock', image: cozy7 },
  { title: '6 Aromatherapy Candle (2 big - 4 small)', image: cozy5 },
  { title: '3 Chicken night lights', image: cozy5 },
  { title: 'Desktop storage (19cm x 14cm x 10cm)', image: cozy9 },
  { title: 'Weekly & monthly planner', image: cozy6 },
  { title: 'Robot plush toy', image: cozy3 },
];

const testimonials = [
  { name: 'James K.', content: 'Everything was carefully packed and looked just like the pictures.', rating: 5.0, date: '2025-07-18' },
  { name: 'Emily R.', content: 'Absolutely loved the vibe this box brought to my room!', rating: 4, date: '2025-07-20' },
  { name: 'Linda M.', content: 'Love how it comes as one set. Highly recommend.', rating: 5.0, date: '2025-07-10' },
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
    q: 'What exactly is included in the Cozy Box ?',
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


          <Typography variant="h4" fontWeight={300} fontFamily='Georgia, serif' color='#2c3915' gutterBottom>Cozy Box:</Typography>
          <Typography variant="subtitle1" color="text.secondary" fontFamily='Georgia, serif'  mx="auto">
            Cozy up your corner with warm lights, soft textures, and calm energy.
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
                    setVisibleItems(boxItems.slice(0, 6));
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
          Request your Cozy Box now →
        </Button>
      </Box>

      {/* 6. Key Benefits */}
      <Box px={2} py={2}>
        <Typography
          variant="h6"
          fontWeight={700}
          gutterBottom
          sx={{ fontFamily: 'Georgia, serif', color: '#2c3915' }}
        >
           Why Choose the Cosy Vibe Box? 💫
        </Typography>

        <Box sx={{ pl: 2 }}>
          <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif', mb: 1.5 }}
          >
            <strong>* Designed for Peace of Mind </strong> – Every item is chosen to create a calm, comforting space that helps reduce stress and support your mental wellbeing.
          </Typography>
          
          <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif', mb: 1.5 }}
          >
            <strong>* All-in-One Aesthetic</strong> – Handpicked items that instantly warm up your space, no shopping needed.
          </Typography>

          <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif', mb: 1.5 }}
          >
            <strong>* Student Budget Friendly</strong> – High vibe, low price. You get more value than buying things separately.
          </Typography>

          <Typography
            variant="body1"
            sx={{ fontFamily: 'Georgia, serif' }}
          >
            <strong>* Mood-Lifting Essentials</strong> – From soft lighting to calming scents, it’s built to boost your vibe daily.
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
          Request your Cozy Box now →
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
                Your Cozy Box request was successfully submitted. We will reach out to you very soon!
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
          <Typography variant="h6" fontWeight={700} fontFamily='Georgia, serif' fontSize= '20px' gutterBottom>Transform Your Room Into a Cozy Haven</Typography>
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
              Reserve my cozy Box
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