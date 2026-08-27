# ✨ Lumina — AI Photo Editing Copilot

> **Edit smarter. Create better.**

Lumina is an AI-powered photo editing platform that combines a professional photo editor with an intelligent AI assistant.

Instead of making users guess what needs to be improved, Lumina **analyzes the uploaded photo and provides actionable editing recommendations** for lighting, colors, composition, exposure, and overall image quality.

Users can apply AI recommendations directly inside the editor or manually fine-tune their photos using professional editing tools.

---

## 🚀 What is Lumina?

Traditional photo editors give you hundreds of editing controls and leave you to figure out what to change.

**Lumina adds an AI editing copilot.**

```text
Upload Photo
      ↓
AI Analyzes Image
      ↓
Detects Issues & Improvements
      ↓
Generates Editing Recommendations
      ↓
User Reviews Suggestions
      ↓
Apply Changes
      ↓
Manual Fine-Tuning
      ↓
Export Final Image
```

### 💡 Example

After uploading a portrait, Lumina might recommend:

```text
AI Analysis

✓ Composition looks good
⚠ Highlights are slightly high
⚠ Image has a cool color tone
⚠ Background is brighter than the subject

Recommended Adjustments

Exposure      +0.2
Highlights    -15
Shadows       +10
Temperature   +6
Saturation    +4
```

The user can apply these recommendations directly to the image.

---

# 🎯 Key Features

### 🤖 AI Photo Assistant

The AI analyzes the actual uploaded image and provides intelligent editing suggestions.

It can analyze:

- Lighting
- Exposure
- Highlights
- Shadows
- Color balance
- Temperature
- Saturation
- Composition
- Subject positioning
- Image quality

### 🎨 Professional Photo Editor

Lumina provides manual editing controls including:

- Brightness
- Exposure
- Contrast
- Saturation
- Temperature
- Highlights
- Shadows
- Sharpness
- Filters
- Crop
- Rotate
- Flip
- Text
- Shapes
- Drawing
- Layers
- Undo / Redo

### 💬 Natural Language Editing

Users can tell the AI what they want to change.

Examples:

```text
"Make this photo cinematic."

"Improve the lighting."

"Make the colors warmer."

"Make this Instagram ready."

"Make the image more vibrant."
```

The AI converts these requests into structured editing operations that can be applied to the editor.

### 🔐 Google Authentication

Secure authentication using Google OAuth.

Users can:

- Sign in with Google
- Access their dashboard
- Save projects
- Reopen previous edits
- Manage their profile

### 🌙 Dark & ☀️ Light Mode

Lumina supports both:

- Professional dark editing workspace
- Clean light interface

The selected theme is persisted for the user.

### 🖼️ Before / After

Compare the original and edited image using:

- Before / After toggle
- Side-by-side comparison
- Interactive comparison

### 💾 Project Management

Users can:

- Create projects
- Save projects
- Rename projects
- Reopen projects
- Delete projects
- Continue previous edits

---

# 🏗️ Architecture

```text
                         ┌──────────────────────┐
                         │       User           │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   React Frontend     │
                         │   Vite + Tailwind    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │      FastAPI         │
                         │       Backend        │
                         └───────┬───────┬──────┘
                                 │       │
                    ┌────────────┘       └─────────────┐
                    ▼                                  ▼
             ┌─────────────┐                    ┌─────────────┐
             │ PostgreSQL  │                    │ Gemini AI   │
             │   Database  │                    │ Vision LLM  │
             └─────────────┘                    └─────────────┘
```

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- TypeScript / JavaScript
- Canvas-based photo editing

## Backend

- Python
- FastAPI
- SQLAlchemy
- PostgreSQL

## AI

- Google Gemini
- Vision-based image analysis
- AI-powered editing recommendations
- Natural language editing

## Authentication

- Google Identity Services
- OAuth 2.0

## Infrastructure

- Docker
- PostgreSQL
- Vercel / Netlify
- Render / Railway / Fly.io

---

# 📁 Project Structure

```text
lumina/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── .env.example
│   └── requirements.txt
│
└── README.md
```

---

# ⚡ Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/Sach-in2024/Lumina.git

cd Lumina
```

> Replace the repository URL if your actual GitHub repository uses a different name.

---

# 🎨 Frontend Setup

```bash
cd frontend

npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Add your Google Client ID:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_API_BASE_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

> If `VITE_GOOGLE_CLIENT_ID` is not configured, the application can fall back to demo authentication for local development.

---

# ⚙️ Backend Setup

Open another terminal:

```bash
cd backend
```

### Windows

```bash
python -m venv venv

venv\Scripts\activate
```

### macOS / Linux

