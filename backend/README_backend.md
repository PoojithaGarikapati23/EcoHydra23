# Backend README

This folder contains a Flask backend for the EcoHydra frontend. It provides:
- JWT-based authentication (/api/auth)
- Water quality prediction endpoints (/api/predictions)
- OpenWeather proxy (/api/weather)
- Admin endpoints (/api/admin)
- Profile and feedback endpoints

How to run (short):
1. Create a Python venv and install requirements:
   python -m venv venv
   source venv/bin/activate
   pip install -r backend/requirements.txt
2. Copy .env.sample to .env and fill in DATABASE_URL and OPENWEATHER_API_KEY
3. Ensure a MySQL instance is running and the user and database in DATABASE_URL exist.
4. Initialize DB (either run the provided SQL or use flask-migrate):
   export FLASK_APP=backend/run.py
   flask db init
   flask db migrate
   flask db upgrade
5. Run the backend:
   python backend/run.py

If you want, I can create migration files and a small seed script (admin user).