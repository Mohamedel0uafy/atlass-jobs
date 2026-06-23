# Atlass-jobs Workflow Summary

## 🔄 Two-Stage Approval Process

### Stage 1: Staff Review (Content Moderation)
**Role:** Staff Members
**Purpose:** Review and filter content for quality and appropriateness

#### Staff Responsibilities:
1. **Review Content:**
   - CVs (PDF files)
   - Profile photos
   - Video CVs
   - Application details

2. **Check For:**
   - ❌ Offensive images
   - ❌ Inappropriate content
   - ❌ Spam
   - ❌ Fake information
   - ❌ Blank or irrelevant files

3. **Actions:**
   - ✅ **Approve** → Sends to Admin queue (by job category)
   - 🗑️ **Delete** → Permanently removes inappropriate content

#### Staff Dashboard:
- CV Review Queue
- Video Review Queue
- Photo Review Queue
- Spam & Flags Management
- Activity Log

---

### Stage 2: Admin Approval (Request Management)
**Role:** Administrators
**Purpose:** Manage approved requests and make final decisions

#### Admin Navigation:
```
┌─────────────────────────────────────┐
│  Admin Dashboard                    │
├─────────────────────────────────────┤
│  • Dashboard (Statistics & KPIs)    │
│  • Candidate Requests               │
│  • Company Requests                 │
└─────────────────────────────────────┘
```

#### Admin Responsibilities:
1. **View Requests:**
   - Only see requests **approved by Staff**
   - Filtered by job category
   - Organized by submission date

2. **Actions Available:**
   - ✅ **Approve Request** → Accept for interview/hiring
   - 🗑️ **Delete Request** → Remove if doesn't meet requirements
   - 📅 **Modify Interview Date** → Reschedule interviews

3. **Additional Functions:**
   - Schedule new interviews
   - View comprehensive statistics
   - Manage staff accounts
   - Manage job categories

---

## 📊 Workflow Diagram

```
┌──────────────┐
│  Candidate   │
│  Submits     │
│  Application │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────┐
│  Status: pending_staff_review    │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│  STAFF REVIEWS                   │
│  • Check CV                      │
│  • Check Photos                  │
│  • Check Videos                  │
│  • Monitor for spam              │
└──────┬───────────────────────────┘
       │
       ├─── ✅ APPROVE ──────────────┐
       │                             │
       └─── 🗑️ DELETE               │
            (Removed from system)    │
                                     ▼
                          ┌──────────────────────┐
                          │  Status:             │
                          │  staff_approved      │
                          │  (By Category)       │
                          └──────┬───────────────┘
                                 │
                                 ▼
                          ┌──────────────────────┐
                          │  ADMIN REVIEWS       │
                          │  • View by category  │
                          │  • Make decision     │
                          └──────┬───────────────┘
                                 │
                                 ├─── ✅ APPROVE ────────┐
                                 │                        │
                                 ├─── 🗑️ DELETE          │
                                 │                        │
                                 └─── 📅 MODIFY DATE      │
                                                          ▼
                                                   ┌──────────────┐
                                                   │  Status:     │
                                                   │  admin_      │
                                                   │  approved    │
                                                   └──────────────┘
```

---

## 🎯 Key Points

### Staff (Content Moderators)
- **First line of defense** against spam and inappropriate content
- **Filter quality** before reaching admin
- **Categorize** by job type
- **Cannot schedule interviews** - only approve/delete

### Admin (Decision Makers)
- **Only see approved content** from staff
- **Make final decisions** on hiring
- **Schedule and modify interviews**
- **Manage the platform** (staff, categories, statistics)

---

## 📋 Status Flow

| Status | Who Sees It | Actions Available |
|--------|-------------|-------------------|
| `pending_staff_review` | Staff | Approve, Delete |
| `staff_approved` | Admin | Approve, Delete, Schedule Interview |
| `admin_approved` | Admin | Modify Interview Date, Delete |
| `deleted` | None | (Removed from system) |

---

## 🔐 Access Control

### Staff Can:
- ✅ View pending applications
- ✅ Review CVs, photos, videos
- ✅ Approve acceptable content
- ✅ Delete inappropriate content
- ❌ Cannot schedule interviews
- ❌ Cannot see admin-approved requests

### Admin Can:
- ✅ View staff-approved requests
- ✅ Approve/delete requests
- ✅ Schedule interviews
- ✅ Modify interview dates
- ✅ Manage staff accounts
- ✅ View all statistics
- ❌ Cannot see pending staff reviews

---

## 📧 Notifications

### When Staff Approves:
- ✉️ Candidate notified: "Your application is under admin review"

### When Admin Approves:
- ✉️ Candidate notified: "Your application has been approved"

### When Interview Scheduled:
- ✉️ Candidate notified: "Interview scheduled for [date]"

### When Interview Modified:
- ✉️ Candidate notified: "Interview rescheduled to [new date]"

### When Deleted:
- ✉️ Candidate notified: "Your application was not accepted" (with reason)

---

## 🎨 UI Components

### Staff Dashboard:
```
┌─────────────────────────────────────┐
│  Staff Dashboard                    │
├─────────────────────────────────────┤
│  📄 CV Queue (15 pending)           │
│  🎥 Video Queue (8 pending)         │
│  📷 Photo Queue (12 pending)        │
│  🚩 Spam & Flags (3 flagged)        │
│  📊 Activity Log                    │
└─────────────────────────────────────┘
```

### Admin Dashboard:
```
┌─────────────────────────────────────┐
│  Admin Dashboard                    │
├─────────────────────────────────────┤
│  📊 Dashboard                       │
│     • Total Applications: 150       │
│     • Pending Review: 25            │
│     • Interviews This Week: 8       │
│                                     │
│  👤 Candidate Requests (25)         │
│     • IT & Tech: 10                 │
│     • Commerce: 8                   │
│     • Engineering: 7                │
│                                     │
│  🏢 Company Requests (5)            │
│     • Pending Approval: 5           │
└─────────────────────────────────────┘
```

---

## 🚀 Implementation Status

- ✅ Database schema defined
- ✅ Models created (User, Application, Interview)
- ✅ Requirements documented
- ⏳ Staff dashboard UI (in progress)
- ⏳ Admin dashboard UI (in progress)
- ⏳ API endpoints (in progress)
- ⏳ Notification system (planned)

---

**This workflow ensures:**
- 🛡️ Quality control through two-stage review
- 🚫 Spam and inappropriate content filtered early
- ⚡ Efficient admin workflow (only see approved content)
- 📊 Clear categorization for better organization
- 🔔 Transparent communication with candidates
