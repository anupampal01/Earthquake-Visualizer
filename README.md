# 🌍 Global Earthquake Visualizer

A full-stack web application that visualizes **real-time earthquake data** from the **U.S. Geological Survey (USGS)** on an interactive world map.  

The app fetches earthquake data from a custom **Node.js + Express backend API** and displays it on a **React + Leaflet** frontend.  

---

## ✨ Features

- **Real-Time Data**  
  Displays the latest earthquake data updated daily from the USGS API.

- **Interactive Map**  
  Explore earthquakes around the globe with zooming and panning.

- **Color-Coded Markers**  
  Earthquakes are represented by markers styled with **size and color based on magnitude**:  
  - Blue: < 2.0  
  - Green: 2.0 – 2.9  
  - Yellow: 3.0 – 3.9  
  - Orange: 4.0 – 4.9  
  - Red: ≥ 5.0  

- **Detailed Popups**  
  Clicking a marker shows:  
  - Magnitude  
  - Location  
  - Date & Time  

- **Legend**  
  A magnitude legend helps users interpret marker colors.


---

## 🛠️ Technologies Used

### Frontend (React)
- **React** – UI library  
- **React-Leaflet** – React wrapper for Leaflet maps  
- **Leaflet** – Mobile-friendly interactive maps  
- **Axios** – Fetch earthquake data from backend  
- **CSS (Responsive)** – Custom styles with mobile-first responsiveness  

### Backend (Node.js)
- **Node.js & Express** – Backend server & API  
- **Axios** – To fetch earthquake data from the USGS API  

---

## ⚡ Live Demo

 

---

## 🚀 Setup & Installation

Follow these steps to set up and run the project locally:

### ✅ Prerequisites
- **Node.js** (LTS version recommended)  
- **npm** or **yarn**  

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/anupampal01/Earthquake-Visualizer.git
cd Earthquake-Visualizer
2️⃣ Backend Setup

cd backend
npm install   
Run the backend server:


node server.js   /   npm start
Backend will run on http://localhost:3001

3️⃣ Frontend Setup

cd ../frontend
npm install   
Run the frontend:


npm start  /  npm run dev
Frontend will run on http://localhost:3000

4️⃣ Data Source
Earthquake data is provided by the U.S. Geological Survey (USGS).

API Endpoint:
https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson