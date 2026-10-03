# Zoom Clone

A full-stack Video Conferencing Platform built using React, Node.js, Express.js, MongoDB, Socket.IO, and WebRTC, featuring real-time video calling, audio controls, live chat, meeting history, and secure user authentication.

A video conferencing application developed to replicate the core functionality and user experience of modern meeting platforms like Zoom and Google Meet.

---

# Features

* User Authentication (Login/Signup)
* Real-time Video Conferencing
* Real-time Audio Communication
* Live Chat Messaging
* Meeting Room Creation & Joining
* Unique Meeting Code System
* Meeting History Tracking
* Guest User Access
* Screen Sharing Support
* Protected Routes with Authentication Guard
* Responsive User Interface
* WebRTC Peer-to-Peer Communication
* Socket.IO Real-time Signaling

---

# Tech Stack

## Frontend

* React.js
* Material UI
* React Router DOM
* Axios
* Socket.IO Client
* WebRTC APIs

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Socket.IO
* JWT Authentication
* CORS

---

# Project Structure

```text
zoom-clone/
├── backend/
├── frontend/
└── README.md
```

---

# Core Functionalities

## Backend Configuration

Set `MONGO_URL` in the backend environment (for example, Render's Environment settings) to a valid MongoDB Atlas connection string. The backend does not start until it can connect to this database, which is required for registration, login, and meeting history.

### Authentication System

* User Registration
* User Login
* JWT-based Authentication
* Protected Routes

### Video Conferencing

* Create Meeting Rooms
* Join Existing Meetings
* Real-time Video Streaming
* Real-time Audio Streaming
* Camera Controls
* Microphone Controls

### Real-Time Communication

* Socket.IO Signaling Server
* WebRTC Peer Connections
* Live Chat Between Participants

### User Features

* Meeting History
* Guest Join Option
* Responsive Dashboard
* Secure Session Management

---

# Technologies Used

| Category                | Technology            |
| ----------------------- | --------------------- |
| Frontend                | React.js, Material UI |
| Backend                 | Node.js, Express.js   |
| Database                | MongoDB               |
| Authentication          | JWT                   |
| Real-Time Communication | Socket.IO             |
| Video Streaming         | WebRTC                |
| Deployment              | Render, Vercel        |

---

# Future Enhancements

* Multiple Participants Support
* Screen Recording
* Meeting Scheduling
* Virtual Backgrounds
* File Sharing
* Meeting Invitations via Email
* End-to-End Encryption
* Waiting Room Feature

---

# Author

**TechieSuhani (Suhani Maurya)**

Full Stack Developer passionate about building scalable web applications and real-time communication platforms.

---

