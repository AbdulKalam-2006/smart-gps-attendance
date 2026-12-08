Copy and paste the entire block below into your `README.md` file (or directly into GitHub's `README.md` editor):

```markdown
# STAR ATTENDANCE

**Organization:** Star Associated Group of Companies  
**Repository:** `smart-gps-attendance`

## Overview
**STAR ATTENDANCE** is a hardware-free, GPS and geofence-based employee attendance management web application built for **Star Associated Group of Companies**. It replaces traditional biometric attendance machines with browser-based Geolocation API verification, Haversine distance calculation, accuracy threshold checks, and interactive Leaflet/OpenStreetMap geofencing, backed by client-side `LocalStorage` persistence and CSV, Excel (`.xlsx`), and PDF exports.

---

## System Architecture Graph

```mermaid
graph TB
    subgraph Client["Browser Client (React + Vite)"]
        UI["Role-Based UI"]
        Login["Login Module"]
        Admin["Admin Panel"]
        Staff["Staff Panel"]
    end

    subgraph Core["Core Engines"]
        GPS["GPS & Haversine Engine (gps.js)"]
        Rules["Attendance Rules Engine"]
        Exports["Report Exporter (exports.js)"]
    end

    subgraph Storage["Local Persistence"]
        LS[("Browser LocalStorage")]
        JSON["JSON Backup / Restore"]
    end

    subgraph External["Browser & Map APIs"]
        GeoAPI["Navigator Geolocation API"]
        OSM["Leaflet + OpenStreetMap"]
    end

    UI --> Login
    Login -->|Admin| Admin
    Login -->|Staff| Staff

    Admin --> OSM
    Admin --> Exports
    Admin --> LS
    Admin --> JSON

    Staff --> GPS
    Staff --> Rules
    GPS --> GeoAPI
    GPS --> LS
    Rules --> LS

```

---

## GPS Attendance & Geofencing Flowchart

```mermaid
flowchart TD
    A([Staff Presses CHECK IN / CHECK OUT]) --> B[Request Browser Geolocation]
    B --> C{Location Permission Granted?}
    C -- No --> E1[Reject: Location permission denied]
    C -- Yes --> D{GPS Signal Available?}
    D -- No --> E2[Reject: GPS signal unavailable]
    D -- Yes --> F[Read Latitude, Longitude & Accuracy]
    F --> G{Accuracy <= Max Allowed Metres?}
    G -- No --> E3[Reject: GPS accuracy insufficient]
    G -- Yes --> H[Calculate Haversine Distance to Office]
    H --> I{Distance <= Geofence Radius?}
    I -- No --> E4[Reject: Outside authorized office area]
    I -- Yes --> J{Valid Attendance Sequence?}
    J -- No --> E5[Reject: Duplicate Check-In or Missing Check-In]
    J -- Yes --> K[Evaluate Late Arrival / Early Departure]
    K --> L[Save Timestamp & GPS Metrics to LocalStorage]
    L --> M([Display Confirmation & Update Dashboard])

```

---

## Key Features

### Admin Panel

* **Authentication:** Role-based login with minimum 8-character password validation, session handling, and logout.
* **Dashboard Overview:** Live-calculated metrics from `LocalStorage` (total active employees, present/absent counts, currently working staff, late arrivals, early departures, today's check-ins/check-outs, and total working hours).
* **Employee Management:** Add, edit, activate/deactivate, and delete employees; auto-generate unique employee IDs; upload profile photos; assign staff credentials (minimum 4-character password); and reset passwords.
* **Attendance Management:** Searchable, filterable attendance table by employee, date, and status (late arrivals, early departures, missing check-outs), showing working duration and GPS verification metrics.
* **Office Location & Geofencing:** Set office latitude and longitude, detect current GPS coordinates, pick points on an interactive Leaflet/OpenStreetMap view, and configure attendance radius (in metres) and maximum allowed GPS accuracy (in metres).
* **Attendance Rules:** Configure office start/end times, late arrival and early departure thresholds, and minimum working hours.
* **Reports & Exports:** Generate and export Daily, Monthly/All, Late Arrival, Absentee, and Working Hours reports in CSV, Excel (`.xlsx`), and PDF formats.
* **Admin Settings & Data Tools:** Update admin password, export/import JSON backups, and reset local data.

### Staff Panel

* **Authentication:** Employee ID/email and password login (minimum 4 characters) for active staff accounts.
* **Staff Dashboard:** Live clock, employee profile summary, today's attendance status, check-in/check-out timestamps, working hours, GPS verification status, and distance from the office.
* **GPS Check-In & Check-Out:** High-accuracy browser geolocation check enforcing accuracy limits, geofence radius, and valid check-in/check-out sequences, with retry support.
* **Employee Profile & History:** View personal employee details and personal attendance history.

---

## Project Structure

```text
smart-gps-attendance/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   └── Login.jsx
    ├── pages/
    │   ├── admin/
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminSettings.jsx
    │   │   ├── AttendanceManagement.jsx
    │   │   ├── AttendanceRules.jsx
    │   │   ├── EmployeeManagement.jsx
    │   │   ├── OfficeLocation.jsx
    │   │   └── Reports.jsx
    │   └── staff/
    │       ├── StaffDashboard.jsx
    │       └── StaffProfile.jsx
    └── utils/
        ├── exports.js
        ├── gps.js
        └── storage.js

```

---

## Installation & Execution (Windows)

1. Open **Command Prompt** or **PowerShell** inside the project folder.
2. Install dependencies:
```bash
npm install

```


*(In PowerShell, if script execution is blocked, run `npm.cmd install` or `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`.)*
3. Start the local development server:
```bash
npm run dev

```


4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

> **Note:** Browser Geolocation requires `localhost` or `HTTPS` and explicit location permission in the browser.

---

## Default Credentials

* **Admin:** `admin` / `admin1234` *(minimum 8 characters)*
* **Staff:** `EMP001` / `1234` *(minimum 4 characters; additional staff accounts can be created in Employee Management)*

*Note: All data and credentials in this standalone web build are stored locally in the browser via `LocalStorage` for local evaluation and testing.*

```

After saving `README.md`, push the update to GitHub:

```powershell
git add README.md
git commit -m "Update README with architecture graph and geofencing flowchart"
git push

```