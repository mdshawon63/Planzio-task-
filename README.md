Planzio

A simple full stack task planner. Users sign in with JWT authentication and see their own tasks. Tasks are added from the Django admin panel and shown in a React frontend.

Tech Stack
Layer	Technology
Backend	Python, Django, Django REST Framework, SimpleJWT
Frontend	React (Vite), Tailwind CSS, Axios
Database	PostgreSQL
Features
JWT login (access and refresh tokens)
Each user sees only their own tasks
Task model with title, description, done status and created time
Django admin panel to add and manage data
CORS configured for the React dev server
Secrets kept in separate .env files
Project Structure
Planzio/
├── backend/
│   ├── config/          # settings, urls
│   ├── tasks/           # model, serializer, view, admin
│   ├── manage.py
│   └── .env             # not committed
├── frontend/
│   ├── src/
│   │   ├── api.js       # Axios instance with JWT header
│   │   ├── App.jsx      # login + task list
│   │   └── index.css    # Tailwind import
│   └── vite.config.js
└── README.md
Prerequisites
Python 3.10 or newer
Node.js (LTS)
PostgreSQL and pgAdmin
Setup
1. Database

Open pgAdmin and create a database named planzio_db (Databases → Create → Database).

2. Backend
powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers psycopg2-binary python-dotenv

Create backend/.env:

env
SECRET_KEY=your-long-random-secret-key
DB_NAME=planzio_db
DB_USER=postgres
DB_PASSWORD="your_password"
DB_HOST=localhost
DB_PORT=5432

Generate a secret key:

powershell
python -c "import secrets; print(secrets.token_urlsafe(50))"

Run migrations, create an admin user and start the server:

powershell
python manage.py makemigrations tasks
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

Backend runs at http://127.0.0.1:8000.

3. Add data

Open http://127.0.0.1:8000/admin, log in, go to Tasks → Add, choose an owner and save a few tasks.

4. Frontend

In a new terminal:

powershell
cd frontend
npm install
npm run dev

Frontend runs at http://localhost:5173. Log in with the superuser account to see the tasks.

API Endpoints
Method	Endpoint	Description	Auth
POST	/api/login/	Get access and refresh tokens	No
POST	/api/refresh/	Get a new access token	No
GET	/api/tasks/	List the logged-in user's tasks	Yes
POST	/api/tasks/	Create a task	Yes
PUT	/api/tasks/<id>/	Update a task	Yes
DELETE	/api/tasks/<id>/	Delete a task	Yes

Send the token in the header:

Authorization: Bearer <access_token>
Environment and Git

Add this .gitignore in the project root so secrets and large folders are not committed:

.env
venv/
node_modules/
__pycache__/
dist/
Roadmap
Register page
Automatic token refresh
Add, edit and delete tasks from the React UI
Deployment
Author

Mohammad Shaon Shikder



git push -u origin main