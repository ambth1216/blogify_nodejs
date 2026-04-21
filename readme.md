# BLOLIFY

BLOLIFY is a simple blog web application built with **Node.js**, **Express.js**, **EJS**, and **MongoDB**.  
It allows users to sign up, sign in, create blogs with cover images, and add comments to blog posts.

## Features

- User signup and signin
- Cookie-based authentication
- Create and publish blogs
- Upload cover image for blogs
- View all blogs on homepage
- View individual blog pages
- Add comments on blogs
- EJS-based server-side rendering

## Tech Stack

- **Backend:** Node.js, Express.js
- **Templating Engine:** EJS
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT / cookie-based auth
- **File Upload:** Multer
- **Environment Variables:** dotenv

## Project Structure

```bash
blogify/
│
├── controllers/        # Route controller logic
├── middleware/         # Authentication middleware
├── models/             # Mongoose models
├── public/             # Static assets
├── routes/             # Express route files
├── services/           # Helper services like auth/upload
├── views/              # EJS templates
│
├── .env                # Environment variables
├── app.js              # Main application entry point
├── package.json
└── package-lock.json
```

## Main Functional Modules

1. User Module
    - User registration
    - User login
    - Logout
    - Password hashing
    - Role handling (admin, user)
2. Blog Module
    - Add a new blog
    - Upload cover image
    - View all blogs on homepage
    - View a single blog in detail
3. Comment Module
    - Add comments to blogs
    - Show comments under each blog post

## Installation

1. Clone the repository
```bash
git clone https://github.com/your-username/blolify.git
```
2. Install dependencies
```bash
npm install
```
3. Create .env file
```bash
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
Replace the values with your actual MongoDB connection string and JWT secret.

4. Run the project
```bash
npm run dev
```
or
```bash
mpn start
```

## Routes Overview

### User Routes
`GET /user/signup` → Signup page
`POST /user/signup` → Register user
`GET /user/signin` → Signin page
`POST /user/signin` → Login user
`GET /user/logout` → Logout user

### Blog Routes
`GET /` → Homepage with all blogs
`GET /blog/add-blog` → Add blog page
`POST /blog/add-blog` → Create blog
`GET /blog/:id` → View single blog
`POST /blog/comment/:blogId` → Add comment

## Screens Included
- Homepage
- Add Blog page
- Blog detail page

## License

This project is for learning and practice purposes.