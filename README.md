# Skin Cancer Detection is a full-stack application with a React (Vite) frontend and Flask backend.
Users can upload skin lesion images, and the backend (powered by TensorFlow models) predicts whether
the lesion is cancerous, returning probability scores and image data.

## Prereqs
- Node.js (v18+ recommended)
- Python 3.8+
- pip
- (optional) virtualenv or conda
- Follow TensorFlow installation instructions appropriate for your OS

## Backend (Flask)
1. Open a terminal:
   cd project/backend
2. Create virtual env and install:
   python -m venv venv
   source venv/bin/activate    # Windows: venv\Scripts\activate
   pip install -r requirements.txt
3. Put your trained model files (.h5) in backend/saved_models/ matching names in app.py (or update filenames in app.py).
4. Run backend:
   python app.py
   The backend will run at http://127.0.0.1:5000

## Frontend (React / Vite)
1. Open another terminal:
   cd project/frontend
2. Install:
   npm install
3. Run dev server:
   npm run dev
   Vite dev site will open at e.g. http://localhost:5173
   The dev server is configured to proxy `/api` requests to http://127.0.0.1:5000

## Notes
- Put sample images used in the UI into `frontend/public/images/` (e.g. ISIC_0000004.jpg).
- The upload form sends the image to `/api/predict`. Backend responds with JSON: `{ pred, prob, img_data }`.
- The app stores the last response in `localStorage` so the Result page persists on refresh.

"# Skin-Cancer-Detection-Using-Deep-Learning-Ensembles-Website-React-" 
"# Skin-Cancer-Detection-Using-Deep-Learning-Ensembles-Website-React-" 
