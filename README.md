# gatherly
__Event Management System__

## Technologies Used
1. MERN stack: Mongoose, Express, React, Node.js 
2. leaflet + open street 
3. multer + sharp
4. react-toastify 
5. antD
6. exceljs
7. react-barcode

## Overview
gatherly is an event management system where creators can create update and delete events, and users can join these events.

## User Stories
1. As a user (Event Creator), I want to be able to create new events, so I can organize business gatherings and activities.
2. As a user (Event Creator), I want to be able to view all events, so I can browse the events available on the platform.
3. As a user (Event Creator), I want to be able to view event details, so I can access information about a specific event.
4. As a user (Event Creator), I want to be able to edit event details, so I can keep event information accurate and updated.
5. As a user (Event Creator), I want to be able to delete events, so I can remove cancelled or unwanted events.
6. As a user (Event Creator), I want to be able to assign a category to an event, so I can organize events based on their industry or purpose.
7. As a user (Event Creator), I want to be able to assign an event type, so I can specify the format of the event.
8. As a user (Event Creator), I want to be able to set the event date, time, and location, so guests know when and where the event will take place.
9. As a user (Event Creator), I want to be able to set the expected number of attendees, so I can plan the event accordingly.
10. As a user (Event Creator), I want to be able to add new guests, so I can build a guest list for my events.
11. As a user (Event Creator), I want to be able to view all guests, so I can manage my guest list.
12. As a user (Event Creator), I want to be able to assign guests to an event, so I can manage the guests of each event.
13. As a user (Event Creator), I want to be able to view the total number of attendees, so I can monitor event attendance.
14. As a user (Normal User), I want to be able to register using my full name and email, so I can access the platform.
15. As a user (Normal User), I want to be able to log in to my account, so I can access my invitations and events.
16. As a user (Normal User), I want to be able to view all available events, so I can discover upcoming events.
17. As a user (Normal User), I want to be able to view event details, so I can learn more about an event before attending.
18. As a user (Normal User), I want to be able to view my invitations, so I can keep track of events I have been invited to.
19. As a user (Normal User), I want to be able to view my unique invitation code, so I can use it to identify my invitation.
20. As a user (Normal User), I want to be able to join an event.
21. As a user (Normal User), I want to be able to drop from events I joined.

## Database Design
![ERD](README_media/Project3_ERD_dark.drawio.png)

## Routes
### Auth Routes
| Method | Route         | Description               |
|--------|---------------|---------------------------|
| post   | /auth/sign-up | Create a new user account |
| post   | /auth/sign-in | Sign in to the website    |
| get    | /auth/me      | Verify the user           |

### Admin Routes
| Method | Route        | Description                  |
|--------|--------------|------------------------------|
| get    | /admin/stats | Retrieve stats for the admin |

### Creator Request Routes
| Method | Route                            | Description                                       |
|--------|----------------------------------|---------------------------------------------------|
| post   | /creator-requests                | Create a creator request                          |
| get    | /creator-requests                | Retrieve the creator requests                     |
| put    | /creator-requests/:userId/accept | Accept the request and change the role to creator |
| put    | /creator-requests/:userId        | Reject the request                                |

### Event Routes
| Method | Route                      | Description                                 |
|--------|----------------------------|---------------------------------------------|
| post   | /events                    | Create an event                             |
| get    | /events                    | Retrieve all events                         |
| get    | /events/my-events          |  Retrieve all events for the logged in user |
| get    | /events/types              | Retrieve all types                          |
| get    | /events/categories         | Retrieve all categories                     |
| get    | /events/:eventId           | Retrieve one event                          |
| put    | /events/:eventId           | Edit one event                              |
| delete | /events/:eventId           | Delete one event                            |
| post   | /events/:eventId/add-guest | Add a guest to the event                    |
| post   | /events/:eventId/:guestId  | Remove the guest from the event             |

### Guest Routes
| Method | Route            | Description                                       |
|--------|------------------|---------------------------------------------------|
| post   | /guests          | Create a new guest                                |
| get    | /guests          | Retrieve all guests created by the logged in user |
| get    | /guests/:guestId | Retrieve one guest                                |
| put    | /guests/:guestId | Edit one guest                                    |
| delete | /guests/:guestId | Delete one guest                                  |

### Invite Routes
| Method | Route                    | Description                                        |
|--------|--------------------------|----------------------------------------------------|
| get    | /invites                 | Retrieve all invites related to the logged in user |
| get    | /invites/events/:eventId | Retrieve one invite by the eventId                 |
| post   | /invites/:eventId        | Create a new invite                                |
| get    | /invites/:inviteId       | Retrieve one invite                                |
| delete | /invites/:inviteId       | Delete one invite                                  | 

## Screenshots


## Features
1. Sign up and Sign in
2. Event management
3. Guest management
4. Role management
5. Photo upload
6. Join events and generate invites
7. Request creator role
8. Export to Excel 

## Future Enhancements
1. Making public and private events. 

## Getting Started
1. Clone the repository 
```
git clone https://github.com/KhadijaAlsatrawi/project_3_backend.git
```
2. cd into the folder
```
cd project_3_backend
```
3. Install dependencies
```
npm i
```
4. Create .env file and add the following
```
MONGODB_URI=<Your Connection String to a MongoDB>
PORT=3000
CLIENT_URL=http://localhost:5173
JWT_SECRET=<Your Session Secret>
```
5. Run the seed
```
node seed.js
```
6. Run the website
```
npm run dev
```
