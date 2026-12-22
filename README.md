# MediCare – Medicine Reminder Application

## 1. Project Description

MediCare is a full-stack Medicine Reminder Application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users manage their medicine schedules by allowing them to add medicines with specific dates and times, view their daily medicine schedules, receive in-app reminder labels, and mark medicines as taken.

Each registered user can access only their own medicine records through JWT-based authentication.

**Note:** This application is developed for learning purposes only. It is not a medical product and should not be used for real treatment decisions.

## Website Images
### Login
<img width="659" height="913" alt="Screenshot 2026-12-22 204449" src="https://github.com/user-attachments/assets/9e0f1aa1-d96f-4223-85ef-3ecb65fe5f54" />

### Register
<img width="691" height="921" alt="Screenshot 2026-12-22 204536" src="https://github.com/user-attachments/assets/6c07da55-16c6-4bca-a731-93c8f8a7d721" />
<img width="628" height="919" alt="Screenshot 2026-12-22 204621" src="https://github.com/user-attachments/assets/d9134c92-1e2d-4f07-b107-364f09df79a3" />

### STATUS: Upcoming, Missed, Completed, Today Schedule
<img width="1570" height="920" alt="Screenshot 2026-12-22 203054" src="https://github.com/user-attachments/assets/57998bec-fa44-4d26-b2f8-9ac42e5d7a51" />
<img width="1563" height="921" alt="Screenshot 2026-12-22 203144" src="https://github.com/user-attachments/assets/03f8a654-39b7-47d6-aeb0-b22cdc2663f4" />
<img width="1566" height="920" alt="Screenshot 2026-12-22 203449" src="https://github.com/user-attachments/assets/44637af9-6b31-4f57-ade6-e771673e05f7" />

### Medicine Remind Record
<img width="1881" height="922" alt="Screenshot 2026-12-22 203718" src="https://github.com/user-attachments/assets/507fe198-365e-41f3-b73b-5575ca2e2ac8" />

### Add Medicine Remind
<img width="1880" height="913" alt="Screenshot 2026-12-22 204000" src="https://github.com/user-attachments/assets/2c64195c-de1b-4022-909e-659741063000" />
<img width="1886" height="921" alt="Screenshot 2026-12-22 204116" src="https://github.com/user-attachments/assets/7df8b70b-791a-4493-8564-76b3c2dfb940" />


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

## Dashboard Component – Analytics and Visualization Enhancement

### 1. Overview

The dashboard component was enhanced to provide a visual representation of medicine-related data using four statistical charts. The implementation uses the existing medicine records retrieved by the React dashboard component.

The enhancement was implemented primarily through:
- `client/src/components/dashboardComponent.jsx`
- `client/src/App.css`

The existing backend APIs, database models, authentication system, and medicine management operations were retained without modification.

### 2. Dashboard Component Implementation (`dashboardComponent.jsx`)

The React component processes the available medicine records and dynamically generates statistical values for the dashboard.

<img width="1887" height="922" alt="Screenshot 2026-12-22 202827" src="https://github.com/user-attachments/assets/893981f6-8ba0-4187-90b7-0d647aeba5e1" />

#### A. Medication Adherence Gauge

**Operation:**
- Retrieves the total number of medicines marked as `Taken`.
- Identifies missed medicines using the existing medicine categorization logic.
- Calculates the adherence percentage using the completed and missed records.

**Calculation:**

`Adherence (%) = (Taken Medicines / (Taken + Missed)) × 100`

**Implementation details:**
- Uses `filter()` to identify Taken and Missed records.
- Uses conditional calculation to prevent division by zero.
- Excludes Pending medicines from the adherence calculation.
- Dynamically updates the circular gauge based on the calculated percentage.

#### B. Medicine Schedule Distribution

**Operation:**
- Filters medicine records scheduled for the current date.
- Extracts the hour from each medicine's scheduled time.
- Categorizes the records into three time periods.

| Category | Scheduled time |
|---|---|
| Morning | Before 12 PM |
| Afternoon | 12 PM – Before 5 PM |
| Night | 5 PM onwards |

**Implementation details:**
- Uses JavaScript `Date` objects to normalize and compare dates.
- Uses `filter()` to calculate the number of medicines in each time category.
- Calculates the maximum category count to determine the proportional bar widths.
- Displays the category totals and overall daily medicine count.

#### C. Medicine Status Breakdown

**Operation:**

Displays the distribution of medicine records according to their current outcome:

- Taken – Medicines marked as completed.
- Missed – Pending medicines whose scheduled dates are classified as missed.
- Pending – Pending medicines that are not classified as missed.

