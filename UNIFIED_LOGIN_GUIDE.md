# 🎯 Role-Based Unified Login System

## Overview

The system now uses **role-based authentication** with a unified login page. Both students and admins login through the same page at:

```
http://localhost:3000/login
```

Based on their role, they're automatically redirected to:
- **Students** → Student Dashboard
- **Admins** → Admin Dashboard

---

## 🚀 Quick Start

### Step 1: Create Admin User
Go to:
```
http://localhost:3000/admin/setup
```

Click **"Create Admin User"** button to create the admin in the system.

**Created Admin Credentials:**
```
Student ID: ADMIN001
Password: admin123
```

### Step 2: Login as Admin
Go to:
```
http://localhost:3000/login
```

Enter admin credentials:
```
Student ID: ADMIN001
Password: admin123
```

You'll be automatically redirected to:
```
http://localhost:3000/admin/dashboard
```

### Step 3: Manage Complaints
Use the admin dashboard to:
- View all student complaints
- Filter by status, priority, category
- Update complaint status
- Delete complaints
- View analytics

---

## 👤 Login Flow

### For Students
1. Go to `/login`
2. Enter student ID and password
3. Auto-redirects to `/dashboard`

### For Admins
1. Go to `/login`
2. Enter admin student ID (`ADMIN001`) and password
3. Auto-redirects to `/admin/dashboard`

---

## 🔑 API Endpoints

### Create Admin User
```bash
POST /api/auth/seed-admin
```
Creates an admin user with credentials:
- Student ID: `ADMIN001`
- Password: `admin123`
- Role: `admin`

### Student Login
```bash
POST /api/auth/login
{
  "studentId": "BCS2023076",
  "password": "password"
}
```

### Admin Login (Same Endpoint)
```bash
POST /api/auth/login
{
  "studentId": "ADMIN001",
  "password": "admin123"
}
```

---

## 📁 Key Files Modified

1. **`components/Header.tsx`** - Removed separate admin button
2. **`app/api/auth/login.ts`** - Updated to support role-based login
3. **`app/login/page.tsx`** - Updated to redirect based on role
4. **`app/admin/layout.tsx`** - Updated to use unified auth
5. **`app/admin/dashboard/page.tsx`** - Updated to use unified auth
6. **`lib/persistentSession.ts`** - Added `getUser()` function
7. **`components/admin/AdminNavigation.tsx`** - Updated logout function

---

## 🆕 New Files Created

1. **`app/api/auth/seed-admin/route.ts`** - Creates admin user endpoint
2. **`app/admin/setup/page.tsx`** - Updated setup guide page

---

## 🔒 Authentication Features

✅ **Unified Login** - One login page for both roles
✅ **Role-Based Routing** - Automatic redirect based on role
✅ **Secure Tokens** - JWT tokens with role information
✅ **Token Storage** - Stored in localStorage (30-day expiry)
✅ **Password Hashing** - SHA256 hashing for passwords

---

## 📊 User Model Structure

```typescript
{
  name: String,
  email: String,
  studentId: String,
  password: String (hashed),
  role: "student" | "admin" | "staff", // Role field
  phone?: String,
  notificationPreferences: {...},
  emergencyContacts?: [...],
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Testing the System

### Create Admin User
```bash
curl -X POST http://localhost:3000/api/auth/seed-admin
```

### Login as Admin
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "ADMIN001",
    "password": "admin123"
  }'
```

### Login as Student
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "BCS2023076",
    "password": "password"
  }'
```

---

## 🎨 UI Changes

### Header
- ❌ Removed purple "Admin" button
- ✅ Single "Login" button for everyone

### Login Page
- Shows admin credentials hint at the bottom
- Mentions seed endpoint for first-time setup
- Single unified interface for both roles

### Redirection
- Admin users see admin dashboard
- Student users see student dashboard
- All based on the `role` field in the User model

---

## ⚙️ Configuration

### Admin Creation
Admin credentials are hardcoded in `/api/auth/seed-admin/route.ts`:
```javascript
{
  name: "Admin User",
  email: "admin@college.edu",
  studentId: "ADMIN001",
  password: "admin123", // Gets hashed
  role: "admin"
}
```

To use different credentials, modify the seed endpoint.

---

## 🔄 Logout

Both admin and student logout uses the same function:
```javascript
clearAuth(); // Clears token and user data
router.push("/login"); // Redirects to login
```

---

## ✨ Summary

✅ **Simplified** - One login page for all users
✅ **Secure** - Role-based access control
✅ **Efficient** - No separate admin authentication
✅ **Unified** - All users in same collection
✅ **Scalable** - Easy to add more roles

**Ready to use! Start at `/admin/setup` → **

---

## 🔗 Quick Links

- **Admin Setup**: `http://localhost:3000/admin/setup`
- **Login Page**: `http://localhost:3000/login`
- **Admin Dashboard**: `http://localhost:3000/admin/dashboard` (after login)
- **Student Dashboard**: `http://localhost:3000/dashboard` (after login)
- **Home**: `http://localhost:3000`

---

## 📚 Original Documentation

For more details, see:
- `ADMIN_BUILD_SUMMARY.md` - Complete feature list
- `ADMIN_PANEL.md` - API reference
- `ADMIN_QUICK_START.md` - Quick access guide
