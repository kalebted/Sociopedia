# Sociopedia

> A full-stack MERN social media application for sharing posts, adding friends, liking content, and managing user profiles.

Sociopedia provides a responsive social feed, JWT authentication, image uploads, persistent client-side sessions, and light/dark themes.

## Features

- Register and log in securely
- Upload profile pictures and post images
- Create and browse posts
- Like and unlike posts
- View feed and profile-specific posts
- Search for users through profile routes
- Add or remove friends
- View friend lists
- Switch between light and dark themes
- Persist authentication and application state with Redux Persist

## Tech Stack

### Frontend

- React 18
- Create React App
- Redux Toolkit
- Redux Persist
- React Router
- Material UI
- Emotion
- Formik
- Yup
- React Dropzone

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- Multer
- CORS
- Helmet
- Morgan
- dotenv

## Project Structure

```text
Sociopedia/
├── client/
│   ├── public/
│   └── src/
│       ├── components/       # Reusable UI components
│       ├── scenes/
│       │   ├── homePage/     # Main social feed
│       │   ├── loginPage/    # Authentication form
│       │   ├── navbar/       # Application navigation
│       │   ├── profilePage/  # User profiles
│       │   └── widgets/      # Posts, users, friends, and ads
│       ├── state/            # Redux store and reducers
│       ├── App.js
│       ├── index.js
│       └── theme.js
├── server/
│   ├── controllers/          # Authentication, post, and user logic
│   ├── middleware/           # JWT verification
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express route definitions
│   ├── public/assets/        # Uploaded images
│   └── index.js
└── package-lock.json
```

## How It Works

The React client sends requests to an Express API running on port `3001`. Authentication data is stored in Redux and persisted in browser storage, allowing users to remain logged in across page reloads.

Protected API routes require a bearer JWT:

```text
Authorization: Bearer <token>
```

MongoDB stores users and posts through Mongoose. Multer receives uploaded files and saves them in `server/public/assets`. Files are served by Express at the `/assets` route.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB, either locally or through MongoDB Atlas

## Installation

Clone the repository:

```bash
git clone https://github.com/kalebted/Sociopedia.git
cd Sociopedia
```

Install the server dependencies:

```bash
cd server
npm install
```

Install the client dependencies:

```bash
cd ../client
npm install
```

## Environment Configuration

Create `server/.env`:

```env
MONGO_URL=mongodb://127.0.0.1:27017/sociopedia
JWT_SECRET=replace_this_with_a_long_random_secret
PORT=3001
```

For MongoDB Atlas, set `MONGO_URL` to the connection string supplied by your cluster.

> Keep `JWT_SECRET` private and never commit real credentials to the repository.

## Running the Application

Start the backend from the `server` directory:

```bash
node index.js
```

The API starts on `http://localhost:3001` by default.

In another terminal, start the frontend from the `client` directory:

```bash
npm start
```

The React application is available at `http://localhost:3000`.

## API Routes

### Authentication

| Method | Route | Authentication | Description |
|---|---|---|---|
| `POST` | `/auth/register` | No | Register a user with an optional profile image |
| `POST` | `/auth/login` | No | Log in and receive a JWT |

### Users

| Method | Route | Authentication | Description |
|---|---|---|---|
| `GET` | `/users/:id` | Bearer token | Retrieve a user |
| `GET` | `/users/:id/friends` | Bearer token | Retrieve a user's friends |
| `PATCH` | `/users/:id/:friendId` | Bearer token | Add or remove a friend |

### Posts

| Method | Route | Authentication | Description |
|---|---|---|---|
| `POST` | `/posts` | Bearer token | Create a post |
| `GET` | `/posts` | Bearer token | Retrieve feed posts |
| `GET` | `/posts/:userId` | Bearer token | Retrieve posts from a user |
| `PATCH` | `/posts/:id/like` | Bearer token | Like or unlike a post |

## Available Client Scripts

Run these commands inside `client/`:

```bash
npm start
npm test
npm run build
npm run eject
```

- `npm start` launches the development server
- `npm test` starts the interactive test runner
- `npm run build` creates an optimized production build
- `npm run eject` ejects Create React App configuration; this operation is not reversible

The server package does not currently define a start script, so it is run with:

```bash
node index.js
```

## Development Notes

- The frontend currently uses hardcoded API URLs such as `http://localhost:3001`.
- Uploaded profile and post images are stored locally in `server/public/assets`.
- Seed data can be inserted from `server/data/index.js` by uncommenting the `User.insertMany` and `Post.insertMany` calls in `server/index.js`.
- A registration test, lint configuration, Docker setup, and automated CI workflow are not included.
- Production deployment requires configuring MongoDB, JWT settings, CORS, and environment-specific API URLs.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/my-feature
   ```
3. Commit your changes.
4. Push the branch.
5. Open a pull request.
