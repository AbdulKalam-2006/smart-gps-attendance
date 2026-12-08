# STAR ATTENDANCE

**GPS-Based Employee Attendance Management System**

**Organization:** Star Associated Group of Companies  
**Repository:** `smart-gps-attendance`  
**Development Phase:** Phase 1 – Functional Prototype  
**Platform:** Web Application  
**Storage:** Browser LocalStorage

---

## 1. Project Overview

**STAR ATTENDANCE** is a GPS and geofencing-based employee attendance management system developed for **Star Associated Group of Companies**.

The system is designed to simplify and modernize employee attendance management by replacing traditional manual attendance registers and biometric attendance machines with a browser-based GPS verification system.

It uses the browser's Geolocation API, Haversine distance calculation, GPS accuracy validation, and interactive geofencing to verify whether employees are within the authorized office premises before allowing attendance registration.

The application provides separate interfaces for administrators and staff, with employee management, attendance tracking, office location configuration, attendance rules, dashboards, and report generation.

### Development Approach

The project is currently developed as **Phase 1 – Standalone Functional Prototype**.

- No SQL database or external backend connectivity.
- Data is stored locally using browser LocalStorage.
- Designed to evaluate system functionality and user experience.
- Supports local data backup and restoration.
- Future phases may introduce backend connectivity, centralized database storage, and a portable application.

---

## 2. System Architecture

The following diagram illustrates the overall system architecture.

```mermaid
flowchart TB
    A["STAR ATTENDANCE"]

    subgraph UI["User Interface - React + Vite"]
        B["Login Module"]
        C["Admin Panel"]
        D["Staff Panel"]
    end

    subgraph CORE["Core Functional Modules"]
        E["GPS Verification Engine"]
        F["Attendance Rules Engine"]
        G["Report & Export Engine"]
    end

    subgraph SERVICES["Browser Services"]
        H["Geolocation API"]
        I["Leaflet + OpenStreetMap"]
    end

    subgraph STORAGE["Local Data Management"]
        J[("Browser LocalStorage")]
        K["JSON Backup & Restore"]
    end

    A --> B
    B --> C
    B --> D

    C --> F
    C --> G
    C --> I
    C --> J
    C --> K

    D --> E
    D --> F

    E --> H
    E --> J
    F --> J
    G --> J
    K <--> J
```

---

## 3. GPS Attendance & Geofencing Workflow

The system verifies employee location before accepting check-in and check-out requests.

```mermaid
flowchart TD
    A(["Staff Initiates Check-In / Check-Out"])
    B["Request Browser Location"]
    C{"Location Permission Granted?"}
    D{"GPS Location Available?"}
    E["Read Latitude, Longitude & Accuracy"]
    F{"GPS Accuracy Within Allowed Limit?"}
    G["Calculate Distance Using Haversine Formula"]
    H{"Within Authorized Geofence?"}
    I{"Valid Attendance Sequence?"}
    J["Check Late Arrival / Early Departure Rules"]
    K["Save Attendance in LocalStorage"]
    L(["Display Confirmation & Update Dashboard"])

    A --> B
    B --> C

    C -- No --> X1["Reject: Location Permission Denied"]
    C -- Yes --> D

    D -- No --> X2["Reject: GPS Location Unavailable"]
    D -- Yes --> E

    E --> F
    F -- No --> X3["Reject: Insufficient GPS Accuracy"]
    F -- Yes --> G

    G --> H
    H -- No --> X4["Reject: Outside Authorized Office Area"]
    H -- Yes --> I

    I -- No --> X5["Reject: Invalid Attendance Sequence"]
    I -- Yes --> J

    J --> K
    K --> L
```

---

## 4. Key Features

### 4.1 Administrator Panel

- **Secure Authentication:** Administrator login with a minimum password length of 8 characters.
- **Dashboard Overview:** Displays employee statistics, present and absent counts, currently working staff, late arrivals, early departures, check-in/check-out information, and working hours.
- **Employee Management:** Add, edit, activate, deactivate, and delete employee records.
- **Employee Credentials:** Automatically generate unique employee IDs, assign staff passwords with a minimum length of 4 characters, and reset passwords.
- **Profile Management:** Upload and manage employee profile photos.
- **Attendance Management:** View, search, and filter employee attendance records.
- **Office Location Management:** Configure office latitude, longitude, and attendance geofence radius.
- **Interactive Map:** Select office coordinates using Leaflet and OpenStreetMap.
- **GPS Accuracy Configuration:** Set the maximum permitted GPS accuracy.
- **Attendance Rules:** Configure office working hours, late arrival thresholds, early departure thresholds, and minimum working hours.
- **Reports & Exports:** Generate Daily, Monthly/All, Late Arrival, Absentee, and Working Hours reports.
- **Data Management:** Export and import JSON backups and reset local application data.

