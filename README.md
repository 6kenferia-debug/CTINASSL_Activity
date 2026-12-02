# CTINASSL_Activity

## User management

The React user-management page is in `Dashboard_test/DashboardPage/UserManagement.jsx`.
Start MongoDB locally, then run the backend and client in separate terminals:

1. In `Server`, run `npm.cmd run dev` (the API listens on port 8000).
2. In `Client`, run `npm.cmd run dev` and open the Vite URL shown in the terminal.

The server uses `mongodb://localhost:27017/INF245MWA` by default. Set `MONGODB_URI`
to use another MongoDB connection string.

Authentication is available at `POST /auth/signup` and `POST /auth/login`.
Self-registered accounts receive the Doctor role; User Management is currently
available to all roles.
