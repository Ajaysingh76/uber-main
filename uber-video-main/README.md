# Ride Booking App

A beginner-friendly full-stack ride-booking project inspired by Uber. A rider can create an account, search for Indian locations, compare vehicle fares, request a ride, and follow its status. A captain (driver) can register, receive the request in real time, accept it, start it with an OTP, and complete it.

> This is an educational college project. It is not affiliated with Uber and should not be used as a production transport or payment system.

## What the project includes

- Rider and captain registration/login
- JWT-based authentication
- Protected rider and captain pages
- Indian address suggestions using OpenStreetMap Nominatim
- Pickup and destination markers on a Leaflet map
- Road routes and distance/time estimates using OSRM
- Fare calculation for several vehicle categories
- Real-time ride requests and status updates using Socket.IO
- Six-digit OTP verification before a ride starts
- Cash, UPI, and card-style demo payment screens
- Responsive bottom-sheet user interface
- An in-memory MongoDB database for easy local demonstrations

## Technology used

| Part | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 18 + Vite | Pages and interface |
| Styling | Tailwind CSS | Layout and visual styling |
| Animation | GSAP | Bottom-sheet transitions |
| Map | Leaflet + React Leaflet | Interactive map |
| Address search | Nominatim | Converts addresses to coordinates and returns suggestions |
| Routing | OSRM | Draws road routes and calculates travel distance/time |
| Backend | Node.js + Express | REST API and business logic |
| Real-time communication | Socket.IO | Connects riders and captains instantly |
| Database | MongoDB + Mongoose | Stores users, captains, rides, and blacklisted tokens |
| Authentication | JWT + bcrypt | Login tokens and password hashing |

## Project structure

```text
uber-video-main/
├── Backend/
│   ├── controllers/       # Handles HTTP requests and responses
│   ├── db/                # Database connection
│   ├── middlewares/       # Rider/captain authentication
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoint definitions
│   ├── services/          # Maps, fares, users, captains, and rides
│   ├── app.js             # Express application setup
│   ├── server.js          # HTTP and Socket.IO server entry point
│   └── socket.js          # Real-time events
├── frontend/
│   ├── public/            # Static files
│   └── src/
│       ├── components/    # Reusable ride and map components
│       ├── context/       # User, captain, and socket state
│       ├── pages/         # Rider and captain screens
│       ├── App.jsx        # Frontend routes
│       └── main.jsx       # React entry point
└── README.md
```

## Before you start

Install the following:

