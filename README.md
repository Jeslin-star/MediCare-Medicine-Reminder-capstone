# MediCare – Medicine Reminder Application

## 1. Project Description

MediCare is a full-stack Medicine Reminder Application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users manage their medicine schedules by allowing them to add medicines with specific dates and times, view their daily medicine schedules, receive in-app reminder labels, and mark medicines as taken.

Each registered user can access only their own medicine records through JWT-based authentication.

**Note:** This application is developed for learning purposes only. It is not a medical product and should not be used for real treatment decisions.

## 2. Features

- User Registration and Login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected application pages
- Add new medicines
- View all personal medicine records
- Edit medicine details
- Delete medicine records
- Mark medicines as Taken
- Dashboard displaying today's medicines in time order
- Medicine reminder labels:
  - Due Now
  - Upcoming
  - Missed
  - Taken
- User-specific medicine data access
- Form validation
- MongoDB Atlas database integration

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- React Router
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Development and Testing Tools
- Visual Studio Code
- MongoDB Atlas
- MongoDB Compass
- Postman
- GitHub
- ChatGPT (AI-assisted development)

## 4. Project Folder Structure

```text
capstone-project/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── loginComponent.jsx
│   │   │   ├── registerComponent.jsx
│   │   │   ├── dashboardComponent.jsx
│   │   │   ├── addMedicine.jsx
│   │   │   ├── editMedicine.jsx
│   │   │   └── MedicineComponent.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── medicine_reminder_Controller.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── user.js
│   │   └── medicine_remain_system.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── medi_remain_Routes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 5. Database Design

The application uses MongoDB with two Mongoose models.

### User Model

| Field | Type |
|---|---|
| name | String |
| email | String |
| password | String |

### Medicine Model

| Field | Type |
|---|---|
| medicineName | String |
| dosage | String |
| date | Date |
| time | String |
| notes | String |
| status | String (Pending / Taken) |
| user | ObjectId (User reference) |

## 6. Medicine Reminder Logic

The dashboard compares the medicine date and time with the current date and time.

| Status | Description |
|---|---|
| Due Now | Scheduled time has arrived or passed today, and the medicine is still pending. |
| Upcoming | Scheduled time is later today or on a future date. |
| Missed | Scheduled date has passed and the medicine is still pending. |
| Taken | Medicine has been marked as taken. |

Today's medicines are displayed in chronological order.

Reminder labels are updated when the dashboard loads and through the application's time-refresh logic.

## 7. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

If your package configuration uses a different development script, use the script defined in `server/package.json`.

### Step 3: Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local frontend URL displayed by Vite in your browser.

## 8. Environment Variables

The backend requires the following environment variables:

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret key used for JWT authentication |

**Security:** Never upload the `.env` file or expose actual secret values on GitHub.

## 9. API Endpoints

Base URL: `http://localhost:5000`

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Medicine APIs

All medicine endpoints require a valid JWT authentication token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/medicines` | Get logged-in user's medicines |
| POST | `/api/medicines` | Add a new medicine |
| GET | `/api/medicines/:id` | Get a medicine by ID |
| PUT | `/api/medicines/:id` | Update a medicine |
| DELETE | `/api/medicines/:id` | Delete a medicine |
| PATCH | `/api/medicines/:id/taken` | Mark a medicine as Taken |

## 10. Testing

Backend API endpoints were tested using Postman.

The following operations were verified:

- User registration and login
- Adding, viewing, updating and deleting medicines
- Marking medicines as Taken
- Accessing protected endpoints
- Rejecting unauthenticated requests
- Verifying that users cannot access another user's medicine records

Frontend functionality was tested through the browser.

## 11. AI-Assisted Development

ChatGPT was used as an AI-assisted development tool during the project.

| No. | Sample Prompt | Verification and Correction |
|---|---|---|
| 1 | Help me create a MERN Stack backend with User and Medicine schemas. | Reviewed the generated schemas and checked the required fields and validations. |
| 2 | Help me implement JWT authentication and protect medicine APIs so users can access only their own records. | Tested authentication and user-specific access using Postman and corrected issues found during testing. |
| 3 | Help me build a React dashboard that displays Due Now, Upcoming, Missed and Taken medicine statuses. | Tested reminder labels, medicine sorting and status updates in the browser and corrected the logic where necessary. |

AI-generated code was reviewed, modified where needed, and tested before being used in the application.

## 12. Test Login

Register a new account through the application to test the login functionality.

No real patient information or medical details should be entered.

## 13. Deployment

The application is designed to use MongoDB Atlas for cloud database storage and free hosting platforms for frontend and backend deployment.

**Live Application:** 

**GitHub Repository:** 

## 14. Responsible Use

- This project is intended only for educational purposes.
- Use sample medicine data for demonstrations.
- Do not enter real personal or health information.
- Do not use the application to make medical or treatment decisions.
- Actual medicine schedules and dosage instructions must come from qualified healthcare professionals.

## 15. Conclusion

MediCare demonstrates the practical implementation of MERN Stack concepts, REST API development, MongoDB database management, JWT authentication, React component development, form validation, and in-app reminder logic.

The project also demonstrates responsible use of AI tools in software development, including code generation, debugging, verification, and documentation.
