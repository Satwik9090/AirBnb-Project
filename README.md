# Airbnb Project

A full-stack vacation rental app where guests can browse stays, request bookings, and leave reviews. Hosts can publish and manage property listings and respond to booking requests.

## Features

- Sign up and log in with JWT authentication stored in an HTTP-only cookie
- Browse and search listings by title, location, or country
- View listing details and guest reviews
- Become a host and create, edit, or delete listings
- Upload listing photos to Cloudinary
- Submit booking requests and let hosts confirm or decline them
- Review confirmed stays after checkout

## Tech stack

- **Frontend:** React, React Router, Vite, styled-components, Axios
- **Backend:** Node.js, Express
- **Database:** MySQL
- **Image storage:** Cloudinary

## Requirements

- Node.js and npm
- A MySQL server and a database configured with the tables used by the application (`users`, `hosts`, `listings`, `bookings`, and `reviews`)
- A Cloudinary account for listing image uploads

The repository does not currently include a database schema or migrations. Create the database tables before running the application.

## Setup

### 1. Install dependencies

From the project root:

```bash
npm install
```

Install the backend dependencies in a second terminal:

```bash
cd Backend
npm install
```

### 2. Configure the backend

Create `Backend/.env` with your local configuration:

```dotenv
PORT=5000
CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name

JWT_SECRET=replace_with_a_long_random_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

`CLIENT_URL` must match the frontend origin. The backend uses it for credentialed CORS requests. Keep `.env` files and credentials out of version control.

### 3. Run the app

Start the backend from the `Backend` directory:

```bash
npm start
```

Start the Vite development server from the project root, in another terminal:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The frontend API client currently targets `http://localhost:5000/api` in `src/utils/api.js`, and some screens call that address directly.

## Available scripts

### Frontend (project root)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Backend (`Backend` directory)

| Command | Description |
| --- | --- |
| `npm start` | Start the Express API |

## Application routes

| Path | Description |
| --- | --- |
| `/login` | Sign in or create an account |
| `/` | Browse and search stays (requires login) |
| `/listing/:id` | View a listing, booking options, and reviews (requires login) |
| `/my-listings` | Manage host listings and booking requests (requires login) |

## API overview

The backend is mounted at `http://localhost:5000/api`:

| Prefix | Purpose |
| --- | --- |
| `/auth` | Sign up, log in, log out, and retrieve the current user |
| `/listings` | Browse listings and manage a host's listings |
| `/hosts` | Become a host and check host status |
| `/bookings` | Request bookings and manage host booking requests |
| `/reviews` | Read listing reviews and submit eligible reviews |

Authentication uses an HTTP-only cookie, so browser requests that require a logged-in user must include credentials. The frontend API utility is configured to do this.
