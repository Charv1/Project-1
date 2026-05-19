# InstaCLone - Instagram-like Application

A full-stack Instagram clone built with Python Flask backend and React frontend. This application allows users to create posts, like, comment, follow users, search, and exchange messages in real-time.

## Features

✨ **User Authentication**
- User registration and login
- JWT-based authentication
- Secure password hashing

📸 **Posts**
- Create posts with image and caption
- Delete your own posts
- View feed with all posts

❤️ **Interactions**
- Like/unlike posts
- Add comments to posts
- View likes and comments count

👥 **User Profiles**
- View user profiles with post gallery
- Follow/unfollow users
- View follower/following counts
- See user posts and statistics

🔍 **Explore**
- Discover new posts
- Search for users
- Browse user profiles

💬 **Messaging** (Real-time with WebSocket)
- Send and receive private messages
- Real-time chat functionality

## Project Structure

```
chatapp-project/
├── backend/
│   ├── app.py                 # Main Flask application with all API routes
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment variables
│   └── instagram.db          # SQLite database (auto-created)
│
└── frontend/
    ├── src/
    │   ├── App.js            # Main app with routing
    │   ├── App.css           # Global styles
    │   ├── index.js          # React entry point
    │   ├── components/
    │   │   ├── Navbar.js     # Navigation component
    │   │   ├── PostCard.js   # Post card component
    │   │   └── CreatePostModal.js  # Create post modal
    │   └── pages/
    │       ├── Login.js      # Login page
    │       ├── Register.js   # Registration page
    │       ├── Feed.js       # Home feed page
    │       ├── Profile.js    # User profile page
    │       ├── Explore.js    # Explore/search page
    │       └── Messages.js   # Messaging page
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- npm (comes with Node.js)

### Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Create a Python virtual environment:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables (optional):
Edit `.env` file to customize JWT secret key

5. Run the Flask server:
```bash
python app.py
```

The backend server will start at `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
```

2. Install Node.js dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000` automatically.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Posts
- `GET /api/posts` - Get feed posts (paginated)
- `POST /api/posts` - Create a new post
- `DELETE /api/posts/<post_id>` - Delete a post

### Likes
- `POST /api/posts/<post_id>/like` - Like/unlike a post

### Comments
- `GET /api/posts/<post_id>/comments` - Get post comments
- `POST /api/posts/<post_id>/comments` - Add comment to post

### Users
- `GET /api/users/<username>` - Get user profile
- `POST /api/users/<user_id>/follow` - Follow/unfollow user
- `GET /api/users/search?q=query` - Search users

### Messages
- WebSocket: Real-time messaging with Socket.IO

## Usage Guide

### Creating an Account
1. Go to the application (http://localhost:3000)
2. Click "Sign up" on the login page
3. Fill in your details: Full Name, Email, Username, Password
4. Click "Sign Up"

### Creating a Post
1. Go to Feed page
2. Click "Create Post" button
3. Select an image from your device
4. Add a caption (optional)
5. Click "Create Post"

### Interacting with Posts
- **Like**: Click the heart icon
- **Comment**: Click the comment icon, type your comment, and press "Post"
- **Delete**: Click the delete icon (only on your own posts)

### Following Users
1. Go to Explore page
2. Search for a user
3. Click on their card to visit their profile
4. Click "Follow" button

### Messaging
1. Click the message icon in the navigation
2. Select a user to message (you can add recipients in the chat list)
3. Type your message and click "Send"

## Database

The application uses SQLite database with the following models:

- **User**: User accounts with profile information
- **Post**: Image posts with captions
- **Like**: User likes on posts
- **Comment**: Comments on posts
- **Follow**: User-to-user follow relationships
- **Message**: Private messages between users

Database is automatically created on first run as `instagram.db`

## Default Settings

- **Backend Port**: 5000
- **Frontend Port**: 3000
- **JWT Expiration**: 30 days
- **Posts per Page**: 10

## Troubleshooting

### Backend Connection Error
Make sure the backend server is running on `http://localhost:5000`

### Database Reset
Delete `instagram.db` file in the backend folder to reset the database

### Port Already in Use
- Backend: Change port in `app.py` line: `socketio.run(app, host='0.0.0.0', port=5000)`
- Frontend: Run `npm start -- --port 3001` for different port

### CORS Issues
Ensure CORS is enabled in Flask app (it is by default)

## Future Enhancements

- Direct messaging interface improvements
- User notifications
- Story/ephemeral content
- Image filters and editing
- Video support
- User authentication with email verification
- Password reset functionality
- User settings/preferences
- Block users feature
- Report posts/users

## Technologies Used

**Backend:**
- Flask - Web framework
- Flask-SQLAlchemy - ORM
- Flask-JWT-Extended - JWT authentication
- Flask-SocketIO - Real-time messaging
- SQLite - Database

**Frontend:**
- React 19 - UI framework
- React Router - Navigation
- Axios - HTTP client
- Socket.IO Client - Real-time communication
- React Icons - Icon library
- Tailwind CSS - Styling

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please open an issue on the project repository.

---

**Happy Coding!** 🚀
