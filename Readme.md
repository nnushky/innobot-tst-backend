# Innobot Interview Test – Doctors Appointments App

## Tech Stack
- **Frontend**: Next.js (with Bootstrap)
- **Backend**: Express.js
  - Extra Packages: cors, bcryptjs, jsonwebtoken, pg (PostgreSQL), dotenv
  - ORM/Query Builder: knex (for migrations)

---

## Database Models

### Users
- `id` – Primary Key
- `name` – String (max 30)
- `email` – String (max 50)
- `password` – String (hashed, max 255)
- `role` – Enum: [patient, doctor, admin]

---

### Doctors
- `id` – Primary Key
- `user_id` – Foreign Key → users.id
- `name` – String (max 50)
- `speciality` – String (max 100)
- `bio` – String (max 255)
- `profilePicture` – String (max 255, path to image)
- `availableDays` – text[] *(optional, if time permits)*
- `availableHours` – json *(optional, if time permits)*

---

### Appointments
- `id` – Primary Key
- `patientId` – Foreign Key → users.id
- `doctorId` – Foreign Key → doctors.id
- `date` – Date
- `time` – Time
- `status` – Enum: [pending, confirmed, completed, cancelled]
- `notes` – Text

---

### Medical Records
- `id` – Primary Key
- `patientId` – Foreign Key → users.id
- `doctorId` – Foreign Key → doctors.id
- `appointmentId` – Foreign Key → appointments.id
- `diagnosis` – Text
- `prescription` – Text
- `attachments` – JSONB (e.g., files, images, reports)

---

## How to Run the Backend (Express.js)

### 1) Install dependencies
bash
npm install


### 2) Create a `.env` file (copy & edit values)

PORT=3000
DATABASE_URL=postgres://user:password@localhost:5432/innobot
JWT_SECRET=mysecretkey


### 3) Start the server
bash
node index.js


Or with auto-reload (if using nodemon):
bash
npx nodemon index.js
