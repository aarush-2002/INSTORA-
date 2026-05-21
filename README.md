# INSTORA-

Next-generation 10-minute quick-commerce grocery delivery with AI-led discovery.

## 🚀 Key Features
- **AI Talk & Find**: Chat with an AI assistant to find groceries based on recipes or ingredients.
- **AI Scan & Search**: Take a photo of a product to identify it and add it to your cart.
- **Ultra-Fast Delivery**: 10-minute delivery promise for grocery essentials.
- **Secure Authentication**: OTP-based login (refactored for security).

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion, Lucide React.
- **Backend**: Node.js, Express, TypeScript, Zod.
- **AI**: Google Gemini 1.5 Flash (Generative AI & Vision).

## 📦 Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/aarush-2002/INSTORA-
   cd INSTORA-
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🔒 Improvements Made
- **Modular Backend**: Logic separated into routes and services.
- **Security Fixes**: Fixed a vulnerability where OTPs were leaked in API responses.
- **Input Validation**: Integrated Zod for robust request body and environment variable validation.
- **Frontend Refactoring**: Started breaking down the monolithic `App.tsx` into reusable components and types.
