<img width="1917" height="975" alt="Screenshot 2026-12-17 102835" src="https://github.com/user-attachments/assets/06e2f6dd-6ad0-4d9d-97fe-64c2d5d91890" />
<img width="1897" height="917" alt="Screenshot 2026-12-17 102942" src="https://github.com/user-attachments/assets/93bec1c3-0b72-481c-9771-e86b1ed2744d" />
<img width="1917" height="968" alt="Screenshot 2026-12-17 103010" src="https://github.com/user-attachments/assets/8a2400b1-8266-401c-94a8-a1d7d693cc38" />
<img width="1916" height="966" alt="Screenshot 2026-12-17 103143" src="https://github.com/user-attachments/assets/71525185-8afd-477a-8db4-675a09cc4cf0" />
<img width="1917" height="970" alt="Screenshot 2026-12-17 103201" src="https://github.com/user-attachments/assets/b64f2d60-cd67-4669-952e-017308172611" />
<img width="1915" height="967" alt="Screenshot 2026-12-17 103216" src="https://github.com/user-attachments/assets/56a2cdf9-b87c-49b4-a8e7-207de7241b76" />
<img width="1917" height="927" alt="Screenshot 2026-12-17 103232" src="https://github.com/user-attachments/assets/5e16a001-48e3-46b1-a2ee-9cb40b02a415" />
<img width="1917" height="917" alt="Screenshot 2026-12-17 103248" src="https://github.com/user-attachments/assets/038e0bfc-d5e3-4985-b297-ac50dc1d0f92" />
<img width="1917" height="966" alt="image" src="https://github.com/user-attachments/assets/ed0139b2-7730-424e-a377-c99ba3747710" />
<img width="1917" height="970" alt="image" src="https://github.com/user-attachments/assets/812f292b-8c79-498d-9ceb-689881d4ffff" />
<img width="1916" height="967" alt="image" src="https://github.com/user-attachments/assets/800189ed-729b-4f28-a3fe-df48cbd1d9ef" />


live URL:https://hervoice-portal-git-main-lavanyamani060708-code.vercel.app/admin-dashboard


# 🌸 HerVoice – Women Support and Awareness Portal

### Empower • Support • Thrive

HerVoice is a web-based women support and awareness portal designed to provide easy access to information about women's rights, government schemes, emergency helplines, and support organizations.

The platform aims to promote women's safety, awareness, equality, and empowerment through a centralized digital platform.

## ✨ Features

- **Home Page:** Attractive and responsive women empowerment interface.
- **Women's Rights:** Information about women's rights, equality, education, and legal awareness.
- **Government Schemes:** Details about government welfare schemes and initiatives.
- **Emergency Helplines:** Important emergency contact information, including 181 and 112.
- **Support Organizations:** Information about organizations providing assistance and support.
- **Admin Login:** Secure administrator authentication using JWT.
- **Resource Management:** Admin can add, view, update, and delete resources.

## 🛠️ Technologies Used

**Frontend**
- React.js
- HTML5
- CSS3
- JavaScript
- Axios
- React Router DOM
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

**Tools and Deployment**
- Visual Studio Code
- Postman
- Git and GitHub
- MongoDB Atlas
- Render
- Vercel

## 📂 Project Structure

```text
Women-Support-Portal/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   └── package.json
│
├── .gitignore
├── README.md
└── AI_USAGE.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/lavanyamani060708-code/women-safety-portal-HerVoice-.git
```

### 2. Setup Backend

```bash
cd women-safety-portal-HerVoice-/backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd women-safety-portal-HerVoice-/frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

Base URL: `/api`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Admin login |
| GET | `/resources` | Get all resources |
| GET | `/resources/:id` | Get a single resource |
| POST | `/resources` | Add a resource |
| PUT | `/resources/:id` | Update a resource |
| DELETE | `/resources/:id` | Delete a resource |

Administrator authentication is required for resource creation, updating, and deletion.

## 🧪 API Testing

The backend APIs were tested using Postman.

The following test cases were completed successfully:

1. Admin Login
2. Get All Resources
3. Get Single Resource
4. Add New Resource
5. Update Resource
6. Verify Updated Resource
7. Delete Resource
8. Verify Deleted Resource
9. Unauthorized Access

## ☁️ Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

**Backend URL:**  
https://hervoice-backend.onrender.com/

**GitHub Repository:**  
https://github.com/lavanyamani060708-code/women-safety-portal-HerVoice-

**Live Frontend:**  
Add your Vercel deployment URL here.

## 🔐 Security

- JWT-based administrator authentication.
- Protected admin routes.
- Secure database connection using MongoDB Atlas.
- Environment variables for sensitive information.
- `.env` files excluded from GitHub.

Never publish database credentials, admin passwords, or JWT secrets.

## 🎯 Project Objective

The objective of HerVoice is to create awareness about women's rights, safety, and available support services by providing essential information through a single accessible platform.

## 👩‍💻 Developed By

**Lavanya Mani**  
Computer Science and Engineering Student

**Project Name:** HerVoice – Women Support and Awareness Portal

---

### 💗 Every Voice Deserves to Be Heard. Every Woman Deserves Support.
