# CRUD User Management System with Node.js & MongoDB

A complete CRUD (Create, Read, Update, Delete) application built with Node.js, Express.js, and MongoDB. This application includes advanced features like pagination, search functionality, soft delete, and form validation.

## 🚀 Features

### Core CRUD Operations
- ✅ **Create Users** - Add new users with form validation
- ✅ **Read Users** - Display all users with pagination
- ✅ **Update Users** - Edit existing user information
- ✅ **Delete Users** - Soft delete individual users
- ✅ **Multiple Delete** - Batch delete users

### Advanced Features
- 🔍 **Search Functionality** - Search by name, email, or phone number
- 📄 **Pagination** - Navigate through pages with customizable records per page (5, 10, 15)
- ✔️ **Form Validation** - Express-validator for robust form validation
- 🗑️ **Soft Delete** - Mark users as inactive instead of permanent deletion
- 📱 **Responsive Design** - Mobile-friendly UI with modern styling
- 🖼️ **Image Support** - Display user profile images

## 📋 User Model Fields

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  phone: String (required, 10 digits),
  image: String (optional, default placeholder),
  status: Boolean (default: true),
  created_date: String,
  updated_date: String
}
```

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Templating:** EJS
- **Validation:** Express-validator
- **Styling:** Custom CSS
- **Middleware:** Helmet, Body-parser, Method-override

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or Atlas)
- npm or yarn

### Steps

1. **Clone or Navigate to Project**
   ```bash
   cd "c:\Users\Admin\Desktop\JAY PARMAR\MOCK-PRACTICLE\MOCK-NODE.JS"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   - Update `.env` file with your MongoDB connection string
   ```env
   MONGODB_URI=mongodb://localhost:27017/crud_app
   PORT=5000
   NODE_ENV=development
   ```

4. **Ensure MongoDB is Running**
   - Local: `mongod`
   - Or use MongoDB Atlas connection string

5. **Start the Server**
   ```bash
   npm start          # Production mode
   npm run dev        # Development mode with nodemon
   ```

6. **Access the Application**
   - Open browser and go to: `http://localhost:5000`

## 🗂️ Project Structure

```
MOCK-NODE.JS/
├── app.js                    # Main application file
├── package.json             # Dependencies and scripts
├── .env                     # Environment variables
├── controller/
│   └── useController.js     # CRUD operation logic
├── model/
│   └── userModel.js         # MongoDB schema
├── routes/
│   └── useRoutes.js         # API routes and endpoints
├── views/
│   ├── list.ejs             # User listing page
│   ├── add.ejs              # Add user form
│   ├── edit.ejs             # Edit user form
│   ├── 404.ejs              # 404 error page
│   └── error.ejs            # Error page
└── middleware/
    └── HttpError.js         # Custom error handler
```

## 🔗 API Endpoints

### User Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all users with search/pagination |
| GET | `/add` | Show add user form |
| POST | `/add` | Create new user |
| GET | `/edit/:id` | Show edit form |
| PUT/POST | `/edit/:id` | Update user |
| GET | `/delete/:id` | Soft delete user |
| POST | `/multi-delete` | Delete multiple users |
| GET | `/api/search` | Search API endpoint (JSON) |

## 📝 Form Validation Rules

### Add/Edit User Form

**Name**
- Required field
- Minimum 2 characters
- String type

**Email**
- Required field
- Must be valid email format
- Unique in database
- Case insensitive

**Phone**
- Required field
- Exactly 10 digits
- Must be numeric

**Image (Optional)**
- Must be valid URL format
- Default placeholder if not provided

## 🔎 Search and Filter Features

### Search by Multiple Fields
Users can search records using:
- Name (partial match, case-insensitive)
- Email (partial match, case-insensitive)
- Phone number (exact match)

### Pagination
- Show 5, 10, or 15 records per page
- Navigate between pages
- Maintains search and limit parameters
- Shows current page and total count

### Combined Search + Pagination
All features work together:
```
http://localhost:5000/?search=john&limit=10&page=2
```

## 🗑️ Soft Delete Mechanism

**How it works:**
- User records are NOT permanently deleted
- Status field is set to `false` for deleted users
- Deleted users are hidden from normal listing
- Can be hard deleted if needed (optional feature)

**Benefits:**
- Data recovery is possible
- Audit trail maintenance
- Restore deleted users if needed

## 📊 Query Examples

### Get Active Users (Status = true)
```javascript
const users = await User.find({ status: true });
```

### Search with Pagination
```javascript
const limit = 10;
const page = 2;
const search = "john";

const query = {
  status: true,
  $or: [
    { name: { $regex: search, $options: 'i' } },
    { email: { $regex: search, $options: 'i' } },
    { phone: { $regex: search, $options: 'i' } }
  ]
};

const users = await User.find(query)
  .skip((page - 1) * limit)
  .limit(limit);
```

## 🎨 UI Features

- **Modern Dashboard** - Clean and intuitive user interface
- **Responsive Tables** - Mobile-optimized data display
- **Form Validation Feedback** - Real-time error messages
- **Bulk Selection** - Select all/individual users for batch operations
- **Search Integration** - Inline search with auto-submit
- **Pagination Controls** - Easy navigation between pages
- **Action Buttons** - Quick access to edit/delete operations

## 🔐 Security Features

- Helmet.js for HTTP headers security
- Input validation with express-validator
- Email uniqueness enforcement
- Parameterized queries to prevent injection
- CORS support ready
- Method override for REST conventions

## 🚨 Error Handling

- Try-catch blocks in all controller functions
- Custom error pages (404, Error)
- Validation error messages
- Database error handling
- User-friendly error messages

## 📈 Future Enhancements

- [ ] User authentication and authorization
- [ ] Role-based access control (Admin/User)
- [ ] Email notifications
- [ ] File upload for images
- [ ] Advanced filtering options
- [ ] Export to CSV/Excel
- [ ] User activity logging
- [ ] API documentation with Swagger
- [ ] Unit and integration tests
- [ ] Docker containerization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is open source and available under the ISC License.

## 👨‍💻 Author

Created as a CRUD practice application with Node.js and MongoDB.

## 📞 Support

For issues and questions, please refer to the project documentation or create an issue.

---

**Happy Coding!** 🎉

## Quick Start Command Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# View MongoDB collections
# In MongoDB shell: use crud_app; db.users.find()
```

## Validation Examples

### Valid User Data
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "image": "https://example.com/image.jpg"
}
```

### Invalid User Data (Examples)
```json
{
  "name": "J",              // Too short (min 2 chars)
  "email": "not-an-email",  // Invalid email format
  "phone": "12345",         // Not 10 digits
  "image": "invalid-url"    // Invalid URL format
}
```
