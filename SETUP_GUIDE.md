# LibraryHub - Complete Setup & Deployment Guide

## 🎉 Welcome to LibraryHub!

Your modern Instagram-inspired library management system is now fully functional with a beautiful, responsive frontend design.

---

## 📁 Project Structure

### Backend (Spring Boot)
```
springapp/
├── src/
│   ├── main/
│   │   ├── java/com/example/springapp/
│   │   │   ├── model/              # Database entities (Book, Member, etc.)
│   │   │   ├── repository/         # JPA repositories
│   │   │   ├── service/            # Business logic
│   │   │   └── controller/         # REST API endpoints
│   │   │       └── HomeController.java  # NEW: Serves frontend
│   │   └── resources/
│   │       ├── static/             # CSS, JS, images
│   │       │   ├── css/
│   │       │   │   └── instagram-style.css
│   │       │   └── js/
│   │       │       └── instagram-api.js
│   │       ├── templates/          # HTML pages
│   │       │   ├── index.html
│   │       │   ├── books.html
│   │       │   ├── members.html
│   │       │   ├── borrows.html
│   │       │   ├── categories.html
│   │       │   └── fines.html
│   │       └── application.properties
│   └── test/
├── pom.xml                         # Maven dependencies
├── mvnw & mvnw.cmd                 # Maven wrapper
└── frontend/                       # NEW: Separate frontend folder
    ├── src/
    │   ├── index.html
    │   ├── pages/                  # Page templates
    │   └── assets/
    │       ├── css/
    │       └── js/
    └── README.md

```

### Frontend Folder Structure
```
frontend/
├── README.md                       # Frontend documentation
├── src/
│   ├── index.html                  # Home/Dashboard
│   ├── pages/
│   │   ├── books.html              # Books management
│   │   ├── members.html            # Members management
│   │   ├── borrows.html            # Borrow records
│   │   ├── categories.html         # Categories
│   │   └── fines.html              # Fine management
│   └── assets/
│       ├── css/
│       │   └── instagram-style.css  # Main stylesheet (667 lines)
│       └── js/
│           └── instagram-api.js     # API & UI helpers (293 lines)
```

---

## 🚀 Running the Application

### Prerequisites
- Java 17+ installed
- Maven 3.6+ or use the included Maven wrapper
- Port 8080 available

### Start the Application

**On Windows (PowerShell):**
```powershell
cd c:\Users\Karth\Downloads\springapp\springapp
.\mvnw.cmd spring-boot:run
```

**On macOS/Linux:**
```bash
cd /path/to/springapp
./mvnw spring-boot:run
```

### Access the Application
Open your browser and visit:
```
http://localhost:8080
```

You should see the modern LibraryHub homepage with:
- Welcome section with action cards
- Statistics dashboard
- Recent activity feed
- Navigation to all modules

---

## 🎨 UI Features

### Design Characteristics
✅ **Instagram-Inspired**: Gradient colors, smooth animations, modern spacing  
✅ **Responsive**: Works on desktop, tablet, and mobile  
✅ **Feed-Based**: Books and members displayed as social media posts  
✅ **Interactive**: Modals, alerts, loading spinners, smooth transitions  
✅ **Accessible**: Semantic HTML, good contrast ratios  

### Color Scheme
- **Primary**: #E1306C (Instagram Pink)
- **Secondary**: #405DE6 (Instagram Blue)
- **Background**: #fafafa (Light Gray)
- **Text**: #262626 (Dark Gray)

### Key Components
1. **Navigation Bar** - Sticky header with gradient logo and links
2. **Grid Cards** - Hover animations and smooth transitions
3. **Feed Items** - Social media-style posts with avatars and actions
4. **Forms** - Clean, organized input fields with focus states
5. **Modals** - Centered dialogs for editing and actions
6. **Statistics Cards** - Gradient text values with hover effects

---

## 📊 Functionality Overview

### Books Module
- **View**: Displays all books in a feed-style layout
- **Add**: Create new books with title, author, ISBN, year, pages
- **Edit**: Modify book details via modal form
- **Delete**: Remove books from the library
- **Search**: Real-time filtering by title, author, ISBN

### Members Module
- **View**: Browse all library members with profile info
- **Add**: Create new member accounts
- **Edit**: Update member details
- **Delete**: Remove member records
- **Search**: Filter by name, email, phone

### Other Modules
- **Borrows**: Track book borrowing and return dates
- **Categories**: Organize books by genre/type
- **Fines**: Manage late fees and payments

---

## 🔧 API Integration

### REST Endpoints

