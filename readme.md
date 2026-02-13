# 🎥 WebRTC Video Calling App

A simple real-time 1:1 video calling application built using **React**, **TailwindCSS**, **Node.js**, **Socket.IO**, and **WebRTC**.

Users can join a room using their email and connect with another user via peer-to-peer video and audio communication.

---

## 🚀 Features

- Real-time Video Calling
- Audio + Video Streaming
- Room-based User Joining
- Peer-to-Peer Communication (WebRTC)
- Low Latency Direct Media Transfer
- Works Across Devices (Laptop / Mobile)

---

## 🛠️ Tech Stack

- React
- Tailwind CSS
- Node.js
- Express.js
- Socket.IO (Signaling)
- WebRTC

---

## ⚙️ Run Locally

### Install Dependencies

**Client:**
```
cd client
npm install
```
**Server:**
```
cd server
npm install
```
**Start Backend**
```
cd server
node index.js
```
**Start Frontend**
```
cd client
npm run dev
```
## 📱 Run on Phone / Other Devices

WebRTC requires HTTPS for camera & mic access on devices other than localhost.

**Use Ngrok:**
```
ngrok http 5000
ngrok http 5173
```
**Update socket URL with the backend Ngrok HTTPS link in:**
```
client/src/socket.js
```
Then open the frontend Ngrok HTTPS link on both devices and join the same Room ID.

👨‍💻 Author

ANIRBAN JANA

