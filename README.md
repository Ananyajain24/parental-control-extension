This project is an AI-based parental control system that monitors browsing activity and blocks unsafe content in real time.

It combines:

Chrome Extension (frontend monitoring)
Backend server (AI processing)
Machine Learning models (text + image classification)

The system automatically detects and blocks:

Adult websites
Toxic or unsafe text content
Explicit images


🛠️ Tech Stack
Frontend (Extension)
JavaScript
Chrome Extension APIs
Vite (build tool)
Backend
Node.js
Express.js
AI Models
Transformers.js (Text classification)
NSFWJS (Image classification)
TensorFlow.js


⚙️ Installation
1️⃣ Clone the repository
git clone https://github.com/your-username/parental-control.git
cd parental-control

2️⃣ Install backend dependencies
cd backend
npm install

3️⃣ Install extension dependencies
cd ../extension
npm install


▶️ Running the Project

🔹 Step 1 — Start backend
cd backend
node server.js

You should see:
Server running on port 3000

🔹 Step 2 — Build extension
cd extension
npm run build
🔹 Step 3 — Load extension in Chrome
Open Chrome

Go to:

chrome://extensions
Enable Developer Mode
Click Load Unpacked

Select:

extension/dist
🧪 Testing

Open any website:

Safe sites → allowed
Unsafe sites → redirected to blocked page

Check backend logs for:

Text received:
Images received:
Porn score:
