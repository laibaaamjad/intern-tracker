# Intern Progress Tracker

A full-stack MERN application built during my MERN stack developer internship. It gives admins a way to onboard interns and assign tasks, and gives interns a dashboard to track their tasks, submit work, and receive feedback.

## Features

- **Admin**
  - Log in and onboard new interns (name, email, password, domain)
  - Assign tasks to interns with title, description, and deadline
  - View all tasks and their current status
  - Leave feedback on submitted work

- **Intern**
  - Log in and view assigned tasks
  - Update task status (pending / in-progress / completed)
  - Submit work via a link
  - View feedback left by admin

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Atlas)
- **Auth:** JWT, bcrypt for password hashing

## Project Structure
intern-tracker/
server/       Express API, MongoDB models, routes, auth middleware
client/       React frontend (admin + intern dashboards)

## Running Locally

### Backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000**

Seed an admin account (run once):

```bash
node seed.js
```

Start the server:

```bash
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Default Admin Login

After running the seed script:

- Email: `admin@test.com`
- Password: `admin123`

(Change these in `seed.js` before running if you don't want the default credentials.)

## How It Works

- Admins log in and can add interns directly — interns don't self-register, they're onboarded by the admin.
- Once an intern account exists, the admin can assign tasks to them from a dropdown.
- Interns log in with the credentials the admin set for them, see their tasks, and update status or attach a submission link as they work.
- Admins can review submissions and leave feedback, which shows up on the intern's dashboard.
