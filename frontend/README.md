# Todo App - Full Stack Application

A full-stack Todo application built with React (frontend) and Express.js (backend), featuring MongoDB for data persistence.

## 🚀 Features

- ✅ **Create Todos** - Add new todos with title and description
- 📋 **View Todos** - Display all todos in a clean, organized list
- ✓ **Mark Complete** - Mark todos as completed
- 🗑️ **Delete Todos** - Remove todos with confirmation
- 🔄 **Real-time Updates** - Automatic refresh after operations
- ⚡ **Loading States** - Visual feedback during API calls
- 🛡️ **Error Handling** - Comprehensive error handling and user feedback
- 🎨 **Modern UI** - Built with Tailwind CSS

## 📁 Project Structure

```
Week-5/
├── backend/          # Express.js backend server
│   ├── db.js         # MongoDB connection and schema
│   ├── index.js      # Express server and API routes
│   ├── type.js       # Zod validation schemas
│   └── package.json  # Backend dependencies
│
└── frontend/         # React frontend application
    ├── src/
    │   ├── App.jsx           # Main app component
    │   ├── components/
    │   │   ├── CreateTodo.jsx  # Todo creation form
    │   │   └── Todos.jsx       # Todo list display
    │   └── main.jsx          # React entry point
    └── package.json  # Frontend dependencies
```

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 4.1.17** - Styling framework

### Backend
- **Express.js 5.2.1** - Web framework
- **MongoDB** - Database (via Mongoose)
- **Mongoose 9.0.0** - MongoDB ODM
- **Zod 4.1.13** - Schema validation
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 16.6.1** - Environment variable management

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=your_mongodb_connection_string_here
```

4. Start the backend server:
```bash
node index.js
```

The backend server will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## 🔌 API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `POST` | `/todo` | Create a new todo | `{ title: string, description: string }` |
| `GET` | `/todos` | Get all todos | - |
| `PUT` | `/completed` | Mark todo as completed | `{ id: string }` |
| `DELETE` | `/todo` | Delete a todo | `{ id: string }` |

### Example API Calls

**Create Todo:**
```javascript
POST http://localhost:3000/todo
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the todo app"
}
```

**Get All Todos:**
```javascript
GET http://localhost:3000/todos
```

**Mark as Completed:**
```javascript
PUT http://localhost:3000/completed
Content-Type: application/json

{
  "id": "todo_id_here"
}
```

**Delete Todo:**
```javascript
DELETE http://localhost:3000/todo
Content-Type: application/json

{
  "id": "todo_id_here"
}
```

## 🗄️ Database Schema

```javascript
Todo {
  _id: ObjectId,
  title: String,
  description: String,
  completed: Boolean
}
```

## 🔒 Environment Variables

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
```

**⚠️ Important:** Never commit `.env` files to version control. The `.gitignore` file is configured to exclude them.

## 🎯 Features in Detail

### Error Handling
- Input validation using Zod schemas
- Network error handling
- User-friendly error messages
- Server-side error logging

### Loading States
- Loading indicators during API calls
- Disabled buttons to prevent duplicate actions
- Visual feedback with spinners

### User Experience
- Confirmation dialogs for destructive actions
- Auto-refresh after operations
- Empty state messages
- Responsive design with Tailwind CSS

## 🚀 Running the Application

1. **Start Backend:**
   ```bash
   cd backend
   node index.js
   ```
   You should see: `Running on server 3000`

2. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open Browser:**
   Navigate to the frontend URL (usually `http://localhost:5173`)

## 📝 Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `node index.js` - Start the server

## 🔧 Development Notes

- Backend runs on port `3000`
- Frontend runs on port `5173` (default Vite port)
- CORS is enabled for cross-origin requests
- All API responses include proper status codes
- Input validation is performed on both client and server

## 📄 License

ISC

## 👤 Author

Week 5 Project

---

**Note:** Make sure both backend and frontend servers are running simultaneously for the application to work properly.
