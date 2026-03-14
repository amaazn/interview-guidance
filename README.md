# AI Interview Preparation Platform

An **AI-powered full-stack application** that helps job seekers prepare for interviews by analyzing their **resume and a target job description**.  
The system generates a **match score, skill gap analysis, tailored interview questions, and a personalized study plan** using AI.

---

# Project Overview

## Problem
Job seekers often prepare using **generic interview resources**, but companies ask questions based on **specific job descriptions and required skills**.

## Solution
This platform uses **AI to compare a user's resume with a job description** and generates a **personalized interview preparation report**.

## Example Use Case
A developer applying for **Senior React Developer at Google** uploads their resume and job description.

The system generates:

- **Match Score** (e.g., 75%)
- **Missing Skills** (e.g., WebSockets, System Design)
- **Likely Technical Interview Questions**
- **Behavioral Questions**
- **Day-by-day Preparation Plan**

## Target Users

- Fresh Graduates
- Software Engineers
- Career Switchers
- Professionals preparing for technical interviews

---

# Tech Stack

## Frontend

- **React (Vite)** – Fast SPA development
- **React Router v7** – Client-side routing
- **SCSS (Sass)** – Maintainable styling
- **Axios** – API communication
- **Context API** – Global state management

## Backend

- **Node.js + Express.js** – REST API server
- **JWT Authentication** – Secure stateless authentication
- **bcryptjs** – Password hashing
- **Multer** – Resume file upload handling

## Database

- **MongoDB**
- **Mongoose ODM**

MongoDB was chosen because AI responses contain **nested structured data** such as:

- Technical Questions
- Behavioral Questions
- Skill Gaps
- Preparation Plans

These structures fit naturally into **NoSQL documents**.

---

# AI Layer

The AI engine is powered by **Google Gemini (via @google/genai)**.

## AI Responsibilities

- Resume & Job Description Analysis
- Skill Gap Identification
- Interview Question Generation
- Preparation Roadmap Creation
- Resume Improvement Suggestions

## Structured AI Output

To ensure reliable responses:

- **Zod Schema** defines the expected structure
- **zod-to-json-schema** converts it for Gemini
- Gemini returns **structured JSON output**

This prevents unpredictable AI responses and ensures the frontend receives **consistent data formats**.

---

# Project Architecture

The application follows a **Client–Server Architecture** with modular services.

```
React Client
      ↓
Express API Server
      ↓
AI Service (Gemini API)
      ↓
MongoDB Database
```

## Flow

1. Client uploads resume + job description
2. Backend extracts resume text
3. AI analyzes both inputs
4. Structured interview report is generated
5. Report is stored in MongoDB
6. Frontend displays the results

---

# Folder Structure

## Frontend

```
Frontend/src

features/
  auth/
    hooks/useAuth.js

  interview/
    pages/

services/

app.routes.jsx
App.jsx
```

Feature-based architecture groups related files together for **better scalability**.

---

## Backend

```
Backend/src

routes/
controllers/
models/
services/
middlewares/
utils/
```

Uses a **layered MVC architecture**:

- **Routes** → API endpoints  
- **Controllers** → Request logic  
- **Services** → AI integrations  
- **Models** → Database schema  
- **Middlewares** → Authentication & file handling  

---

# Authentication (JWT)

Authentication uses **JSON Web Tokens stored in HTTP-only cookies**.

## Security Benefits

- Prevents **XSS attacks**
- Stateless authentication
- Secure login sessions

## Login Flow

1. User logs in
2. Password verified using **bcrypt**
3. Server generates **JWT token**
4. Token stored in **HTTP-only cookie**
5. Middleware verifies token for protected routes

---

# Backend Request Flow

Example: **Generating an Interview Report**

1. **POST /api/interview**
2. Auth middleware verifies JWT
3. Multer processes uploaded resume
4. `pdf-parse` extracts resume text
5. AI Service calls Gemini API
6. Structured report generated
7. Report saved in MongoDB
8. Document ID returned to client

---

# Database Design

## Collections

### Users

```
username
email
password (hashed)
```

### InterviewReports

```
jobDescription
resumeText
matchScore
technicalQuestions[]
behavioralQuestions[]
skillGaps[]
preparationPlan[]
user (reference)
```

Each report is linked to a **specific user**.

---

# AI Resume Generator

A secondary AI feature generates **optimized resumes**.

## Process

1. AI generates **structured HTML resume**
2. Backend uses **Puppeteer**
3. Headless Chrome converts **HTML → PDF**

Users can download a **professional resume aligned with the job description**.

---

# Complete User Flow

1. User logs in
2. Uploads resume
3. Pastes job description
4. Clicks **Generate Report**
5. Backend processes resume
6. AI analyzes the data
7. Report saved to database
8. User redirected to report dashboard

---

# Key Features

- AI-powered interview preparation
- Resume vs Job Description analysis
- Skill gap detection
- Technical & behavioral question generation
- Personalized preparation roadmap
- Secure JWT authentication
- Resume PDF generation
- Modular scalable architecture

---

# Future Improvements

- Vector database for semantic resume matching
- AI mock interview system
- Company-specific interview datasets
- Skill learning resource recommendations
- Voice-based interview practice

---

# Author

**Amaan Ahmed**

Full Stack Developer | AI Enthusiast
