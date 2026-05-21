import { Router } from "express";
import { z } from "zod";

const router = Router();

const requestOtpSchema = z.object({
  phone: z.string().min(10).max(15),
});

const verifyOtpSchema = z.object({
  phone: z.string().min(10).max(15),
  otp: z.string().length(6),
});

// Auth Flow
router.post("/request-otp", (req, res) => {
  const result = requestOtpSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: "Invalid phone number", details: result.error.format() });
  }

  const { phone } = result.data;
  
  // FIXED: Do not send the OTP back in the response for security.
  // In a real app, this would trigger an SMS service.
  console.log(`OTP requested for ${phone}. Sending demo OTP: 123456`);
  
  res.json({ 
    success: true, 
    message: "OTP sent successfully to " + phone,
    // demoOtp: "123456" // REMOVED: Vulnerability fix
  });
});

router.post("/verify-otp", (req, res) => {
  const result = verifyOtpSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: "Invalid request", details: result.error.format() });
  }

  const { phone, otp } = result.data;

  // Mock verification
  if (otp === "123456") {
    res.json({ 
      success: true, 
      message: "Verification successful",
      token: "mock-jwt-token-signed-correctly" 
    });
  } else {
    res.status(401).json({ success: false, message: "Invalid OTP" });
  }
});

export default router;
