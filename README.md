# gatherly
__Event Management System__

## Overview
gatherly is an event management system where creators can create update and delete events, and users can join these events.

## Related Links
- **Backend API:** https://project-3-backend-d5h0.onrender.com/
- **Frontend Application:** https://gatherly-bh.netlify.app/
- **Frontend Repository:** https://github.com/KhadijaAlsatrawi/project_3_frontend.git

## Technologies Used
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens or session authentication
- bcrypt
- dotenv
- Morgan
- Jest
- Supertest
- nanoid
- multer + sharp

## Features
- User registration
- User login and logout
- Authentication middleware
- CRUD API endpoints
- Request validation
- MongoDB relationships
- Rate Limiting
- Clear Error Handling with proper status codes
- Search and filtering
- Automated API tests
- Role-based authorization
- Event management
- Guest management
- Photo upload
- Register events/generate invites unregister
- Request creator role
- Export to Excel 

## Project Structure

```
server/
├── .github/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── app.js
└── server.js
```

### Folder Responsibilities

| Folder        | Purpose                                         |
| ------------- | ----------------------------------------------- |
| `config`      | Database and application configuration          |
| `controllers` | HTTP request and response handling              |
| `middleware`  | Authentication, validation and error middleware |
| `models`      | Mongoose schemas and models                     |
| `routes`      | Express route definitions                       |
| `app.js`      | Express application configuration               |
| `server.js`   | Database connection and server startup          |

## Getting Started

### Prerequisites

Install:

- node.js
- MongoDB locally or a MongoDB Atlas account

## Installation

### 1. Clone the repository
```
git clone https://github.com/KhadijaAlsatrawi/project_3_backend.git

cd project_3_backend
```
### 2. Install dependencies
```
npm install
```
### 3. Create the environment file

Create `.env` in the root directory:

```
PORT=3000
MONGODB_URI=your-connection-string
CLIENT_URL=http://localhost:5173
JWT_SECRET=unique-password-no-one-would-guess
```

### 4. Run the seed
```
node seed.js
```

### 5. Start the development server

```
npm run dev
```

The API should be available at:

```
http://localhost:3000
```

## Database Models
### User
| Field          | Type     | Rules                                             |
|----------------|----------|---------------------------------------------------|
| email          | String   | required, unique, trim, lowercase                 |
| fullName       | String   | required, trim                                    |
| hashedPassword | String   | required                                          |
| role           | ObjectId | refrence role                                     |
| creatorRequest | String   | enum: ["none", "pending", "accepted", "rejected"] |

### Role
| Field | Type   | Rules          |
|-------|--------|----------------|
| name  | String | required, trim |

### Category
| Field | Type   | Rules          |
|-------|--------|----------------|
| name  | String | required, trim |

### Type
| Field | Type   | Rules          |
|-------|--------|----------------|
| name  | String | required, trim |

### Invite
| Field | Type     | Rules          |
|-------|----------|----------------|
| event | ObjectId | refrence event |
| user  | ObjectId | refrence user  |
| code  | String   | trim, unique   |

### Guest
| Field        | Type     | Rules          |
|--------------|----------|----------------|
| fullName     | String   | required, trim |
| email        | String   | required, trim |
| phoneNumber  | String   | trim           |
| profileImage | String   | trim           |
| creator      | ObjectId | refrence user  |

### Event
| Field             | Type       | Rules                                                 |
|-------------------|------------|-------------------------------------------------------|
| name              | String     | required, trim                                        |
| date              | Date       | required                                              |
| time              | String     | match: /^([0-1]?[0-9]\|2[0-3]):[0-5][0-9]$/, requires |
| profileImage      | String     | trim                                                  |
| location          | String     | required                                              |
| latitude          | Number     | min: -90, max: 90                                     |
| longitude         | Number     | min: -90, max: 90                                     |
| description       | String     | trim                                                  |
| numberOfAttendees | Number     | required                                              |
| type              | ObjectId   | refrence type                                         |
| category          | ObjectId   | refrence category                                     |
| guests            | [ObjectId] | refrence guest                                        |
| attendees         | [ObjectId] | refrence user                                         |
| creator           | ObjectId   | refrence user                                         |


