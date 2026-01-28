# 🎓 Student Assessment Dashboard

A full-stack web application to manage student assessment records.  
The system allows users to add, update, view, and delete student information using a clean dashboard interface.

---

# Features

- Add new student records
- Update existing student details
- Delete student records
- View all students in a dashboard table
- Display "No records found" when database is empty
- Reusable form for both Add and Update operations
- Frontend and backend validation
- Clean and responsive user interface


# Technology 

# Frontend technology
- React (Vite)
- HTML
- CSS

# Backend technology
- FastAPI
- SQLAlchemy

# Backend Setup
1. Navigate to backend directory
cd backend

2. Create Virtual Environment
python -m venv venv

3. Activate virtual environment
venv\Scripts\activate

4. Install dependencies
pip install -r requirements.txt

5. Run backend Server
uvicorn main:app --reload

BAckend will run at : 
http://127.0.0.1:8000

# Frontend Setup
1.Navigate to frontend directory
cd frontend

2.Install dependencies
npm install

3.Start frontend server
npm run dev

Frontend will run at:
http://localhost:6000

# API 
| Method | Endpoint         | Description        |
|        |                  |                    |
| GET    | `/students`      | Fetch all students |
| POST   | `/students`      | Add new student    |
| PUT    | `/students/{id}` | Update student     |
| DELETE | `/students/{id}` | Delete student     |

# Application Flow
- Dashboard displays all student records in a table or card
- If no students exist, a "No records found" message is shown in the dashboard
- "Add Student" button navigates to the student form and you fill the form and add new student
- Same form is used for both adding and updating students
- After successful operation, user go to the dashboard and show the students entry