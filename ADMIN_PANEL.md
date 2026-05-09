# Admin Panel Documentation

## Overview

The Admin Panel is a comprehensive complaint management system that allows administrators to:
- Login/Signup with secure authentication
- View all complaints submitted by students
- Filter complaints by status, priority, and category
- Manage complaints (update status, priority, delete)
- View detailed complaint information
- Analytics dashboard with key metrics

## Quick Start

### 1. Access Admin Panel

Navigate to the admin login page:
```
http://localhost:3000/admin/login
```

### 2. Create Admin Account (First Time Setup)

If you don't have an admin account yet:
1. Click "Sign up here" on the login page
2. Fill in your details:
   - Full Name: Your name
   - Username: Your unique admin username
   - Email: Your email address
   - Password: Strong password (min 6 characters)
   - Confirm Password: Confirm your password

### 3. Demo Account

For testing purposes, you can create a demo account via the seed endpoint:
```
POST http://localhost:3000/api/admin/seed
```

Demo Credentials:
- **Username**: `admin`
- **Password**: `admin123`

## Features

### Dashboard Overview

The admin dashboard displays:
- **Total Complaints**: Total count of all complaints
- **Open Complaints**: Count of open complaints
- **Urgent Priority**: Count of urgent complaints
- **Resolved**: Count of resolved complaints

### Complaint Management

#### View Complaints

All complaints are displayed in a sortable, filterable table with:
- Complaint title
- Student name and email
- Category
- Current status (badge)
- Priority level (badge)
- Date created

#### Filter Complaints

Filter complaints by:
- **Status**: open, pending, in-progress, resolved, closed
- **Priority**: low, medium, high, urgent
- **Category**: academic, infrastructure, faculty, fees, canteen, hostel, facilities, other

#### View Details

Click the "View" button to expand a complaint and see:
- Full description
- Complaint ID
- Creation and update timestamps

#### Update Complaint

1. Click the "Edit" button on a complaint
2. Modify the status and/or priority
3. Click "Save Changes" to update

Available statuses:
- **Open**: New complaint, not yet reviewed
- **Pending**: Under review
- **In Progress**: Being actively resolved
- **Resolved**: Issue has been resolved
- **Closed**: Complaint is closed

Available priorities:
- **Low**: Not urgent
- **Medium**: Standard priority
- **High**: Requires attention
- **Urgent**: Critical, requires immediate attention

#### Delete Complaint

Click the "Delete" button to permanently remove a complaint. You'll be asked to confirm before deletion.

### Pagination

Navigate through complaint pages using:
- Previous/Next buttons
- Direct page number buttons
- Page indicator showing current position

## API Endpoints

### Authentication

#### Sign Up
```
POST /api/admin/signup
Content-Type: application/json

{
  "username": "admin_user",
  "email": "admin@college.edu",
  "password": "password123",
  "confirmPassword": "password123",
  "fullName": "Admin Name"
}
```

#### Login
```
POST /api/admin/login
Content-Type: application/json

{
  "username": "admin_user",
  "password": "password123"
}
```

#### Logout
```
POST /api/admin/logout
```

### Complaint Management

#### Get All Complaints
```
GET /api/admin/complaints?page=1&limit=10&status=open&priority=urgent&category=academic
```

Query Parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by status
- `priority`: Filter by priority
- `category`: Filter by category

#### Get Single Complaint
```
GET /api/admin/complaints/{complaintId}
```

#### Update Complaint
```
PUT /api/admin/complaints/{complaintId}
Content-Type: application/json

{
  "status": "in-progress",
  "priority": "high"
}
```

#### Delete Complaint
```
DELETE /api/admin/complaints/{complaintId}
```

## Authentication & Security

- Admin accounts use bcrypt password hashing
- JWT tokens are used for session management
- Tokens are stored in secure HTTP-only cookies
- Token expiry: 24 hours
- All admin endpoints require authentication

## User Roles

The admin system supports three role levels:

1. **Super Admin**: Full access to all features
2. **Admin**: Standard admin access (view, manage, edit, delete complaints)
3. **Moderator**: Limited access (view and manage complaints)

## Permissions

Available permissions:
- `view_complaints`: View all complaints
- `manage_complaints`: Manage complaint status
- `edit_complaints`: Edit complaint details
- `delete_complaints`: Delete complaints
- `view_analytics`: View analytics dashboard
- `manage_admins`: Manage other admin accounts

## Best Practices

1. **Regular Monitoring**: Check the dashboard regularly for new complaints
2. **Timely Updates**: Keep complaint status updated to reflect current progress
3. **Priority Management**: Assign appropriate priority levels to urgent issues
4. **Documentation**: Use the descriptions to provide context on resolutions
5. **Security**: Never share admin credentials

## Troubleshooting

### "Invalid credentials" error
- Ensure username and password are correct
- Check if the admin account is active

### "Unauthorized" error
- Admin token may have expired
- Try logging out and logging back in
- Clear browser cookies if issues persist

### Changes not saving
- Ensure you're connected to the internet
- Check browser console for detailed error messages
- Verify your admin permissions

## Support

For issues or feature requests, contact the development team or check the project documentation.
