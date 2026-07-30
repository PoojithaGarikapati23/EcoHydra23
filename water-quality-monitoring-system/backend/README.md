# EcoHydra Flask Backend

This backend provides Flask APIs for authentication, predictions, water records, weather, and admin management for the EcoHydra water quality monitoring project.

## Setup

1. Create and activate a virtual environment.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Copy `.env.example` to `.env` and configure values.
4. Start the server:
   ```bash
   python app.py
   ```

## API Endpoints

- POST /api/register
- POST /api/login
- GET /api/profile
- POST /api/predict
- GET /api/history
- POST /api/water-record
- GET /api/water-records
- PUT /api/water-record/<id>
- DELETE /api/water-record/<id>
- GET /api/weather
- GET /api/users
- PUT /api/users/<id>
- DELETE /api/users/<id>