1. [Node.js](https://nodejs.org/) 20 LTS or newer
2. npm (included with Node.js)
3. A modern browser such as Chrome, Safari, Edge, or Firefox
4. An internet connection for map tiles, address search, routing, fonts, and remote images

MongoDB does **not** need to be installed for the default college demo. The backend starts a temporary in-memory MongoDB server automatically.

Check your installation:

```bash
node --version
npm --version
```

## Installation

Open a terminal in the project root, then install both projects.

### 1. Install the backend

```bash
cd Backend
npm install
```

### 2. Install the frontend

Open another terminal or return to the project root:

```bash
cd frontend
npm install
```

## Environment variables

Environment variables are settings kept outside the source code. Create the following files if they do not already exist.

### `Backend/.env`

```env
PORT=3000
JWT_SECRET=replace_this_with_a_long_random_secret
DB_CONNECT=mongodb://127.0.0.1:27017/ride-booking
```

What each value means:

- `PORT`: port used by the Express and Socket.IO server.
- `JWT_SECRET`: secret used to sign login tokens. Use a long random value.
- `DB_CONNECT`: fallback MongoDB address. It is only used if the in-memory database cannot start.

The project may already contain `GOOGLE_MAPS_API`. It is not required by the current map implementation because the app now uses OpenStreetMap and OSRM.

### `frontend/.env`

```env
VITE_BASE_URL=http://localhost:3000
VITE_API_URL=http://localhost:3000
```

Both values should point to the backend. `VITE_API_URL` is retained for the logout routes. A `VITE_GOOGLE_MAPS_API_KEY` value is not required by the current Leaflet map.

> Never commit real secrets. The root `.gitignore` excludes `.env` files.

After changing an `.env` file, stop and restart the related development server.

## Running the project

The backend and frontend must run at the same time in two terminal windows.

### Terminal 1: start the backend

```bash
cd Backend
npm run dev
```

Expected messages include:

```text
Server is running on port 3000
Connected to In-Memory DB
```

You can check the backend by opening [http://localhost:3000](http://localhost:3000). It should display `Hello World`.

### Terminal 2: start the frontend

```bash
cd frontend
npm run dev
```

Vite normally prints a URL such as [http://localhost:5173](http://localhost:5173). Open the exact URL shown in your terminal.

If port `5173` is busy, Vite automatically selects another port. That is normal.

## How to demonstrate the complete ride flow

Use two separate browser windows. A normal window plus an incognito/private window works well because rider and captain login tokens otherwise share the same browser storage.

### Window 1: captain

1. Open the frontend.
2. Choose captain registration.
3. Enter a first name of at least 3 characters.
4. Enter a valid email and a password of at least 6 characters.
5. Enter vehicle color, plate, capacity, and select `Car`, `Auto`, or `Moto`.
6. Allow location access when the browser asks.
7. Keep the captain home page open and connected.

### Window 2: rider

1. Open the frontend in a private/incognito window.
2. Register or log in as a rider.
3. Enter at least 3 characters in the pickup field and select a suggestion.
4. Enter the destination and select a suggestion.
5. Press **Find Trip**.
6. Select a vehicle category.
7. Confirm the ride and choose the demo payment method.

### Finish the ride

1. The captain receives a **new ride** popup in real time.
2. The captain accepts the request.
3. The rider screen changes from **Looking for a Driver** to the confirmed-driver state.
4. The rider shares the six-digit OTP displayed for the ride.
5. The captain enters the OTP and starts the ride.
6. Both screens move to their riding pages.
7. The captain presses **Finish Ride**.
8. The ride becomes `completed`, and the rider receives the update.

### How long does “Looking for a Driver” last?

There is no fixed timer. The screen waits until a logged-in captain accepts the request. For the college demo, make sure the captain window is already open before the rider confirms the ride. If no captain is connected, it will continue waiting.

The backend first looks for a connected captain within 2 km of the pickup. If none is found, it sends the request to any connected captain so the local demonstration can still continue.

## Rider vehicle categories

These values must match between the frontend and backend:

| Display name | API value |
| --- | --- |
| Car AC | `car_ac` |
| Car Non-AC | `car_nonac` |
| Bike Lite | `moto_lite` |
| Bike Heavy | `moto_heavy` |
| E-Rickshaw | `erickshaw` |
| Auto | `auto` |
| Parcel | `parcel` |

Captain registration uses the broader vehicle types `car`, `auto`, or `moto`. This is separate from the rider's fare category.

## How fares are calculated

The backend gets driving distance and duration from OSRM, then calculates:

```text
fare = base fare + (distance in km × per-km rate) + (duration in minutes × per-minute rate)
```

Each vehicle category has its own rates. The final result is rounded to the nearest rupee. The values are demonstration estimates, not real commercial fares.

## Frontend pages

| Route | Purpose |
| --- | --- |
| `/` | Welcome screen |
| `/login` | Rider login |
| `/signup` | Rider registration |
| `/home` | Protected rider booking page |
| `/riding` | Rider's active ride page |
| `/captain-login` | Captain login |
| `/captain-signup` | Captain registration |
| `/captain-home` | Protected captain dashboard |
| `/captain-riding` | Captain's active ride page |

## Backend API summary

The base URL is `http://localhost:3000` unless `PORT` is changed.

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| `POST` | `/users/register` | No | Register a rider |
| `POST` | `/users/login` | No | Log in a rider |
| `GET` | `/users/profile` | Rider token | Get rider profile |
| `GET` | `/users/logout` | Rider token | Log out rider |
| `POST` | `/captains/register` | No | Register a captain |
| `POST` | `/captains/login` | No | Log in a captain |
| `GET` | `/captains/profile` | Captain token | Get captain profile |
| `GET` | `/captains/logout` | Captain token | Log out captain |
| `GET` | `/maps/get-coordinates?address=...` | Rider token | Geocode an address |
| `GET` | `/maps/get-distance-time?origin=...&destination=...` | Rider token | Get route distance/time |
| `GET` | `/maps/get-suggestions?input=...` | Rider token | Search Indian addresses |
| `GET` | `/rides/get-fare?pickup=...&destination=...` | Rider token | Calculate fares |
| `POST` | `/rides/create` | Rider token | Create a ride request |
| `POST` | `/rides/confirm` | Captain token | Accept a ride |
| `GET` | `/rides/start-ride?rideId=...&otp=...` | Captain token | Start with OTP |
| `POST` | `/rides/end-ride` | Captain token | Complete a ride |

Authenticated requests use this header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Example ride creation body:

```json
{
  "pickup": "Pilani, Rajasthan, India",
  "destination": "Loharu, Haryana, India",
  "vehicleType": "car_ac"
}
```

## Real-time Socket.IO events

| Event | Direction | Meaning |
| --- | --- | --- |
| `join` | Browser → server | Associates a socket with a rider or captain |
| `update-location-captain` | Captain → server | Updates the captain's latitude/longitude |
| `new-ride` | Server → captain | A rider requested a ride |
| `ride-confirmed` | Server → rider | A captain accepted the ride |
| `ride-started` | Server → rider | Captain verified OTP and started |
| `ride-ended` | Server → rider | Captain completed the ride |

## Useful commands

### Frontend

```bash
cd frontend
npm run dev       # Start development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint checks
```

### Backend

```bash
cd Backend
npm run dev       # Start the API server
npm start         # Same server in the current setup
```

There is currently no automated backend test suite.

## Troubleshooting

### `Request failed with status code 400`

The request reached the backend, but one or more values failed validation.

- Pickup and destination must each contain at least 3 characters.
- Rider vehicle type must be one of the exact API values in the vehicle table.
- Captain registration type must be `car`, `auto`, or `moto`.
- Email must be valid, password must contain at least 6 characters, and first name must contain at least 3 characters.
- Open browser developer tools → **Network** → failed request → **Response** to see the exact validation message.

### `Invalid vehicle type`

Do not send the display label such as `Car AC`. Send its API value, such as `car_ac`. The current frontend already uses the values listed above. If you add a vehicle, update all of these places:

- `frontend/src/components/VehiclePanel.jsx`
- `Backend/routes/ride.routes.js`
- `Backend/models/ride.model.js`
- `Backend/services/ride.service.js`

### Location suggestions do not appear

- Type at least 3 characters.
- Confirm the backend is running on port `3000`.
- Confirm `VITE_BASE_URL=http://localhost:3000`.
- Check the internet connection; Nominatim is an external service.
- Wait briefly between searches because public geocoding services may rate-limit frequent requests.

### Map or route is wrong/stale

- Select a full suggestion instead of leaving a partial place name.
- Clear both fields and choose the locations again.
- Refresh the page if an old development build is cached.
- Check the browser console for Nominatim or OSRM network errors.

### The app stays on “Looking for a Driver”

- Open and log in to the captain app in another browser/private window.
- Keep the captain dashboard open so its Socket.IO connection remains active.
- Allow captain location permission when prompted.
- Confirm both browsers point to the same backend URL.
- Restart both servers if Socket.IO was disconnected during a backend restart.

### `401 Unauthorized`

The login token is missing, expired, invalid, or belongs to the wrong account type. Log out, clear the site's local storage, and log in again. Rider and captain endpoints require their respective tokens.

### Port already in use

Stop the old backend process or change `PORT` in `Backend/.env`. If the backend port changes, update both frontend URLs to the same port and restart Vite.

### Changes are not visible

1. Save the source file.
2. Hard-refresh the browser.
3. Restart Vite if an environment variable changed.
4. Make sure you opened Vite's current URL, not an old preview tab.

### Data disappeared after restart

This is expected with the default in-memory database. Users, captains, rides, and tokens are temporary. To keep data, replace the in-memory-first connection in `Backend/db/db.js` with a normal MongoDB connection using `DB_CONNECT`.

## Current limitations

- Payments are simulated; no real money is transferred.
- The project relies on public map/geocoding/routing services and their availability.
- In-memory data is erased whenever the backend stops.
- There is no production-grade captain matching, cancellation, pricing, monitoring, or automated testing.
- Socket.IO permits all origins for convenient local development.
- Some images and fonts are loaded from external URLs.
- The project is designed for learning and demonstration, not production deployment.

## Beginner development guide

When changing the project, follow this order:

1. Start both servers and reproduce the existing behavior.
2. Change one small feature at a time.
3. Watch the browser console and backend terminal for errors.
4. Run `npm run build` inside `frontend` before considering frontend work complete.
5. Test the full flow with separate rider and captain windows.
6. Check registration, fare loading, ride creation, captain acceptance, OTP start, and ride completion.

The request path is generally:

```text
React page
  → Axios REST request
  → Express route
  → authentication/validation middleware
  → controller
  → service
  → Mongoose model or external map service
  → JSON response
```

Real-time updates follow this path:

```text
Rider creates ride
  → backend saves ride
  → Socket.IO sends new-ride to captain
  → captain accepts
  → Socket.IO sends ride-confirmed to rider
  → captain verifies OTP
  → Socket.IO sends ride-started
  → captain finishes
  → Socket.IO sends ride-ended
```

## Suggested college presentation flow

1. Explain the problem: connecting riders and drivers in real time.
2. Show the React frontend and Express backend architecture.
3. Register one rider and one captain.
4. Search two locations and explain geocoding.
5. Show the route and fare calculation.
6. Confirm the request and show the Socket.IO popup on the captain screen.
7. Accept, verify OTP, start, and finish the ride.
8. Explain that payment and dispatch are demonstrations and identify the production improvements listed above.

## License and attribution

The project package currently uses the ISC license. Map data is provided by OpenStreetMap contributors, geocoding by Nominatim, and routing by the public OSRM service. Third-party logos and images belong to their respective owners and are used here only for educational demonstration.
