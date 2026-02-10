# Role-Based Login System

A secure, role-based authentication system built with Node.js, Express, and Tailwind CSS. This project features a JSON-based database, JWT authentication, and distinct dashboards for User and Admin roles.

## Features

- **Authentication**: Secure user registration and login.
- **Role-Based Access Control (RBAC)**:
  - **User Role**: Access to personal dashboard.
  - **Admin Role**: Access to user management dashboard.
- **Security**:
  - Password hashing using `bcryptjs`.
  - JWT (JSON Web Token) for session management.
  - Protected API routes.
- **UI/UX**:
  - Modern, responsive interface using **Tailwind CSS**.
  - Glassmorphism design aesthetics.
- **Documentation**: Interactive API documentation via **Swagger UI**.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, Tailwind CSS
- **Database**: Local JSON file (`users.json`)
- **Tools**: Swagger/OpenAPI

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1.  **Clone the repository** (or download the source code):
    ```bash
    git clone <repository-url>
    cd loginsystem
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Build Styles** (Optional, if making changes to CSS):
    ```bash
    npm run build:css
    ```

## Usage

1.  **Start the Server**:
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000`.

2.  **Access the Application**:
    Open your browser and navigate to:
    - **Login**: [http://localhost:3000/ui/index.html](http://localhost:3000/ui/index.html)
    - **Register**: [http://localhost:3000/ui/register.html](http://localhost:3000/ui/register.html)

3.  **API Documentation**:
    Explore and test the API endpoints using Swagger UI at:
    - [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

4.  **Default Users (for testing)**:
    You can register new users via the UI. To test the Admin dashboard, register a user and select "Admin" role (for demo purposes) or manually edit `users.json`.

## Project Structure

```
loginsystem/
├── server.js              # Main application server
├── users.json             # JSON database
├── package.json           # Project dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
├── README.md              # Project documentation
└── ui/                    # Frontend files
    ├── index.html         # Login page
    ├── register.html      # Registration page
    ├── dashboard-user.html# User dashboard
    ├── dashboard-admin.html # Admin dashboard
    ├── styles.css         # Source CSS
    └── output.css         # Compiled CSS
```

## API Endpoints

- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and receive a JWT.
- `GET /api/users`: Get list of all users (Protected: Admin only).

## License

This project is open-source and available under the ISC License.
