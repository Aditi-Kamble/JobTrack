# JobTrack – Job Application Tracker

A MERN stack web application to manage and track job applications in one place.

JobTrack helps users organize their job search by recording company details, job roles, application dates, application statuses, and descriptions. It also provides a dashboard to monitor application progress.

## Features

- **Dashboard:** View total applications, interviews, selected applications, and rejected applications.
- **Add Applications:** Add new job applications with company name, job role, application date, status, and description.
- **View Applications:** Display all saved job applications in a table.
- **Edit Applications:** Update existing application details.
- **Delete Applications:** Remove job applications with confirmation.
- **Search:** Search applications by company name or job role.
- **Filter:** Filter applications by status.
- **Form Validation:** Prevent submission of required fields when empty.
- **Backend Validation:** Validate application data using Mongoose.
- **Responsive Design:** Supports desktop and mobile screen sizes.

## Application Screenshots

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### Job Applications
![Job Applications List](screenshots/applications.png)

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Development Tools
- Visual Studio Code
- Postman
- MongoDB Compass
- Git and GitHub
- CodeZero AI Coding Assistant

## Project Structure

```text
JobTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── jobController.js
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- MongoDB Community Server
- Visual Studio Code
- Git

### 1. Clone the Repository

git clone https://github.com/Aditi-Kamble/JobTrack.git
cd JobTrack

### 2. Backend Setup

Open a terminal and navigate to the backend folder:

cd backend
npm install

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

Start the backend server:

npm run dev


The backend server will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

cd frontend
npm install
npm run dev


Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

If that port is already in use, Vite may provide another port.

## API Endpoints

Base URL: `http://localhost:5000/api/jobs`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/jobs` | Add a new job application |
| GET | `/api/jobs` | Get all job applications |
| GET | `/api/jobs/:id` | Get a single application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |
| GET | `/api/jobs/stats` | Get dashboard statistics |

### Search and Filter

Search by company name or job role:

`GET /api/jobs?search=Python`

Filter by application status:

`GET /api/jobs?status=Interview`

Combine search and filter:

`GET /api/jobs?search=Python&status=Interview`

Supported application statuses:

- Applied
- Interview
- Selected
- Rejected

## Database

JobTrack uses MongoDB to store job application information.

Each job application contains:

- Company Name
- Job Role
- Application Date
- Application Status
- Description
- Created At
- Updated At

Mongoose is used for schema definition, data validation, and database operations.

## Testing

The application was tested manually using Postman and the browser.

Testing included:

- Create, Read, Update, and Delete operations.
- Empty and missing field validation.
- Whitespace-only company name validation.
- Invalid date validation.
- Invalid application ID handling.
- Invalid application status handling.
- Non-existing application handling.
- Search by company name and job role.
- Status filtering and combined search/filter.
- Dashboard statistics verification.
- Long description submission.
- Frontend and backend integration.
- Responsive layout testing.

All the above manual tests were successfully verified during development.

**Note:** Automated testing with Jest, Supertest, or React Testing Library has not been implemented.

## CodeZero AI Development Experience

CodeZero AI Coding Assistant was used during development to support code analysis, debugging, planning, and testing.

The following activities were performed:

1. **Project Structure Analysis:** Used CodeZero to understand the frontend and backend architecture, technologies, and API communication.

2. **Backend Validation Review:** Reviewed backend controllers, Mongoose validation, error handling, and API responses. Verified important cases independently using Postman.

3. **Frontend Code Review:** Used CodeZero to review frontend functionality, form handling, API integration, search, filtering, and responsive design.

4. **Testing Plan:** Used CodeZero to prepare positive and negative test cases for backend APIs and frontend functionality. Executed the relevant manual tests independently.

5. **Final Submission Review:** Used CodeZero to review project organization, security considerations, documentation requirements, and GitHub submission readiness.

AI-generated suggestions were reviewed and important functionality was independently verified before finalizing the project.

## Known Limitations and Future Improvements

- User authentication and authorization are not implemented.
- The frontend API base URL is currently configured for local development.
- Automated test suites are not yet implemented.
- Loading indicators and advanced error feedback can be improved.
- The frontend can be further organized into reusable components.
- Deployment and cloud database integration can be added in the future.

## Author

**Aditi Kamble**

GitHub: https://github.com/Aditi-Kamble

---

**JobTrack – Organize your job search. Track your progress.**