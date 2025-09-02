const {initializeApp} = require("firebase-admin/app");
const {onDocumentCreated} = require("firebase-functions/v2/firestore");
const {Resend} = require("resend");
require("dotenv").config();

// Initialize Firebase Admin SDK
initializeApp();

// Initialize Resend with API Key
const resend = new Resend(process.env.RESEND_API_KEY);

// Set function region explicitly
const region = "us-central1";

// Firestore Trigger: Send email on new contact message
exports.sendContactEmail = onDocumentCreated(
    {
      region,
      document: "contactMessages/{docId}",
    },
    async (event) => {
      const data = event.data?.data();

      if (!data) {
        console.error("❌ No data found in the new document.");
        return;
      }

      const emailOptions = {
        from: "Imagination <noreply@imagi9nation.com>",
        to: "henineahmed2904@gmail.com",
        subject: "New Contact Message",
        html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Comment:</strong><br/>${data.comment}</p>
      `,
      };

      try {
        await resend.emails.send(emailOptions);
        console.log("✅ Email sent!");
      } catch (error) {
        console.error("❌ Email failed:", error);
      }
    },
);
