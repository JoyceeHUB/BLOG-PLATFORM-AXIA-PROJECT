# Blog Platform Backend

This is a Node.js + Express backend for a blogging platform.  
Users can register, log in, create posts, comment on posts, and manage accounts.  
Includes role-based access control for admins and regular users.


## Features
- **User Authentication**
  - Register, login, logout
  - JWT authentication with cookies
- **User Roles**
  - Regular users
  - Admin users with elevated permissions
- **Posts**
  - Create, read, update, delete (CRUD) blog posts
  - Only authors can update/delete their own posts
- **Comments**
  - Add comments on posts
  - Update and delete comments (author or admin only)
- **Middleware**
  - Authentication middleware
  - Role-based access control
  - Global error handler



## Tech Stack
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **dotenv** for environment variables


## Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/blog-platform.git
cd blog-platform

# 2. Install dependencies
npm install

# 3. Set up environment variables
# Create a .env file in the root folder with the following:
# PORT=3000
# MONGO_URL=mongodb://localhost:27017/Blog
# JWT_SECRET=your_jwt_secret
# CLOUDINARY_CLOUD_NAME=your_cloud_name
# CLOUDINARY_API_KEY=your_api_key
# CLOUDINARY_API_SECRET=your_api_secret

# 4. Run the server
npm run dev

## API Endpoints

### Users
POST   /users/register      # Register a new user
POST   /users/login         # Login user
POST   /users/logout        # Logout user
GET    /users               # Get all users (admin only)
PUT    /users/:id           # Update user
DELETE /users/:id           # Delete user

### Posts
POST   /posts               # Create a new post (logged-in users only)
GET    /posts               # Get all posts
GET    /posts/:id           # Get single post by ID
PUT    /posts/:id           # Update a post (author only)
DELETE /posts/:id           # Delete a post (author only)

### Comments
POST   /comments/:postId    # Create a comment
GET    /comments/:postId    # Get all comments for a post
PUT    /comments/:id        # Update a comment (author only)
DELETE /comments/:id        # Delete a comment (author or admin)

## Sample Request JSON

### Register User
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "123456"
}

### Login User
{
  "email": "john@example.com",
  "password": "123456"
}

### Create Post
{
  "title": "My First Post",
  "content": "This is the content of my first post."
}

### Create Comment
{
  "content": "This is my first comment!"
}

## .gitignore
node_modules
npm-debug.log
yarn-error.log
.env
logs
*.log
.DS_Store
Thumbs.db