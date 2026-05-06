# Test Upload Project

**Frontend**: Qwik + Tailwind CSS (cPanel Node.js App)  
**Backend**: Django + Django REST Framework (cPanel Python App)

---

## Project Structure

```
├── frontend/          # Qwik + Tailwind CSS
│   ├── src/
│   │   ├── routes/
│   │   │   └── index.tsx      # Upload page
│   │   ├── root.tsx
│   │   └── global.css
│   ├── adapters/
│   │   └── node-server/       # cPanel Node.js adapter
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── backend/           # Django + DRF
│   ├── config/                # Django project settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── uploads/               # Upload app (model, views, serializers)
│   ├── passenger_wsgi.py      # cPanel Passenger entry point
│   ├── manage.py
│   └── requirements.txt
│
└── README.md
```

---

## Local Development

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser  # optional
python manage.py runserver 8000
```

API endpoints:
- `GET  /api/health/`           – Health check
- `GET  /api/files/`            – List uploaded files
- `POST /api/files/upload/`     – Upload a file (multipart form)
- `DELETE /api/files/<id>/delete/` – Delete a file

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Opens at `http://localhost:5173`. The frontend calls `http://localhost:8000/api` by default.

To change the API URL, create a `.env` file:
```
PUBLIC_API_URL=http://localhost:8000/api
```

---

## cPanel Deployment

### Backend → cPanel Python App

1. In cPanel, go to **Setup Python App**.
2. Create a new app:
   - **Python version**: 3.10+
   - **Application root**: path to the `backend/` folder
   - **Application startup file**: `passenger_wsgi.py`
3. Upload the `backend/` folder to the app root.
4. In the app's virtual environment terminal, run:
   ```bash
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py collectstatic --noinput
   ```
5. Create a `.env` file in the backend root (copy from `.env.example`):
   ```
   DJANGO_SECRET_KEY=your-random-secret-key
   DJANGO_DEBUG=False
   DJANGO_ALLOWED_HOSTS=api.yourdomain.com
   CORS_ALLOWED_ORIGINS=https://yourdomain.com
   ```
6. Restart the Python app in cPanel.

### Frontend → cPanel Node.js App

1. In cPanel, go to **Setup Node.js App**.
2. Create a new app:
   - **Node.js version**: 18+ or 20+
   - **Application root**: path to the `frontend/` folder
   - **Application startup file**: `server/entry.node-server.js`
3. Upload the `frontend/` folder to the app root.
4. In the app terminal, run:
   ```bash
   npm install
   npm run build.node
   ```
5. Create a `.env` file:
   ```
   PUBLIC_API_URL=https://api.yourdomain.com/api
   ```
6. Restart the Node.js app in cPanel.

> **Note**: cPanel Node.js apps use Phusion Passenger. The `build.node` script
> produces a `server/entry.node-server.js` which Passenger will use as the
> startup file.

---

## API Endpoints Summary

| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | `/api/health/`            | Health check         |
| GET    | `/api/files/`             | List all files       |
| POST   | `/api/files/upload/`      | Upload a file        |
| DELETE | `/api/files/<id>/delete/` | Delete a file        |
