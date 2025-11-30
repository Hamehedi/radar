# Wall Street Radar BD - Backend Core

This is the Python backend engine for the platform.

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Initialize Database:
   The `wsrbd.db` SQLite file will be created automatically on first run.

3. Run Server:
   ```bash
   python main.py
   ```

## API Endpoints

- `GET /`: Health check
- `WS /ws/market`: Live DSE data stream
- `WS /ws/replay`: Historical simulation stream
- `POST /api/analyze/sentiment`: Analyze Bangla/English news text
- `POST /api/strategy/backtest`: Run algo strategies

## Deployment

For production (Render/Railway), use the start command:
`uvicorn main:app --host 0.0.0.0 --port $PORT`
