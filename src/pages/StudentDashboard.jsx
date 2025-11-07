import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../utils/AppContext.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

function StudentDashboard() {
  const { students, performances, setCurrentUser, currentUser } = useContext(AppContext);
  const navigate = useNavigate();
  const [selectedStudentId, setSelectedStudentId] = useState('');

  useEffect(() => {
    if (currentUser.role === 'student' && currentUser.studentId) {
      setSelectedStudentId(currentUser.studentId.toString());
    }
  }, [currentUser]);

  const selectedStudent = students.find(s => s.id === parseInt(selectedStudentId));
  const studentPerformances = performances.filter(p => p.studentId === parseInt(selectedStudentId));

  const chartData = studentPerformances.map(perf => ({
    subject: perf.subject,
    score: perf.score
  }));

  const averageScore = studentPerformances.length > 0 ? Math.round(studentPerformances.reduce((sum, p) => sum + p.score, 0) / studentPerformances.length) : 0;

  const areasForImprovement = studentPerformances.filter(p => p.score < 80).map(p => p.subject);

  return (
    <div>
      <button onClick={() => { setCurrentUser({ role: '', loggedIn: false }); navigate('/'); }}>Logout</button>
      <h1>Student Dashboard</h1>
      <p>User ID: {currentUser.userId}</p>
      <p>Password: student</p>

      <select value={selectedStudentId} onChange={e => setSelectedStudentId(e.target.value)}>
        <option value="">Select Student</option>
        {students.map(student => <option key={student.id} value={student.id}>{student.name}</option>)}
      </select>

      {selectedStudent && (
        <>
          <h2><span style={{ backgroundColor: 'white', color: '#333', padding: '4px 8px', borderRadius: '4px' }}>{selectedStudent.name}'s Performance</span></h2>
          <p>Class: {selectedStudent.class}</p>
          <p>Average Score: {averageScore}</p>

          <h3>Performances</h3>
          <ul>
            {studentPerformances.map(perf => (
              <li key={perf.id}>{perf.subject}: {perf.grade} ({perf.score}) - {perf.comments}</li>
            ))}
          </ul>

          <h3>Areas for Improvement</h3>
          {areasForImprovement.length > 0 ? (
            <ul>
              {areasForImprovement.map(subject => <li key={subject}>{subject}</li>)}
            </ul>
          ) : (
            <p>Great job! No areas for improvement.</p>
          )}

          <h3>Score Chart</h3>
          <BarChart width={600} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#82ca9d" />
          </BarChart>
        </>
      )}
    </div>
  );
}

export default StudentDashboard;