## Entity Relationships
![ERD](README_media/Project3_ERD_dark.drawio.png)

## API Base URL
Local development:

```
http://localhost:3000
```

Production:

```
https://your-deployed-api.com
```

## Endpoints
### Auth 
| Method | Endpoint      | Access             | Description               |
| -------| --------------| ------------------ | ------------------------- |
| post   | /auth/sign-up | public             | Create a new user account |
| post   | /auth/sign-in | public             | Sign in to the website    |
| get    | /auth/me      | logged in users    | Verify the user           |

### Admin 
| Method | Endpoint     | Access         | Description                  |
|--------|--------------| -------------- | -----------------------------|
| get    | /admin/stats | admin          | Retrieve stats for the admin |

### Creator Request 
| Method | Endpoint                         | Access       | Description                                       |
|--------|----------------------------------| ------------ |---------------------------------------------------|
| post   | /creator-requests                | user         | Create a creator request                          |
| get    | /creator-requests                | admin        | Retrieve the creator requests                     |
| put    | /creator-requests/:userId/accept | admin        | Accept the request and change the role to creator |
| put    | /creator-requests/:userId        | admin        | Reject the request                                |

### Event 
| Method | Endpoint                   | Access       | Description                                 |
|--------|----------------------------| ------------ |---------------------------------------------|
| post   | /events                    | creator      | Create an event                             |
| get    | /events                    | public       | Retrieve all events                         |
| get    | /events/my-events          | creator      |  Retrieve all events for the logged in user |
| get    | /events/types              | public       | Retrieve all types                          |
| get    | /events/categories         | public       | Retrieve all categories                     |
| get    | /events/:eventId           | public       | Retrieve one event                          |
| put    | /events/:eventId           | creator      | Edit one event                              |
| delete | /events/:eventId           | creator      | Delete one event                            |
| post   | /events/:eventId/add-guest | creator      | Add a guest to the event                    |
| post   | /events/:eventId/:guestId  | creator      | Remove the guest from the event             |

### Guest 
| Method | Endpoint         | Access       | Description                                       |
|--------|------------------| ------------ |---------------------------------------------------|
| post   | /guests          | creator      | Create a new guest                                |
| get    | /guests          | creator      | Retrieve all guests created by the logged in user |
| get    | /guests/:guestId | creator      | Retrieve one guest                                |
| put    | /guests/:guestId | creator      | Edit one guest                                    |
| delete | /guests/:guestId | creator      | Delete one guest                                  |

### Invite 
| Method | Endpoint                 | Access       | Description                                        |
|--------|--------------------------| ------------ |----------------------------------------------------|
| get    | /invites                 | user         | Retrieve all invites related to the logged in user |
| get    | /invites/events/:eventId | user         | Retrieve one invite by the eventId                 |
| post   | /invites/:eventId        | user         | Create a new invite                                |
| get    | /invites/:inviteId       | user         | Retrieve one invite                                |
| delete | /invites/:inviteId       | user         | Delete one invite                                  | 

## Status Codes
Use these or any other status codes you implemented

| Status | Meaning in this API                |
| -----: | ---------------------------------- |
|  `200` | Successful request                 |
|  `201` | Resource created                   |
|  `204` | Successful deletion with no body   |
|  `400` | Invalid request                    |
|  `401` | Authentication required or invalid |
|  `403` | Authenticated but not permitted    |
|  `404` | Resource not found                 |
|  `409` | Resource conflict                  |
|  `429` | Too many requests                  |
|  `500` | Unexpected server error            |

## Future Enhancements
1. Making public and private events. 


## Team Members

| Name         | GitHub           |
| ------------ | ---------------- |
| Aya Ismail   | [aya-245](https://github.com/aya-245)          |
| Noor Albari  | [NoorAlbari](https://github.com/NoorAlbari)       |