```bash
python -m venv venv

source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create environment file:

```bash
cp .env.example .env
```

Configure:

```env
DATABASE_URL=your_postgresql_url
GOOGLE_CLIENT_ID=your_google_client_id
JWT_SECRET=your_secret
GEMINI_API_KEY=your_gemini_api_key
CORS_ORIGINS=http://localhost:5173
```

Run the backend:

```bash
uvicorn app.main:app --reload --port 8000
```

Backend:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

---

# 🐘 PostgreSQL Setup

The fastest way to run PostgreSQL locally is Docker:

```bash
docker run --name lumina-db \
  -e POSTGRES_USER=lumina \
  -e POSTGRES_PASSWORD=lumina \
  -e POSTGRES_DB=lumina \
  -p 5432:5432 \
  -d postgres:16
```

Example local database URL:

```env
DATABASE_URL=postgresql://lumina:lumina@localhost:5432/lumina
```

For local development, the application can automatically create database tables on startup.

For production, use **Alembic migrations**:

```bash
alembic revision --autogenerate -m "init"

alembic upgrade head
```

---

# 🔑 Google OAuth Setup

1. Open Google Cloud Console.
2. Create a new project.
3. Configure the OAuth consent screen.
4. Select **External** if required.
5. Add the required scopes:
   - `email`
   - `profile`
6. Go to:

```text
Credentials → Create Credentials → OAuth Client ID
```

7. Select:

```text
Web Application
```

8. Add:

```text
Authorized JavaScript Origins:

http://localhost:5173
```

The application uses the Google Identity Services popup flow, so a traditional redirect URI is not required.

9. Copy the Client ID into both:

```env
# frontend/.env

VITE_GOOGLE_CLIENT_ID=your_client_id
```

and:

```env
# backend/.env

GOOGLE_CLIENT_ID=your_client_id
```

Both values must match.

---

# 🤖 Gemini API Setup

Lumina uses Gemini for AI-powered image analysis.

Create an API key from Google AI Studio.

Add it to:

```env
GEMINI_API_KEY=your_api_key
```

### ⚠️ Security

Never expose the Gemini API key in the frontend.

The AI requests should go through the FastAPI backend:

```text
Frontend
   ↓
FastAPI
   ↓
Gemini API
   ↓
AI Response
   ↓
Frontend
```

---

# 🖼️ Image Storage

Currently, project image URLs are stored as strings.

For production, connect an object-storage provider such as:

- Cloudflare R2
- Amazon S3
- Supabase Storage

Recommended architecture:

```text
User
 ↓
Frontend
 ↓
Signed Upload URL
 ↓
Object Storage
 ↓
Project Database
```

This avoids sending large image files through the application server unnecessarily.

---

# 🚀 Deployment

## Frontend

Recommended:

- Vercel
- Netlify

Set the frontend root directory to:

```text
frontend/
```

Configure:

```env
VITE_GOOGLE_CLIENT_ID
VITE_API_BASE_URL
```

## Backend

Recommended:

- Render
- Railway
- Fly.io

Configure:

```env
DATABASE_URL
GOOGLE_CLIENT_ID
JWT_SECRET
GEMINI_API_KEY
CORS_ORIGINS
```

## Database

Production PostgreSQL can be hosted using:

- Neon
- Supabase
- Managed PostgreSQL

Update:

```env
DATABASE_URL
```

with the production connection string.

---

# 🔒 Production Checklist

- [ ] Replace demo authentication
- [ ] Use production Google OAuth credentials
- [ ] Configure CORS properly
- [ ] Keep API keys server-side
- [ ] Add image/file validation
- [ ] Add file size limits
- [ ] Configure object storage
- [ ] Use HTTPS
- [ ] Use Alembic migrations
- [ ] Add rate limiting
- [ ] Configure secure JWT handling
- [ ] Add proper error handling

---

# 🧠 Future Roadmap

- [ ] AI background removal
- [ ] AI object removal
- [ ] Generative fill
- [ ] AI image upscaling
- [ ] Smart background replacement
- [ ] AI face retouching
- [ ] AI color grading
- [ ] Custom AI presets
- [ ] Advanced layer system
- [ ] Cloud project synchronization
- [ ] Mobile-responsive editor
- [ ] Collaborative editing

---

# 🌟 Why Lumina?

Most photo editors give users powerful tools.

Lumina tries to answer a different question:

> **"What should I actually change in this photo?"**

Instead of forcing users to understand every editing parameter, Lumina uses AI to analyze the image, explain what could be improved, and turn those recommendations into actionable edits.

```text
Traditional Editor
       ↓
User decides what to fix
       ↓
Manual Editing


Lumina
       ↓
AI understands the photo
       ↓
AI recommends improvements
       ↓
User approves
       ↓
Automatic + Manual Editing
```

---

# 👨‍💻 Author

## Sachin Kumar

**AI & Data Science | Machine Learning | Generative AI | Agentic AI**

🔗 GitHub:  
https://github.com/Sach-in2024

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub.

**Built with AI, creativity, and a lot of debugging. 🚀**
