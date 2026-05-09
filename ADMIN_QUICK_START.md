# 🚀 Admin Panel - Quick Access Guide

## 🎯 **START HERE** 👇

### Access Admin Setup Page
```
http://localhost:3000/admin/setup
```

---

## 📍 **All Admin URLs**

| Page | URL | Purpose |
|------|-----|---------|
| **Setup Wizard** | `http://localhost:3000/admin/setup` | Create admin account or login |
| **Admin Login** | `http://localhost:3000/admin/login` | Login to existing account |
| **Admin Signup** | `http://localhost:3000/admin/signup` | Create new admin account |
| **Dashboard** | `http://localhost:3000/admin/dashboard` | Main complaint management |

---

## ⚡ **Quick Setup (3 Steps)**

### Step 1: Go to Setup
```
http://localhost:3000/admin/setup
```

### Step 2: Click "Create Demo Admin"
- Creates instant demo account
- No configuration needed

### Step 3: Login with Demo Credentials
```
Username: admin
Password: admin123
```

---

## 🎮 **Dashboard Features**

Once logged in, you can:

- ✅ View all complaints
- ✅ Filter by status, priority, category
- ✅ View complaint details
- ✅ Update status & priority
- ✅ Delete complaints
- ✅ See analytics
- ✅ Pagination through complaints

---

## 🔑 **Demo Account**

```
Username: admin
Password: admin123
```

*Created automatically via the setup wizard*

---

## 📊 **What You Can Manage**

### Complaint Status
- open
- pending
- in-progress
- resolved
- closed

### Priority Levels
- low
- medium
- high
- urgent

### Categories
- academic
- infrastructure
- faculty
- fees
- canteen
- hostel
- facilities
- other

---

## 🎬 **First Time User Flow**

1. 🏠 Go to home page: `http://localhost:3000`
2. 🔘 Click purple "Admin" button (top right)
3. 📝 Click "Create Demo Admin Account"
4. ✅ See success message
5. 🔐 Auto-redirects to login
6. 📊 Enter: `admin` / `admin123`
7. 🎉 Access dashboard!

---

## 📞 **Need Help?**

### Check Documentation
- `ADMIN_BUILD_SUMMARY.md` - Overview & features
- `ADMIN_SETUP_GUIDE.md` - Detailed walkthrough
- `ADMIN_PANEL.md` - API reference

### Common Issues

**"Invalid credentials"**
- Double-check username/password
- Try clearing browser cache

**"Unauthorized"**
- Token may have expired
- Logout and login again

---

## 🎯 **Key Metrics in Dashboard**

| Card | Shows |
|------|-------|
| Total Complaints | All complaints ever submitted |
| Open Complaints | Not yet addressed |
| Urgent Priority | High-priority items |
| Resolved | Successfully handled |

---

## 🔍 **Filtering Example**

Show only open, urgent academic complaints:
1. Status filter: `open`
2. Priority filter: `urgent`
3. Category filter: `academic`
4. Results update instantly!

---

## ⚙️ **API Access (For Developers)**

### Get All Complaints
```bash
GET /api/admin/complaints?page=1&limit=10
```

### Update Complaint
```bash
PUT /api/admin/complaints/[ID]
{
  "status": "in-progress",
  "priority": "high"
}
```

### Delete Complaint
```bash
DELETE /api/admin/complaints/[ID]
```

---

## 🎊 **You're Ready!**

**👉 Visit: `http://localhost:3000/admin/setup`**

Then:
1. Create demo admin
2. Login
3. Manage complaints
4. That's it!

---

## 📱 **Access Points**

From **Home Page** (`http://localhost:3000`)
- Click purple "Admin" button → Setup page

From **Any Page**
- Direct URL: `http://localhost:3000/admin/setup`

From **Admin Dashboard**
- Click "Logout" to exit
- Click "Dashboard" to return

---

**Everything is ready! Start with the setup page! 🚀**
