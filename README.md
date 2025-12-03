# Cassandra CRUD Interface - Next.js

A complete CRUD application built with **Next.js 14 App Router** and **Apache Cassandra**, featuring a modern UI with dynamic table operations.

## 📁 Project Structure

```
cassandra task/
├── app/
│   ├── api/
│   │   ├── create-table/
│   │   │   └── route.js          # Create table with composite primary key
│   │   ├── insert/
│   │   │   └── route.js          # Insert rows dynamically
│   │   ├── update/
│   │   │   └── route.js          # Update rows by ID + timestamp
│   │   ├── delete/
│   │   │   └── route.js          # Delete rows by composite key
│   │   ├── list/
│   │   │   └── route.js          # Fetch all rows
│   │   └── schema/
│   │       └── route.js          # Get table column names
│   ├── cassandra/
│   │   └── page.jsx              # Main CRUD interface page
│   ├── layout.jsx                # Root layout
│   └── globals.css               # Tailwind styles
├── lib/
│   └── cassandra.js              # Cassandra client connection
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS config
├── postcss.config.js             # PostCSS config
└── package.json                  # Dependencies
```

## 🚀 Installation

### 1. Install Dependencies

```bash
npm i cassandra-driver next react react-dom
```

### 2. Install Dev Dependencies

```bash
npm i -D tailwindcss postcss autoprefixer
```

## 🐳 Start Cassandra with Docker

Make sure Cassandra is running on `localhost:9042`:

```bash
docker run --name cassandra -p 9042:9042 -d cassandra:latest
```

Wait ~30 seconds for Cassandra to initialize, then verify:

```bash
docker exec -it cassandra cqlsh
```

## ▶️ Run the Application

```bash
npm run dev
```

Visit: **http://localhost:3000/cassandra**

## 🎯 Features

### ① Task 1: Create Table
- Define 2 custom column names dynamically
- Creates table with composite primary key: `(id, created_at)`
- Columns: `id` (UUID), `created_at` (timestamp), + 2 custom text columns

### ② Task 2: Insert Rows
- Insert rows with dynamic values from input fields
- Auto-generates UUID and timestamp
- Can insert 5+ rows easily

### ③ Task 3: Update Row
- Update any row by providing:
  - Row ID (UUID)
  - Timestamp (created_at)
  - Column to update (dropdown)
  - New value
- Fully dynamic—no hardcoded values

### ④ Task 4: Delete Row
- Delete by composite primary key:
  - Row ID (UUID)
  - Timestamp (created_at)

### 📊 Display Section
- Shows all rows in a clean table
- Refresh button to reload data
- Auto-updates after each operation

## 🎨 UI Design

- **Card-based layout** with colored headers
- **Numbered task sections** (1-4) with gradient backgrounds
- **Modern buttons** with hover effects and shadows
- **Clean spacing** and rounded corners
- **Responsive grid** layout (2 columns on large screens)
- **Similar to uploaded screenshot** design

## 📦 Key Technologies

- **Next.js 14+** (App Router)
- **React 18** (JavaScript only, no TypeScript)
- **Cassandra Driver 4.7+**
- **Tailwind CSS 3.4+**
- **Docker** (for Cassandra)

## 🔑 Key Concepts

### Composite Primary Key
The table uses `PRIMARY KEY ((id), created_at)`:
- **Partition key**: `id` (UUID)
- **Clustering key**: `created_at` (timestamp)
- Both are required for UPDATE and DELETE operations

### Dynamic Schema
- Column names are user-defined at table creation
- UI adapts to show the correct column names
- Dropdown auto-populates with available columns

## 🛠️ API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/create-table` | POST | Create table with composite key |
| `/api/insert` | POST | Insert new row |
| `/api/update` | POST | Update existing row |
| `/api/delete` | POST | Delete row by composite key |
| `/api/list` | GET | Fetch all rows |
| `/api/schema` | GET | Get table column names |

## 📝 Notes

- All data is **fully dynamic** (no hardcoded values)
- Table is dropped and recreated on each "Create Table" operation
- ID and timestamp are auto-generated for inserts
- Update/Delete require both ID and timestamp (composite key requirement)
- Uses Cassandra keyspace: `crud_keyspace`

## 🎯 Usage Flow

1. **Create Table**: Define your 2 column names and click "Create Table"
2. **Insert Rows**: Fill in the values and insert at least 5 rows
3. **View Data**: Click "Refresh" to see all rows in the top section
4. **Update Row**: Copy ID and timestamp from the table, select column, enter new value
5. **Delete Row**: Copy ID and timestamp from the table to delete

## 🌐 Access

- Main page: `http://localhost:3000/cassandra`
- API endpoints: `http://localhost:3000/api/*`

---

**Built with ❤️ using Next.js and Cassandra**
