# Event Booking API

Backend for the event booking case study (Express + MongoDB + JWT).

## How to run

1. `npm install`
2. Create `.env` (see `.env.example`):
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/event_booking
   JWT_SECRET_KEY=your-secret
   ```
3. `npm run seed`
4. `npm start` (server runs at http://localhost:3000)

## Sample accounts

| Name | Email | Password | Role |
|---|---|---|---|
| Admin | admin@example.com | admin123 | admin |
| Aisha Rahman | aisha@example.com | password123 | user |
| Ben Tan | ben@example.com | password123 | user |

## Routes

| Method | Route | Who |
|---|---|---|
| POST | /user/register | public |
| POST | /user/login | public |
| GET | /user/me | logged in |
| GET | /venues | public |
| GET | /venues/:id | public |
| POST | /venues | admin |
| PUT | /venues/:id | admin |
| DELETE | /venues/:id | admin |
| GET | /events | public (filters: category, venue, from, to) |
| GET | /events/:id | public |
| POST | /events | admin |
| PUT | /events/:id | admin |
| DELETE | /events/:id | admin |
| GET | /bookings | logged in (own; admin: all) |
| GET | /bookings/:id | owner, admin |
| POST | /bookings | logged in |
| PUT | /bookings/:id | owner |
| DELETE | /bookings/:id | owner, admin |