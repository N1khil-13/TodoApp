Todo App (Node.js + JWT + Role-based Auth)
A simple backend built with Node.js, Express, and MongoDB.
It includes JWT authentication, role-based access, and CRUD operations for todos.

Features: 

User registration and login
JWT authentication
Role-based access (user/admin)
CRUD for todos
Admin can view or delete any user’s todos
Centralized error handling
Custom async handler (no external dependency)



Setup: 

git clone https://github.com/yourusername/todoApp.git
cd todoApp
npm install

Create a .env file:

MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
PORT=5000

Run the app:

npm start ( I have used nodemon )

Server runs on http://localhost:5000

API Routes below

Auth :

POST /api/auth/register – Register a user
POST /api/auth/login – Login and get token


Todos :

POST /api/todos – Create a todo
GET /api/todos – Get own todos
PUT /api/todos/:id – Update a todo
DELETE /api/todos/:id – Delete a todo
GET /api/todos/all – (Admin only) Get all todos



Roles: 

User : Manage own Todos 
Admin : Have access to all todos and option to delete as well 


// ALso in the git repo I have purposely not ignored .env file and only node modules