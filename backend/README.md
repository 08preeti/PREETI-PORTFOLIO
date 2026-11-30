# PANELVERSE Backend API

RESTful API backend for **PANELVERSE** — the creative developer portfolio of Preeti Chikkali.

## Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB Atlas via Mongoose
- **Email Service**: Resend
- **Authentication**: JWT & Bcrypt (Single administrator security)
- **Security & Utilities**: Helmet, CORS, Morgan, Dotenv

## Architecture & Directory Structure
```
backend/
├── src/
│   ├── config/              # Database connection & third-party configs
│   │   └── db.ts
│   ├── controllers/         # Business logic for requests
│   │   ├── auth.controller.ts
│   │   ├── health.controller.ts
│   │   ├── message.controller.ts
│   │   └── project.controller.ts
│   ├── middleware/          # Express middlewares (auth, error handlers)
│   │   ├── auth.middleware.ts
│   │   └── errorHandler.ts
│   ├── models/              # Mongoose data schemas & TypeScript interfaces
│   │   ├── Admin.ts
│   │   ├── Message.ts
│   │   └── Project.ts
│   ├── routes/              # Express route declarations
│   │   ├── auth.routes.ts
│   │   ├── health.routes.ts
│   │   ├── index.ts
│   │   ├── message.routes.ts
│   │   └── project.routes.ts
│   ├── services/            # External integrations (Resend email delivery)
│   │   └── email.service.ts
│   ├── app.ts               # Express application initialization & middleware
│   └── server.ts            # Server entry point & database connection
├── .env.example             # Template for required environment variables
├── package.json
└── tsconfig.json
```

## Available Scripts

- `npm run dev`: Runs the backend with live hot-reloading using `tsx watch`.
- `npm run build`: Compiles TypeScript to JavaScript in the `dist` folder.
- `npm start`: Starts the compiled production server.

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/` | API Root / Status | No |
| `GET` | `/api/health` | Health Check & Database Status | No |
| `GET` | `/api/projects` | List all projects | No |
| `GET` | `/api/projects/:slug` | Get specific project by slug | No |
| `POST` | `/api/projects` | Create a new project | Yes (Admin) |
| `POST` | `/api/messages` | Submit a message from the contact form | No |
| `GET` | `/api/messages` | Retrieve submitted messages | Yes (Admin) |
| `POST` | `/api/auth/login` | Administrator login | No |
| `GET` | `/api/auth/me` | Current authenticated admin profile | Yes (Admin) |

## Environment Variables (.env)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Key variables:
- `PORT`: Port number (default `5000`)
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: Secret key for admin authentication
- `ADMIN_EMAIL`: Admin email for authentication
- `ADMIN_PASSWORD`: Admin password
- `RESEND_API_KEY`: API key from [Resend](https://resend.com)