```javascript
// Books API
GET    /api/books              // List all books
POST   /api/books              // Create book
PUT    /api/books/{id}         // Update book
DELETE /api/books/{id}         // Delete book

// Members API
GET    /api/members            // List all members
POST   /api/members            // Create member
PUT    /api/members/{id}       // Update member
DELETE /api/members/{id}       // Delete member

// Borrows API
GET    /api/borrows            // List all borrows
POST   /api/borrows            // Create borrow record
PUT    /api/borrows/{id}       // Update borrow
DELETE /api/borrows/{id}       // Delete borrow

// Categories API
GET    /api/categories         // List categories
POST   /api/categories         // Create category
PUT    /api/categories/{id}    // Update category
DELETE /api/categories/{id}    // Delete category

// Fines API
GET    /api/fines              // List fines
POST   /api/fines              // Create fine
PUT    /api/fines/{id}         // Update fine
DELETE /api/fines/{id}         // Delete fine
```

---

## 💻 Available JavaScript Functions

### API Client
```javascript
// Make API calls with automatic error handling
apiCall(method, endpoint, data)

Example:
const books = await apiCall('GET', '/books');
const newBook = await apiCall('POST', '/books', { title: "...", author: "..." });
```

### UI Utilities
```javascript
// Display alerts
showAlert(message, type)           // type: 'info', 'success', 'danger', 'warning'

// Modal management
showModal(modalId)
hideModal(modalId)

// Loading indicators
showLoader()                        // Shows spinner
hideLoader()

// Form handling
clearForm(formId)                   // Reset all inputs
```

### Data Formatting
```javascript
formatDate(dateString)              // "Jan 23, 2026"
formatTimeAgo(dateString)           // "2 hours ago"
```

### Search & Filter
```javascript
filterItems(items, query)           // Search across multiple fields
loadItemsIntoFeed(items, feedId, type)  // Render items as feed
```

---

## 🎯 Customization Guide

### Changing Theme Colors

Edit `src/main/resources/static/css/instagram-style.css`:

```css
:root {
    --ig-primary: #E1306C;          /* Change this */
    --ig-secondary: #405DE6;        /* And this */
    --ig-bg: #fafafa;               /* Background */
    --ig-text: #262626;             /* Text color */
}
```

### Adding a New Page

1. Create HTML in `src/main/resources/templates/newpage.html`
2. Include stylesheets and scripts:
```html
<link rel="stylesheet" href="css/instagram-style.css">
<script src="js/instagram-api.js"></script>
```

3. Add navigation link in navbar:
```html
<li><a href="newpage.html">📄 New Page</a></li>
```

### Customizing Fonts

Update the Google Fonts import in the CSS:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap');
```

---

## 🐛 Troubleshooting

### Application Won't Start
1. Check Java version: `java -version`
2. Ensure port 8080 is available
3. Check logs for database connection errors

### Whitelabel Error Page
- Make sure `HomeController.java` exists
- Verify `application.properties` has correct settings
- Clear browser cache and try again

### CSS/JS Not Loading
- Check browser console for 404 errors
- Verify files exist in `src/main/resources/static/`
- Try hard refresh (Ctrl+Shift+R)

### API Calls Failing
- Ensure backend is running on port 8080
- Check browser console for CORS errors
- Verify API endpoints are correct in `instagram-api.js`

---

## 📈 Performance Tips

1. **Images**: Currently using emojis, consider adding book cover images
2. **Caching**: Static resources are cached for 1 year
3. **Database**: Using H2 in-memory, upgrade to PostgreSQL for production
4. **Minification**: Minify CSS and JS for production

---

## 🔐 Security Notes

⚠️ **For Development Only**
- H2 database with no persistence
- CORS not configured for production
- No authentication/authorization

**For Production**:
- Add Spring Security for authentication
- Configure CORS properly
- Use persistent database (PostgreSQL/MySQL)
- Add HTTPS
- Implement input validation and sanitization

---

## 📚 File Sizes

| File | Size | Lines |
|------|------|-------|
| instagram-style.css | ~30KB | 667 |
| instagram-api.js | ~11KB | 293 |
| index.html | ~8KB | 184 |
| books.html | ~10KB | 200+ |
| members.html | ~10KB | 200+ |

---

## 🎓 Key Technologies

- **Backend**: Spring Boot 4.0.2
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: H2 (in-memory), JPA/Hibernate
- **Build Tool**: Maven
- **Server**: Apache Tomcat 11.0.15
- **Java Version**: 17+

---

## 📞 Support

For issues or questions:
1. Check the console/logs for error messages
2. Verify all files are in correct locations
3. Restart the application
4. Clear browser cache

---

## ✨ What's Included

✅ Complete Instagram-inspired UI  
✅ Responsive design (desktop, tablet, mobile)  
✅ Feed-based interface for items  
✅ Search and filter functionality  
✅ Smooth animations and transitions  
✅ Modal dialogs for editing  
✅ Loading spinners and alerts  
✅ Statistics dashboard  
✅ REST API integration  
✅ No external dependencies (pure JavaScript)  

---

## 🎉 You're All Set!

Your LibraryHub application is ready to manage your library in style. Start by accessing `http://localhost:8080` and explore all the features!

Happy organizing! 📚✨
