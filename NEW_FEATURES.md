# College Complaint System - New Features Documentation

## 🎯 Features Implemented

### 1. **Persistent Session (30-day Remember Me)**
**Problem Solved:** ❌ Students had to login repeatedly

**Solution:** 🟢 Automatic session management for 30 days
- Token stored in localStorage with expiry time
- Auto-logout when token expires
- Activity-based session extension (token refreshes on user activity)
- No repeated login needed!

**Files:**
- [lib/persistentSession.ts](lib/persistentSession.ts) - Session management utilities
- [lib/useAuth.ts](lib/useAuth.ts) - React hook for persistent auth
- Updated [app/login/page.tsx](app/login/page.tsx) & [app/signup/page.tsx](app/signup/page.tsx) to use persistent sessions

**How it works:**
```typescript
// Automatically saves token for 30 days on login
saveToken(token, userData);

// Extends token on user activity
extendTokenExpiry();

// Check if still authenticated
const isAuth = isAuthenticated(); // true for 30 days if active
```

---

### 2. **Heatmap Dashboard 🔥**
**Purpose:** Visual representation of complaint hotspots and statistics

**Components:**
- **Summary Statistics:**
  - Total complaints
  - Resolved complaints
  - Open complaints
  - Urgent complaints
  - Resolution rate %

- **Category Heatmap:** Color-coded visualization
  - 🔴 Red (30%+) = High volume
  - 🟡 Yellow (15-30%) = Medium volume
  - 🟢 Green (<15%) = Low volume

- **Location Hotspots:** Geographic distribution
  - Bar chart showing complaint density by location
  - Helps identify problem areas on campus

- **Status & Priority Distribution:** Pie charts
  - Visual breakdown of complaint statuses
  - Priority level distribution

- **Time Series Graph:** Last 7 days trends
  - Track complaint volume over time

**Files:**
- [components/HeatmapDashboard.tsx](components/HeatmapDashboard.tsx) - UI Component
- [app/api/heatmap/route.ts](app/api/heatmap/route.ts) - Aggregation API

---

### 3. **Feedback & Rating System ⭐**
**Purpose:** Evaluate complaint resolution quality

**Features:**
- 5-star rating system
- Optional comment (max 500 characters)
- "Would recommend" checkbox
- Prevents duplicate feedback per complaint

**Files:**
- [lib/models/feedback.ts](lib/models/feedback.ts) - Feedback schema
- [components/FeedbackForm.tsx](components/FeedbackForm.tsx) - UI Component
- [app/api/feedback/route.ts](app/api/feedback/route.ts) - API endpoints

**Usage:**
```typescript
// POST - Submit feedback
await fetch('/api/feedback', {
  method: 'POST',
  body: JSON.stringify({
    complaintId: '123',
    userId: 'user_id',
    rating: 5,
    comment: 'Great resolution!',
    wouldRecommend: true
  })
});

// GET - Fetch feedback for a complaint
await fetch('/api/feedback?complaintId=123');
```

---

### 4. **Smart Notifications System 🔔**
**Purpose:** Multi-channel notifications for complaint updates

**Channels:**
- 📧 Email notifications
- 📱 SMS notifications  
- 🔔 In-app notifications

**Notification Types:**
- `complaint-update` - Complaint status changed
- `resolution-status` - Resolution update
- `emergency` - Emergency alerts
- `other` - General notifications

**Features:**
- Notification panel in navbar
- Unread count badge
- Mark as read functionality
- Automatic polling every 30 seconds

**Files:**
- [lib/models/notification.ts](lib/models/notification.ts) - Notification schema
- [components/NotificationsPanel.tsx](components/NotificationsPanel.tsx) - UI Component
- [app/api/notifications/route.ts](app/api/notifications/route.ts) - API endpoints

**User Preferences:**
- Each student can customize notification channels
- Toggle email, SMS, or in-app notifications
- Stored in user profile

---

### 5. **Emergency Button System 🚨**
**Problem:** No quick way for students to report urgent situations

**Solution:** One-click emergency reporting for:
- 👤 Harassment incidents
- 🏥 Medical emergencies
- 🚨 Safety issues
- ⚠️ Other emergencies

**Features:**
- Red SOS button (fixed bottom-right)
- Animated pulse to draw attention
- Modal form with emergency type selection
- Location input
- Severity level
- Immediate notification to staff

**Files:**
- [lib/models/emergency.ts](lib/models/emergency.ts) - Emergency schema
- [components/EmergencyButton.tsx](components/EmergencyButton.tsx) - UI Component
- [app/api/emergency/route.ts](app/api/emergency/route.ts) - API endpoints

**Emergency Response:**
```typescript
// Submit emergency report
await fetch('/api/emergency', {
  method: 'POST',
  body: JSON.stringify({
    userId: 'user_id',
    type: 'harassment', // 'harassment', 'medical', 'safety', 'other'
    description: 'Need immediate help',
    location: 'Block A, Ground Floor',
    severity: 'high' // 'low', 'medium', 'high', 'critical'
  })
});

// Staff can update emergency status
// PUT /api/emergency/:id with { status: 'acknowledged', contactedStaff: 'Staff Name' }
```

---

### 6. **Database Model Updates 📊**

#### User Model Enhanced:
```typescript
{
  phone?: string;  // For SMS notifications
  notificationPreferences: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    inAppNotifications: boolean;
  };
  emergencyContacts?: [{
    name: string;
    phone: string;
    relation: string;
  }];
}
```

#### Complaint Model Enhanced:
```typescript
{
  location?: string;      // For heatmap
  department?: string;    // For categorization
  resolutionDate?: Date;  // Track resolution time
}
```

#### New Models:
- **Feedback** - Ratings and reviews
- **Notification** - Multi-channel notifications
- **Emergency** - Emergency incident tracking

---

## 🚀 Quick Start

### 1. **Login/Register (No repeated login!)**
```
Student -> Signup -> Dashboard (auto-logged in)
Session stays valid for 30 days if you're active
```

### 2. **File a Complaint**
- Click "+ New Complaint"
- Include location (for heatmap)
- Submit

### 3. **Emergency? 🚨**
- Click red SOS button (bottom-right)
- Select emergency type
- Describe situation & location
- Staff gets immediate notification

### 4. **Check Dashboard**
- **My Complaints Tab:** View all your complaints
- **Dashboard Heatmap Tab:** See campus-wide complaint patterns
- **Notifications:** Check bell icon for updates

### 5. **Provide Feedback**
- When complaint is resolved
- Rate (1-5 stars)
- Leave comment
- Help us improve!

---

## 📱 API Endpoints

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback?complaintId=xxx` - Get complaint feedback

### Emergency
- `POST /api/emergency` - Report emergency
- `GET /api/emergency?userId=xxx` - Get user emergencies
- `PATCH /api/emergency` - Update emergency status

### Notifications
- `POST /api/notifications` - Create notification
- `GET /api/notifications?userId=xxx` - Get notifications
- `PATCH /api/notifications` - Mark as read

### Heatmap
- `GET /api/heatmap` - Get dashboard data

---

## 🔐 Security Features

✅ Persistent session with expiry
✅ Token-based authentication
✅ User preference privacy
✅ Activity-based session extension
✅ Automatic logout on inactivity

---

## 📞 Support

For any issues or feature requests, contact the admin panel or submit a complaint!

**Last Updated:** May 2026
