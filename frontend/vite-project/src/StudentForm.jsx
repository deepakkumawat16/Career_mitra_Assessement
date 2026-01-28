import React from 'react'
import { useState , useEffect } from 'react'
import { add , update} from './api'
import "./StudentForm.css"

function StudentForm({goToDashboard,studentData}) {
    const isEdit = studentData !== null;
    const [student, setStudent] = useState({
        name: "",
        class_name: "",
        interests: "",
        aptitude_score: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if(studentData) {
            setStudent({
                name: studentData.name,
                class_name: studentData.class_name,
                interests: studentData.interests,
                aptitude_score: studentData.aptitude_score,
            });
        }
    }, [studentData]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setStudent({
            ...student,
            [name]: value
        });
        
        
        if (message.text) {
            setMessage({ type: '', text: '' });
        }
    };

    const validateForm = () => {
        if (!student.name.trim()) {
            setMessage({ type: 'error', text: 'Please enter student name' });
            return false;
        }
        if (!student.class_name.trim()) {
            setMessage({ type: 'error', text: 'Please enter student class' });
            return false;
        }
        if (!student.interests.trim()) {
            setMessage({ type: 'error', text: 'Please enter Interests' });
            return false;
        }
        if (!student.aptitude_score || student.aptitude_score < 0 || student.aptitude_score > 100) {
            setMessage({ type: 'error', text: 'Please enter a valid aptitude score (0-100)' });
            return false;
        }
        return true;
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        setMessage({ type: '', text: '' });

        try {
            if(isEdit) {
                await update(studentData.id, student);
                setMessage({ type: 'success', text: 'Student record updated successfully!' });
            } else {
                await add(student);
                setMessage({ type: 'success', text: 'Student record added successfully!' });
            }
            
            // Reset form after successful submission
            if (!isEdit) {
                setStudent({
                    name: "",
                    class_name: "",
                    interests: "",
                    aptitude_score: "",
                });
            }

            // Auto redirect after 2 seconds
            setTimeout(() => {
                goToDashboard();
            }, 2000);

        } catch(error) {
            console.log(error);
            setMessage({ type: 'error', text: 'Error while saving student. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const calculateProgress = () => {
        const fields = ['name', 'class_name', 'interests', 'aptitude_score'];
        const filledFields = fields.filter(field => student[field].trim() !== '');
        return (filledFields.length / fields.length) * 100;
    };

    return (
        <div className="student-form-container">
            <div className="student-form">
                <div className="form-header">
                    <h1>
                        {isEdit ? '' : ''} 
                        {isEdit ? ' Update Student' : ' Add New Student'}
                    </h1>
                    <p>
                        {isEdit ? 'Update the student information below' : 'Fill in the details to add a new student'}
                    </p>
                </div>

                {/* Progress Indicator */}
                <div className="form-progress">
                    <div className="progress-bar">
                        <div 
                            className="progress-fill" 
                            style={{ width: `${calculateProgress()}%` }}
                        ></div>
                    </div>
                    <div className="progress-steps">
                        <span className={`progress-step ${student.name ? 'active' : ''}`}>Name</span>
                        <span className={`progress-step ${student.class_name ? 'active' : ''}`}>Class</span>
                        <span className={`progress-step ${student.interests ? 'active' : ''}`}>Interests</span>
                        <span className={`progress-step ${student.aptitude_score ? 'active' : ''}`}>Score</span>
                    </div>
                </div>

                {/* Message Display */}
                {message.text && (
                    <div className={`${message.type}-message`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">
                             Student Name
                        </label>
                        <input 
                            type="text" 
                            id="name"
                            name='name' 
                            value={student.name} 
                            onChange={handleChange} 
                            placeholder='Enter student name (e.g., John Doe)' 
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="class_name">
                             Class
                        </label>
                        <input 
                            type="text" 
                            id="class_name"
                            name='class_name' 
                            value={student.class_name} 
                            onChange={handleChange} 
                            placeholder='Enter class (e.g., 10A, 12B)' 
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="interests">
                             Interests
                        </label>
                        <input 
                            type="text" 
                            id="interests"
                            name='interests' 
                            value={student.interests} 
                            onChange={handleChange} 
                            placeholder='Enter interests (e.g., AI, Mathematics, Physics)' 
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="aptitude_score">
                              Aptitude Score
                        </label>
                        <input 
                            type="number" 
                            id="aptitude_score"
                            name='aptitude_score' 
                            value={student.aptitude_score} 
                            onChange={handleChange} 
                            placeholder='Enter score (0-100)' 
                            min="0"
                            max="100"
                            required
                            disabled={isLoading}
                        />
                        <div className="required-hint">
                            Score should be between 0 and 100
                        </div>
                    </div>

                    <div className="form-actions">
                        <button 
                            type='submit' 
                            className={`btn btn-submit ${isLoading ? 'loading' : ''}`}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading-spinner"></span>
                                    {isEdit ? 'Updating...' : 'Adding...'}
                                </>
                            ) : (
                                <>
                                    {isEdit ? ' Update Student' : ' Add Student'}
                                </>
                            )}
                        </button>
                        <button 
                            type='button' 
                            onClick={goToDashboard} 
                            className='btn btn-back'
                            disabled={isLoading}
                        >
                             Back to Dashboard
                        </button>
                    </div>
                </form>

                <div className="form-footer">
                    <p> Tip: Fill in all fields to see the progress bar complete</p>
                    <p>All fields are required and must be filled correctly</p>
                </div>
            </div>
        </div>
    );
}

export default StudentForm