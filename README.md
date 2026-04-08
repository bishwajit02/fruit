# 🔍 Live Search App (Full-Stack Assessment)

## 📌 Overview
This project implements a real-time search feature with a Flask backend and React frontend. It simulates real-world latency and handles common frontend challenges such as request flooding and race conditions.

---

## ⚙️ Tech Stack

### Frontend
- React (Vite)
- Native Fetch API

### Backend
- Flask (Python)

---

## 🚀 Features

- 🔎 Live search with real-time results
- ⏳ Artificial backend delay (0.1 – 2.5 seconds)
- ⚡ Debounced input (300ms)
- 🛑 Request cancellation using AbortController
- 🧠 Race condition handling
- ❌ Error handling
- 📭 No results feedback

---

## 🧩 Key Challenges & Solutions

### 1. Server Load
**Problem:** Too many requests on every keystroke  
**Solution:** Implemented debouncing (300ms delay)

---

### 2. Race Conditions
**Problem:** Out-of-order responses overwrite correct results  
**Solution:** Used AbortController to cancel previous requests

---

### 3. Unpredictable Latency
**Problem:** Backend responses are delayed randomly  
**Solution:** Added loading states and ensured UI consistency

---

### 4. Dependency Security
**Decision:** Used native Fetch API instead of Axios  
**Reason:** Avoid unnecessary dependencies and reduce supply chain risk

---

## ▶️ How to Run

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py"# fruit" 
