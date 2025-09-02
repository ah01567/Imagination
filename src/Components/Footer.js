import React, {useState} from 'react';
import { db } from '../Firebase'; 
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';


const amex = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Famex.jpg_1755600217799?alt=media&token=f5d0f4cb-9dd1-4c37-bb04-16941dc44f4e";
const visa = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fvisa.jpg_1755600217798?alt=media&token=dcaeaf40-f5c5-45b4-a763-f98d1abd5c4d";
const mastercard = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fmastercard.jpg_1755600217798?alt=media&token=9994f61e-9185-40f9-9bf6-4a2904997a6b"; 
const applepay = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FapplePay.jpg_1755600217798?alt=media&token=1c72e199-2d14-4e2a-af29-8359783d9253"; 
const googlepay = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2FgooglePay.jpg_1755600217798?alt=media&token=6121e765-3a1e-4a0b-89b9-3db9c3c1917e";
const paypal = "https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Fpaypal.jpg_1755600217788?alt=media&token=e59e227b-0825-4ebd-add5-48124b53113b"; 

export default function Footer() {

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  // Sace Subscriber's Email
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus('Please enter a valid email.');
      return;
    }
    try {
      await addDoc(collection(db, 'footerSubscribers'), {
        email: email.trim(),
        date: serverTimestamp()
      });
      setStatus('Thank you for subscribing!');
      setEmail('');
    } catch (error) {
      console.error('Error saving email:', error);
      setStatus('Something went wrong. Please try again.');
    }
  };


  return (
    <>
      <footer style={{ backgroundColor: '#f5f5f2', padding: '40px 20px', fontFamily: 'Segoe UI, sans-serif' }}>
        {/* Container */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px'
        }}>
          {/* Top Sections */}
          <div className="footer-top">

            {/* Column 0: Email Signup */}
            <div className="footer-col">
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#1d1d1d'
              }}>IMAGINATION WORLD</h3>

              <form 
                onSubmit={handleSubscribe}
                style={{
                  display: 'flex',
                  maxWidth: '320px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    border: 'none',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: '#1d1d1d',
                    color: '#fff',
                    fontWeight: '600',
                    padding: '0 16px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  JOIN NOW
                </button>
              </form>

              {/* Status message */}
              {status && (
                <p style={{
                  fontSize: '0.8rem',
                  color: status.includes('Thank') ? 'green' : 'red',
                  marginTop: '8px'
                }}>
                  {status}
                </p>
              )}

              <p style={{
                fontSize: '0.8rem',
                color: '#4a4a4a',
                marginTop: '8px',
                lineHeight: '1.4'
              }}>
                By registering, I agree to receive emails from Imagination. Click to read{' '}
                <a style={{ color: '#1d1d1d', textDecoration: 'underline' }}>Terms & Services</a> and{' '}
                <a style={{ color: '#1d1d1d', textDecoration: 'underline' }}>Privacy Policy</a>.
              </p>
              
              <div style={{ display: 'flex', gap: '20px' }}>
                <a href="https://www.facebook.com/profile.php?id=61578929908422" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                    fill="#2c3915" viewBox="0 0 24 24" width="30" height="30">
                    <path d="M9 8h-3v4h3v12h5v-12h3.6l.4-4h-4v-1.7c0-1 0.2-1.3 1.1-1.3h2.9v-5h-3.8c-3.6 0-5.2 1.6-5.2 4.6v3.4z" />
                  </svg>
                </a>

                <a href="https://www.instagram.com/imagi9nation/" target="_blank" rel="noopener noreferrer" style={{ color: '#2c3915' }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    width="30"
                    height="30"
                  >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                </a>

                <a href="https://www.tiktok.com/@imagi9nationtiktok?lang=en" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                    fill="#2c3915" viewBox="0 0 448 512" width="30" height="30">
                    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 1: About */}
            <div className="footer-col">
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#1d1d1d'
              }}>Imagination</h3>
              <p style={{
                fontSize: '0.95rem',
                color: '#4a4a4a',
                lineHeight: '1.6',
                maxWidth: '300px'
              }}>
                Helping you bring your room to life with curated decoration kits designed to match your unique vibe.
              </p>
            </div>

            {/* Column 1: About */}
            <div className="footer-col">
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#1d1d1d'
              }}>Our room vibe collections</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li><a href="/collections/CozyBox" style={linkStyle}>Cozy Room</a></li>
                <li><a href="/collections/GamingBox" style={linkStyle}>Gaming Room </a></li>
                <li><a href="/collections/BohoBox" style={linkStyle}>Boho Room</a></li>
              </ul>
            </div>

            {/* Column 2: Links */}
            <div className="footer-col">
              <h4 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#1d1d1d'
              }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li><a href="/" style={linkStyle}>Home</a></li>
                <li><a href="/kits" style={linkStyle}>Our Collections</a></li>
                <li><a href="/quiz" style={linkStyle}>Discover your vibe</a></li>
                <li><a href="/about" style={linkStyle}>About Us</a></li>
                <li><a href="/contactUs" style={linkStyle}>Contact Us</a></li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="footer-col">
              <h4 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#1d1d1d'
              }}>Customer Support</h4>
              <p style={contactText}>Email: contact@imagi9nation.com</p>
              <p style={contactText}>Phone: +447719596161</p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid #ddd', marginTop: '20px' }} />

          {/* Bottom */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            {/* Payment Images */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <img src={amex} alt="American Express" style={{ height: '28px' }} />
              <img src={applepay} alt="Apple Pay" style={{ height: '35px' }} />
              <img src={googlepay} alt="Google Pay" style={{ height: '28px' }} />
              <img src={visa} alt="Visa" style={{ height: '28px' }} />
              <img src={mastercard} alt="MasterCard" style={{ height: '28px' }} />
              <img src={paypal} alt="PayPal" style={{ height: '28px' }} />
            </div>

            <span>&copy; {new Date().getFullYear()} Imagination. All rights reserved.</span>
            <span>Designed with ❤️</span>
          </div>

        </div>
      </footer>

      {/* Responsive styles */}
      <style>{`
        .footer-top {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-col {
          min-width: 220px;
        }
        @media (min-width: 768px) {
          .footer-top {
            flex-direction: row;
            justify-content: space-between;
            align-items: flex-start;
            gap: 32px;
          }
          .footer-col {
            flex: 1;
          }
        }
        @media (min-width: 1024px) {
          .footer-top {
            gap: 40px;
          }
        }
      `}</style>
    </>
  );
}

const linkStyle = {
  textDecoration: 'none',
  color: '#2c3341',
  fontSize: '0.95rem',
  display: 'block',
  marginBottom: '6px'
};

const contactText = {
  color: '#4a4a4a',
  fontSize: '0.95rem',
  marginBottom: '6px'
};
