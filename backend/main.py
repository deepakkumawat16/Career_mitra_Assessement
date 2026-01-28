from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
from schemas import StudentCreate
from database import SessionLocal
import models
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4000", "http://127.0.0.1:4000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# For creating tables
models.Base.metadata.create_all(bind=engine)
@app.get("/")
def home():
    return {"message":"Backend is running successfully."}

@app.post("/students")
def add(student: StudentCreate):
    db=SessionLocal()
    new_student = models.Student(
        name=student.name,
        class_name=student.class_name,
        interests=student.interests,
        aptitude_score=student.aptitude_score
    )
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    db.close()
    return {"message":"Students added successfully."}

@app.get("/students")
def get():
    db=SessionLocal()
    students = db.query(models.Student).all()
    db.close()
    return students

@app.get("/students/{student_id}")
def get_student(student_id: int):
    db = SessionLocal()
    student = db.query(models.Student).filter(models.Student.id==student_id).first()
    db.close()

    if student is None:
        return {"error":"Student not found"}
    
    return student

@app.delete("/students/{student_id}")
def delete(student_id:int):
    db = SessionLocal()
    student = db.query(models.Student).filter(models.Student.id==student_id).first()
    if not student:
        db.close()
        return{"error":"Student not found"}
    
    db.delete(student)
    db.commit()
    db.close()

    return {"message":"Student Record Deleted"}

@app.put("/students/{student_id}")
def update(student_id:int , student:StudentCreate):
    db = SessionLocal()
    student_exist = db.query(models.Student).filter(models.Student.id==student_id).first()
    if not student_exist:
        db.close()
        return {"error":"Student not found"}
    student_exist.name=student.name
    student_exist.class_name=student.class_name
    student_exist.interests=student.interests
    student_exist.aptitude_score=student.aptitude_score

    db.commit()
    db.refresh(student_exist)
    db.close()

    return {"message":"Student Record Updated"}

