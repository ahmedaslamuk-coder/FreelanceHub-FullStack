# FreelanceHub – Full Stack Web Application

A freelance services marketplace built with HTML/CSS/JS frontend and Node.js/Express.js backend.

## Features

- Browse and search freelance services (gigs)
- Filter by category, price range, and rating
- Sort by price or rating
- View detailed service information in a modal
- Save services to your dashboard
- Hire services with a confirmation flow
- Drag and drop cards into save/hire zones
- User dashboard with live stats
- Fully responsive (mobile-first)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/services | Get all services (supports search, filter, sort query params) |
| GET | /api/services/:id | Get a single service by ID |
| POST | /api/services | Add a new service (bonus) |
| POST | /api/save | Save a service |
| POST | /api/hire | Hire a service |
| GET | /api/saved | Get all saved services |
| GET | /api/hired | Get all hired services |

## Setup Instructions

1. Clone the repository
```
git clone https://github.com/yourusername/FreelanceHub-FullStack.git
cd FreelanceHub-FullStack
```

2. Install dependencies
```
npm install
```

3. Start the server
```
npm start
```

4. Open your browser and go to `http://localhost:3000`

## Project Structure

```
/FreelanceHub
│── /client
│     ├── index.html
│     ├── /css
│     │     └── style.css
│     ├── /js
│           └── app.js
│
│── /server
│     ├── server.js
│     ├── routes/
│     │     └── serviceRoutes.js
│     ├── controllers/
│     │     └── serviceController.js
│     ├── data/
│           └── services.js
│
│── package.json
│── README.md
```

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Fetch API
- **Backend:** Node.js, Express.js
- **Data Storage:** In-memory arrays (no database required)
- **CSS:** Flexbox, Grid, CSS Variables, responsive design
