# Travelport AI Infrastructure Chatbot

This project is an enterprise-grade AI chatbot designed to manage and search server inventory information across a large-scale infrastructure using natural language queries.

## Technologies Used
- **Backend:** Python FastAPI, SQLAlchemy
- **Frontend:** React, Vite
- **Database:** PostgreSQL
- **AI/Vector DB:** LangChain, Azure OpenAI, ChromaDB
- **Deployment:** Docker, Kubernetes

## Setup Instructions

### Prerequisites
- Docker and Docker Compose
- Node.js (for local frontend development)
- Python 3.11+ (for local backend development)

### Environment Variables
1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```
2. Update `.env` with your Azure OpenAI credentials and other configurations.

### Running the Application (Docker)
The easiest way to run the entire stack locally is using Docker Compose:

```bash
docker-compose up --build
```

This will start:
- PostgreSQL database (`localhost:5432`)
- pgAdmin (`localhost:5050` - admin@travelport.com / admin)
- FastAPI Backend (`localhost:8000`)
- React Frontend (`localhost:5173`)

### Backend Local Development
1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `uvicorn app.main:app --reload`

### Frontend Local Development
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## API Documentation
Once the backend is running, you can access the Swagger UI documentation at:
- `http://localhost:8000/docs`
