Task Manager

This project contains a Django REST Framework backend and a React frontend.

Backend (Django DRF)
- API endpoint: `/api/tasks/`
- GET returns all tasks
- POST creates a new task

Quick start (backend)

1. Create a virtualenv and install requirements:

```bash
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
```

2. Run migrations and start server:

```bash
cd backend
python manage.py migrate
python manage.py runserver
```

Frontend (React)

1. Install dependencies and start:

```bash
cd frontend
npm install
npm start
```

2. Frontend expects the API base URL in `REACT_APP_API_URL`. Default is `http://localhost:8000/api/tasks/`.

Deployment

- PythonAnywhere (backend):
  - Create a new web app using a Python 3.x virtualenv.
  - Upload the `backend/` folder and set your WSGI to point to `taskproject.wsgi`.
  - Install requirements in the virtualenv and run `python manage.py migrate`.
  - Make sure `ALLOWED_HOSTS` includes your PythonAnywhere domain.

- Vercel (frontend):
  - Push the `frontend/` folder to a GitHub repo.
  - In Vercel, create a new project from that repo.
  - Set environment variable `REACT_APP_API_URL` to your PythonAnywhere API URL (e.g. `https://yourusername.pythonanywhere.com/api/tasks/`).
  - Deploy.

Notes

- For production, set `DEBUG = False` and provide a secure `SECRET_KEY`.
- Configure CORS and ALLOWED_HOSTS appropriately for your deployment.
