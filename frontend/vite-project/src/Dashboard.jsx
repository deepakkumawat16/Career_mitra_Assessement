import React from 'react'
import { useState , useEffect } from 'react'
import {get} from './api'
import { del } from './api'
import { update } from './api'
import "./Dashboard.css"

function Dashboard({goToForm}){
    const [students, setStudents] = useState([]);
    const [viewMode, setViewMode] = useState('cards');
    
    useEffect(() => {
        fetchStudents();
    }, [])
    
    const fetchStudents = async() => {
        try {
            const res = await get();
            setStudents(res.data);
        }
        catch(error) {
            console.log(error);
        }
    };

    const handleDelete = async(id) => {
        if(!window.confirm("Are you sure you want to delete this student?")) return;
        await del(id);
        fetchStudents();
    }

    const getScoreClass = (score) => {
        if (score >= 80) return 'score-high';
        if (score >= 60) return 'score-medium';
        return 'score-low';
    }

    const getInitials = (name) => {
        return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
    }

    const calculateStats = () => {
        const total = students.length;
        const highScore = students.filter(s => s.aptitude_score >= 80).length;
        const avgScore = total > 0 ? Math.round(students.reduce((sum, s) => sum + parseInt(s.aptitude_score), 0) / total) : 0;
        
        return { total, highScore, avgScore };
    }

    const stats = calculateStats();

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2>🎓 Student Assessment Dashboard</h2>
                <p>Manage and track students performance in Dashboard</p>
            </div>

            {students.length > 0 && (
                <div className="stats-container">
                    <div className="stat-card">
                        <div className="stat-number">{stats.total}</div>
                        <div className="stat-label">Total Students</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.highScore}</div>
                        <div className="stat-label">High Performers</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.avgScore}</div>
                        <div className="stat-label">Average Score</div>
                    </div>
                </div>
            )}

            {students.length === 0 ? (
                <div className="no-records">
                    <div className="no-records-icon">📚</div>
                    <h3>No Student Records Found</h3>
                    <p>Start by adding your first student to the system</p>
                    <button onClick={() => goToForm(null)} className='add-student-btn'>
                        <span>➕</span> Add First Student
                    </button>
                </div>
            ) : (
                <>
                    <div className="view-toggle" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <button 
                            onClick={() => setViewMode('cards')}
                            style={{
                                background: viewMode === 'cards' ? 'var(--primary-color)' : 'var(--white)',
                                color: viewMode === 'cards' ? 'var(--white)' : 'var(--primary-color)',
                                border: '1px solid var(--primary-color)',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px 0 0 8px',
                                cursor: 'pointer',
                                marginRight: '-1px'
                            }}
                        >
                            📇 Cards
                        </button>
                        <button 
                            onClick={() => setViewMode('table')}
                            style={{
                                background: viewMode === 'table' ? 'var(--primary-color)' : 'var(--white)',
                                color: viewMode === 'table' ? 'var(--white)' : 'var(--primary-color)',
                                border: '1px solid var(--primary-color)',
                                padding: '0.5rem 1rem',
                                borderRadius: '0 8px 8px 0',
                                cursor: 'pointer'
                            }}
                        >
                            📊 Table
                        </button>
                    </div>

                    {viewMode === 'cards' ? (
                        <div className="students-grid">
                            {students.map((s) => (
                                <div key={s.id} className="student-card">
                                    <div className="student-header">
                                        <div className="student-avatar">
                                            {getInitials(s.name)}
                                        </div>
                                        <div className="student-info">
                                            <h3>{s.name}</h3>
                                            <div className="student-class">Class {s.class_name}</div>
                                        </div>
                                    </div>
                                    
                                    <div className="student-details">
                                        <div className="detail-row">
                                            <span className="detail-label">🎯 Interests</span>
                                            <span className="detail-value">{s.interests}</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="detail-label">📊 Aptitude Score</span>
                                            <span className={`score-badge ${getScoreClass(s.aptitude_score)}`}>
                                                {s.aptitude_score}/100
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="action-buttons">
                                        <button onClick={() => goToForm(s)} className='btn btn-update'>
                                            ✏️ Update
                                        </button>
                                        <button onClick={() => handleDelete(s.id)} className='btn btn-delete'>
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="table-view">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Class</th>
                                        <th>Interests</th>
                                        <th>Aptitude Score</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((s) => (
                                        <tr key={s.id}>
                                            <td>{s.id}</td>
                                            <td>{s.name}</td>
                                            <td>{s.class_name}</td>
                                            <td>{s.interests}</td>
                                            <td>
                                                <span className={`score-badge ${getScoreClass(s.aptitude_score)}`}>
                                                    {s.aptitude_score}/100
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button onClick={() => goToForm(s)} className='btn btn-update'>
                                                        ✏️ Update
                                                    </button>
                                                    <button onClick={() => handleDelete(s.id)} className='btn btn-delete'>
                                                        🗑️ Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}
            
            {students.length > 0 && (
                <div className="add-student-btn-wrapper">
                    <button onClick={() => goToForm(null)} className='add-student-btn'>
                        <span>➕</span> Add New Student
                    </button>
                </div>
            )}
        </div>
    )
}

export default Dashboard