**Implementation details:**
- Reuses the Taken and Missed calculations from the adherence section.
- Uses `filter()` to calculate the remaining Pending medicines.
- Uses `reduce()` to calculate the total number of medicines represented.
- Dynamically adjusts the progress bar widths according to the status counts.

#### D. Seven-Day Medicine Schedule Trend

**Operation:**
- Generates the previous seven calendar dates, including the current date.
- Filters medicine records for each date.
- Calculates the number of medicines scheduled on each day.
- Displays the results using seven vertical bar columns.

**Implementation details:**
- Uses `Array.from()` to generate seven date entries.
- Uses JavaScript `Date` methods to calculate the dates.
- Uses `filter()` to count scheduled medicines for each date.
- Uses the maximum daily count to calculate proportional bar heights.
- Displays weekday names, calendar dates, and scheduled medicine counts.

<img width="1568" height="921" alt="Screenshot 2026-12-22 202934" src="https://github.com/user-attachments/assets/7381092f-7775-474c-be16-4a0492bc4ad4" />

### 3. CSS Styling and Layout Implementation (`App.css`)

The stylesheet was enhanced to support the four statistical chart sections while maintaining the existing dashboard design.

**A. Common Statistics Layout**
- Added a dedicated statistics section.
- Implemented a two-column CSS Grid layout for larger screens.
- Added individual chart cards with white backgrounds, rounded corners, borders, and subtle shadows.
- Styled chart headings, descriptions, and period indicators.

**B. Circular Gauge Styling**
- Used CSS `conic-gradient()` to represent the adherence percentage.
- Used pseudo-element styling to create the inner circular area.
- Positioned the percentage and adherence label at the center.
- Added an empty-state appearance when no completed or missed records exist.

**C. Horizontal Bar Chart Styling**
- Created separate bar tracks for schedule distribution and medicine status.
- Applied individual gradient styles for Morning, Afternoon, Night, Taken, Missed, and Pending.
- Used CSS transitions to provide smooth bar-width changes.

**D. Weekly Vertical Bar Chart Styling**
- Used CSS Grid with seven equal columns.
- Implemented vertical bar tracks and dynamically sized bar fills.
- Styled weekday labels, dates, and numerical values.
- Added transitions for bar-height changes.

**E. Responsive Design**
- Adjusted the statistics grid for narrower screens.
- Changed the chart card layout on mobile devices.
- Reduced circular gauge dimensions on smaller screens.
- Adjusted weekly chart spacing and bar widths for compact displays.

### 4. Data Processing and Operational Flow

The dashboard analytics follow this processing sequence:

1. The authenticated dashboard obtains the user's medicine records through the existing application flow.
2. The React component processes the available medicine data.
3. JavaScript filtering and date calculations generate the statistical values.
4. The component dynamically renders the four chart sections.
5. CSS styles control the chart appearance, dimensions, colors, and responsive layout.
6. When the available medicine records or current date change and the component updates, the statistical values are recalculated and displayed.

### 5. Technologies and Methods Used

| Technology / Method | Purpose |
|---|---|
| React.js | Dashboard component and dynamic rendering |
| JavaScript | Data processing and statistical calculations |
| Array `filter()` | Filtering and counting medicine records |
| Array `map()` | Rendering chart categories and date columns |
| Array `reduce()` | Calculating total medicine records |
| Array `from()` | Generating seven daily date entries |
| JavaScript Date | Date normalization and schedule comparison |
| CSS Grid | Dashboard chart layout |
| CSS Flexbox | Chart content alignment |
| CSS `conic-gradient()` | Circular adherence gauge |
| CSS Transitions | Smooth chart bar updates |
| CSS Media Queries | Responsive dashboard styling |

### 6. Files Modified

| File | Implementation |
|---|---|
| `dashboardComponent.jsx` | Added four chart calculations, data processing, and dynamic chart rendering. |
| `App.css` | Added chart-specific styling, layouts, visual indicators, transitions, and responsive rules. |

### 7. Implementation Outcome

The dashboard now provides four statistical visualizations using the application's existing medicine records. The enhancement improves the presentation of medication adherence, daily scheduling distribution, medicine status, and seven-day scheduling activity.

The implementation was completed at the frontend level without introducing additional backend APIs or modifying the existing database structure.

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

## 14. Responsible Use

- This project is intended only for educational purposes.
- Use sample medicine data for demonstrations.
- Do not enter real personal or health information.
- Do not use the application to make medical or treatment decisions.
- Actual medicine schedules and dosage instructions must come from qualified healthcare professionals.

## 15. Conclusion

MediCare demonstrates the practical implementation of MERN Stack concepts, REST API development, MongoDB database management, JWT authentication, React component development, form validation, and in-app reminder logic.

The project also demonstrates responsible use of AI tools in software development, including code generation, debugging, verification, and documentation.
