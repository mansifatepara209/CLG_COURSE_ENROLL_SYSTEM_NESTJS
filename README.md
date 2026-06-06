# College Course Enrollment System

NestJS practical project for admin authentication, course management, student registration, and student enrollment.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create MySQL database:

```sql
CREATE DATABASE course_enrollment;
```

3. Create `.env` from `.env.example` and update database credentials.

4. Start server:

```bash
npm run start:dev
```

5. Open Swagger:

```text
http://localhost:3000/api
```

## API Flow

1. Create admin: `POST /admins`
2. Login admin: `POST /auth/login`
3. Copy `accessToken` from login response.
4. In Swagger, click `Authorize` and enter: `Bearer YOUR_TOKEN`
5. Create course: `POST /courses`
6. Register student: `POST /students`
7. Enroll student: `POST /enrollments`

## Important Safeguards

- Same student cannot enroll in the same course twice.
- Enrollment fails when course capacity is full.
- Invalid IDs return `404 Not Found`.
- Bad data returns validation errors through NestJS `ValidationPipe`.

## Modern Frontend UI

After starting the backend with `npm run start:dev`, open this file in your browser:

```text
frontend/index.html
```

Available UI pages:

```text
frontend/index.html
frontend/login.html
frontend/courses.html
frontend/students.html
frontend/enrollments.html
```

The UI connects to:

```text
http://localhost:3000
```

Use the UI in this order:

1. Open `frontend/login.html`.
2. Create admin.
3. Login admin.
4. Open `frontend/courses.html` and create courses.
5. Open `frontend/students.html` and register students.
6. Open `frontend/enrollments.html` and enroll students.
7. Open `frontend/index.html` to view dashboard stats.
