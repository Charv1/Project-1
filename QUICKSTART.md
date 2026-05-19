# InstaCLone - Quick Start Guide

Welcome to InstaCLone! Follow these simple steps to get the application running.

## 🚀 Quick Start (Automated)

### For Windows:
1. Double-click `START.bat` file
2. Wait for command windows to open
3. The application will automatically open in your browser

### For macOS/Linux:
```bash
chmod +x START.sh
./START.sh
```

---

## 📋 Manual Setup

### Step 1: Setup Backend

#### Windows:
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

#### macOS/Linux:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

✅ Backend will run at: `http://localhost:5000`

---

### Step 2: Setup Frontend

Open a **new terminal window** and:

```bash
cd frontend
npm install
npm start
```

✅ Frontend will open at: `http://localhost:3000`

---

## 🎯 First Time Setup

1. **Register an Account**
   - Click "Sign up"
   - Fill in: Full Name, Email, Username, Password
   - Click "Sign Up"

2. **Create a Post**
   - Click "Create Post" button
   - Select an image
   - Add a caption (optional)
   - Click "Create Post"

3. **Explore & Follow**
   - Go to "Explore" page
   - Search for other users
   - Click on profiles and follow them

4. **Interact**
   - Like posts by clicking the heart icon
   - Leave comments on posts
   - Send messages to other users

---

## ⚙️ Configuration

### Change Backend Port
Edit `backend/app.py`, find this line (around line 199):
```python
socketio.run(app, host='0.0.0.0', port=5000)
```
Change `5000` to your desired port.

### Change Frontend Port
Run the development server with a different port:
```bash
npm start -- --port 3001
```

### Change JWT Secret
Edit `backend/.env`:
```
JWT_SECRET_KEY=your-new-secret-key-here
```

---

## 🗄️ Database

The app uses SQLite. The database file `instagram.db` is auto-created in the backend folder.

### To Reset Database:
Delete the `instagram.db` file and restart the backend server.

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 5000 already in use | Change port in `app.py` or kill process using that port |
| Port 3000 already in use | Run `npm start -- --port 3001` |
| Backend connection error | Make sure `python app.py` is running |
| npm install fails | Delete `node_modules` folder and `package-lock.json`, then try again |
| Virtual environment won't activate | Make sure you're in the `backend` folder |

---

## 📝 Test Account (After First User Creation)

After creating your account, you can:
1. Create multiple accounts to test following/messaging
2. Create posts with various images
3. Like and comment on posts
4. Send messages to other users

---

## ✨ Features Included

✅ User Authentication (Register/Login)
✅ Create & Delete Posts
✅ Like Posts
✅ Comment on Posts
✅ Follow/Unfollow Users
✅ View User Profiles
✅ Search for Users
✅ Real-time Messaging
✅ Responsive Design
✅ Feed with Latest Posts
✅ Explore Page

---

## 📚 More Information

See [README.md](README.md) for:
- Detailed API documentation
- Project structure details
- Technology stack information
- Future enhancements

---

## 🆘 Getting Help

If you encounter issues:

1. Check that both backend and frontend servers are running
2. Make sure you have Python 3.8+ and Node.js 14+ installed
3. Check the terminal for error messages
4. Try restarting both servers
5. Review the README.md for more detailed information

---

Happy Coding! 🚀

