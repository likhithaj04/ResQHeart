 
#  ResQHeart – Animal Welfare Management System

ResQHeart is a web-based Animal Welfare Management System designed to support animal rescue, adoption, and donations. It provides a platform where users can explore animals, contribute donations, and help animals find safe and loving homes.

The system also provides an admin dashboard to manage animal records and oversee platform activities.

##  Live Demo

- **Frontend:** https://res-q-heart.vercel.app/
- **Backend:** Deployed on Render

##  Features

###  User Features
- User registration and login.
- Browse available animals.
- View animal details.
- Submit adoption-related requests.
- Make donations through Razorpay payment integration.
- Receive email notifications.

###  Admin Features
- Secure admin login.
- Admin dashboard.
- Add, update, and delete animal records.
- Manage animal information and availability.
- Monitor platform activities.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Bootstrap & CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database |
| Cloudinary | Image storage |
| JWT | Authentication |
| bcrypt | Password hashing |
| Nodemailer | Email notifications |
| Razorpay | Payment integration |
| Vercel | Frontend deployment |
| Render | Backend deployment |

##  Admin Login Credentials

Use the following credentials to access the admin dashboard:

| Field | Credentials |
|---|---|
| Username | `Admin` |
| Password | `123@admin` |

**Note:** These are demo credentials provided for testing purposes. Do not use these credentials in a production environment. Change the default password before public deployment.

##  Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd ResQHeart
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend directory.

Add the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Use your own credentials and configure the frontend API base URL as required.

### 5. Run the application

Start the backend:

```bash
cd backend
npm start
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

##  Project Structure

```text
ResQHeart/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── package.json
│
└── README.md
```

##  Security

- JWT-based authentication.
- Password hashing using bcrypt.
- HTTP-only cookies for authentication.
- Protected admin routes.
- Environment variables for sensitive configuration.

##  Project Objective

The primary objective of ResQHeart is to use technology to support animal welfare by connecting people with animals in need, simplifying adoption-related activities, and enabling secure online donations.

---