### 4.2 Staff Panel

- **Staff Authentication:** Login using employee ID/email and password.
- **Password Validation:** Minimum password length of 4 characters.
- **Staff Dashboard:** Displays a live clock, employee information, and today's attendance status.
- **GPS Check-In:** Verify the employee's current location before check-in.
- **GPS Check-Out:** Verify the employee's location before check-out.
- **Geofence Validation:** Prevent attendance registration outside the authorized office area.
- **GPS Accuracy Validation:** Reject inaccurate location readings according to configured rules.
- **Attendance History:** View personal attendance records.
- **Working Hours:** Display check-in time, check-out time, and calculated working duration.
- **Location Information:** Display GPS verification status and distance from the office.

---

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Programming Language | JavaScript |
| UI Styling | CSS |
| GPS Tracking | Browser Geolocation API |
| Distance Calculation | Haversine Formula |
| Interactive Maps | Leaflet |
| Map Data | OpenStreetMap |
| Local Storage | Browser LocalStorage |
| Data Backup | JSON |
| Report Export | CSV, Excel (.xlsx), PDF |
| Development Environment | Visual Studio Code |
| Version Control | Git & GitHub |

---

## 6. Project Structure

```text
smart-gps-attendance/
│
├── index.html
├── package.json
├── vite.config.js
├── README.md
│
└── src/
    │
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    │
    ├── components/
    │   └── Login.jsx
    │
    ├── pages/
    │   │
    │   ├── admin/
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminSettings.jsx
    │   │   ├── AttendanceManagement.jsx
    │   │   ├── AttendanceRules.jsx
    │   │   ├── EmployeeManagement.jsx
    │   │   ├── OfficeLocation.jsx
    │   │   └── Reports.jsx
    │   │
    │   └── staff/
    │       ├── StaffDashboard.jsx
    │       └── StaffProfile.jsx
    │
    └── utils/
        ├── exports.js
        ├── gps.js
        └── storage.js
```

---

## 7. Installation & Execution (Windows)

### Prerequisites

Install the following software before running the project:

- Node.js (LTS version recommended)
- npm (included with Node.js)
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/AbdulKalam-2006/smart-gps-attendance.git
```

### Step 2: Navigate to the Project Folder

```bash
cd smart-gps-attendance
```

### Step 3: Install Dependencies

```bash
npm install
```

If PowerShell blocks script execution, use:

```bash
npm.cmd install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local URL displayed in the terminal.

Typically:

```text
http://localhost:5173
```

**Important:** Browser GPS functionality requires location permission. Geolocation works on localhost or a secure HTTPS connection.

---

## 8. Default Login Credentials

### Administrator

| Field | Credentials |
|---|---|
| Username | `admin` |
| Password | `admin1234` |
| Minimum Password Length | 8 Characters |

### Staff

| Field | Credentials |
|---|---|
| Employee ID | `EMP001` |
| Password | `1234` |
| Minimum Password Length | 4 Characters |

Additional staff accounts can be created through the Employee Management section.

**Note:** These are prototype credentials. Change default credentials before any real-world deployment.

---

## 9. Data Storage & Security

STAR ATTENDANCE currently uses browser-based LocalStorage for standalone functional testing.

- Employee information is stored locally.
- Attendance records are stored locally.
- Application settings are stored locally.
- Login credentials are handled within the standalone application.
- JSON backup and restoration are provided for local data management.

**Current Limitations:**

- No centralized SQL database.
- No backend server connectivity.
- Data is browser-specific and is not automatically synchronized between devices.
- Clearing browser storage may result in data loss.
- LocalStorage is not suitable for production-grade secure credential storage.

This version is intended for functional evaluation and testing, not as a production-ready enterprise attendance system.

---

## 10. Future Development – Phase 2

The next development phase will focus on converting the standalone prototype into a complete attendance management application.

Planned enhancements:

1. Backend development and API integration.
2. Centralized SQL database connectivity.
3. Secure password hashing and authentication.
4. Centralized employee and attendance data management.
5. Multi-device synchronization.
6. Portable desktop application.
7. Improved data security and access control.
8. Automated database backup and recovery.

---

## 11. Project Objective

The primary objective of STAR ATTENDANCE is to develop a reliable, user-friendly, and GPS-based employee attendance management solution that reduces manual attendance work, improves attendance monitoring, and provides administrators with better control over employee attendance records.

---

## 12. License

This project is developed for **Star Associated Group of Companies**.

All rights reserved.

Unauthorized copying, redistribution, or commercial use is not permitted without permission from the project owner.

---

**Developed by:** Abdul Kalam N.  
**Project:** STAR ATTENDANCE  
**Organization:** Star Associated Group of Companies

**GitHub Repository:**  
https://github.com/AbdulKalam-2006/smart-gps-attendance
