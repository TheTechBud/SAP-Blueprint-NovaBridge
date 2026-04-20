# SAP S/4HANA Enterprise Blueprint — NovaBridge Technologies

> **KIIT SAP Industry Elective Capstone Project 2026**
> Module: SAP Business Data Cloud (Certified)

---

## 📋 Project Overview

This project is a Flask-based web application that visualises the complete **SAP S/4HANA Enterprise Blueprint** for a fictitious company — **NovaBridge Technologies Pvt. Ltd.** — a mid-sized Indian IT services firm headquartered in Bengaluru.

The blueprint covers the full organisational structure design and SPRO customisation steps across three core SAP modules:

| Module | Full Name | Sub-Organisations |
|--------|-----------|-------------------|
| **FI** | Financial Accounting | Company, Company Code, CoA, Fiscal Year, Credit Control, Business Areas |
| **MM** | Materials Management | Plant, Storage Location, Warehouse, Purchasing Org, Purchasing Groups |
| **SD** | Sales & Distribution | Sales Org, Distribution Channel, Division, Sales Area, Sales Office, Sales Group |

---

## 🚀 How to Run Locally

### Prerequisites
- Python 3.9 or higher
- pip

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/SAP-Blueprint-NovaBridge.git
cd SAP-Blueprint-NovaBridge

# 2. (Optional) Create a virtual environment
python -m venv venv
source venv/bin/activate        # Linux/Mac
venv\Scripts\activate           # Windows

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run the application
python app.py

# 5. Open browser at:
#    http://localhost:5000
```

---

## 🗂️ Project Structure

```
SAP-Blueprint-NovaBridge/
├── app.py                          # Flask application (routes + API)
├── requirements.txt                # Python dependencies
├── README.md
│
├── data/
│   ├── org_structure.json          # Company, FI/MM/SD org objects
│   ├── spro_steps.json             # All SPRO configuration steps
│   └── kpi_data.json               # Analytics / BDC dashboard data
│
├── static/
│   ├── css/style.css               # SAP-themed stylesheet
│   └── js/main.js                  # Chart.js helpers + UI interactions
│
└── templates/
    ├── base.html                   # Layout: topbar + sidebar + navigation
    ├── index.html                  # Dashboard — KPI tiles + charts
    ├── org_structure.html          # Full enterprise hierarchy table
    ├── fi.html                     # FI module — company codes, CoA, SPRO
    ├── mm.html                     # MM module — plants, storage, purchasing
    ├── sd.html                     # SD module — sales org, areas, offices
    ├── spro.html                   # SPRO tracker — all 20 config steps
    ├── master_data.html            # Master data reference guide
    └── analytics.html             # SAP BDC analytics dashboard
```

---

## 🔧 Features

- **📊 Dashboard** — Real-time KPI tiles (Revenue, DSO, Blocked Invoices, PO Cycle Time) with animated counters and Chart.js visualisations
- **🏢 Enterprise Structure Viewer** — Full hierarchy from Group Company → Company Code → Plant → Storage Location → Sales Area
- **💼 FI Module Page** — Company codes NB01/NB02, Chart of Accounts NBCA, 6 account groups, fiscal year variant V3, credit control
- **📦 MM Module Page** — Plants NB10/NB20, 4 storage locations, 2 warehouses, purchasing org NBPO, 3 purchasing groups
- **🛒 SD Module Page** — Sales org NBSO, 2 distribution channels, 2 divisions, 4 sales areas, 4 city offices, 5 sales groups
- **⚙️ SPRO Tracker** — All 20 customisation steps (6 FI + 7 MM + 7 SD) with IMG menu paths, T-codes, sub-steps, and expected outputs; filterable by module
- **🗃️ Master Data Reference** — All core master data objects with create/change T-codes, key fields, and sample values
- **📈 BDC Analytics** — Monthly revenue trend, vendor performance scorecard, customer credit utilisation, inventory analytics, spend by category

---

## 🌐 API Endpoints

The app also exposes JSON REST endpoints for data access:

| Endpoint | Description |
|----------|-------------|
| `GET /api/org` | Full organisational structure (JSON) |
| `GET /api/kpi` | All KPI and analytics data (JSON) |
| `GET /api/spro` | All SPRO steps by module (JSON) |
| `GET /api/revenue-chart` | Monthly revenue data for charting |
| `GET /api/spend-chart` | Procurement spend by category |

---

## 🏢 Fictitious Company — NovaBridge Technologies Pvt. Ltd.

| Attribute | Value |
|-----------|-------|
| Industry | IT Services, Software Products, Digital Consulting |
| Headquarters | Bengaluru, Karnataka |
| Regional Offices | Mumbai, Hyderabad, Delhi NCR |
| SAP System ID | NBT (Production) |
| Company Code(s) | NB01 (Bengaluru), NB02 (Mumbai) |
| Fiscal Year | April 1 – March 31 (Indian FY) |
| Currency | INR |
| Employees (Fictitious) | ~3,200 + 800 contractors |

> ⚠️ All company names, financial figures, vendor names, and SAP IDs are entirely fictitious and used only for academic demonstration.

---

## 🎓 Academic Context

- **Institution:** KIIT Deemed to be University, Bhubaneswar
- **Elective:** SAP Industry Elective
- **Certification:** SAP Business Data Cloud (Certified — C_BCBDC)
- **Submission:** April 21, 2026
- **Skills Demonstrated:** Analytics · Database Management · Data Storytelling (SAP BDC)

---

## 📚 Technology Stack

| Layer | Technology |
|-------|------------|
| Backend | Python 3.x + Flask |
| Frontend | HTML5, CSS3, Jinja2 Templates |
| Charts | Chart.js 4.4.0 (CDN) |
| Data | JSON flat-file data store |
| Styling | Custom SAP-themed CSS |
