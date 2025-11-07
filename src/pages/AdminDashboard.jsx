import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../utils/AppContext.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

function AdminDashboard() {
  const { students, setStudents, performances, setPerformances, setCurrentUser } = useContext(AppContext);
  const navigate = useNavigate();

  const [newStudent, setNewStudent] = useState({ name: '', email: '', class: '' });
  const [newPerformance, setNewPerformance] = useState({ studentId: '', subject: '', grade: '', score: '', date: '', comments: '' });

  const addStudent = () => {
    const id = students.length + 1;
    setStudents([...students, { ...newStudent, id, performances: [] }]);
    setNewStudent({ name: '', email: '', class: '' });
  };

  const addPerformance = () => {
    const id = performances.length + 1;
    setPerformances([...performances, { ...newPerformance, id: parseInt(id), studentId: parseInt(newPerformance.studentId), score: parseInt(newPerformance.score) }]);
    setNewPerformance({ studentId: '', subject: '', grade: '', score: '', date: '', comments: '' });
  };

  // Calculate average scores per subject
  const subjectAverages = performances.reduce((acc, perf) => {
    if (!acc[perf.subject]) acc[perf.subject] = { total: 0, count: 0 };
    acc[perf.subject].total += perf.score;
    acc[perf.subject].count += 1;
    return acc;
  }, {});

  const chartData = Object.keys(subjectAverages).map(subject => ({
    subject,
    average: Math.round(subjectAverages[subject].total / subjectAverages[subject].count)
  }));

  return (
    <div>
      <button onClick={() => { setCurrentUser({ role: '', loggedIn: false }); navigate('/'); }}>Logout</button>
      <h1><span style={{ backgroundColor: 'white', color: '#333', padding: '4px 8px', borderRadius: '4px' }}>Teacher Dashboard</span></h1>
      <p>User ID: 1</p>
      <p>Password: teacher</p>

      <h2>Add Student</h2>
      <input placeholder="Name" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} />
      <input placeholder="Email" value={newStudent.email} onChange={e => setNewStudent({ ...newStudent, email: e.target.value })} />
      <input placeholder="Class" value={newStudent.class} onChange={e => setNewStudent({ ...newStudent, class: e.target.value })} />
      <button onClick={addStudent}>Add Student</button>

      <h2>Add Performance</h2>
      <select value={newPerformance.studentId} onChange={e => setNewPerformance({ ...newPerformance, studentId: e.target.value })}>
        <option value="">Select Student</option>
        {students.map(student => <option key={student.id} value={student.id}>{student.name}</option>)}
      </select>
      <input placeholder="Subject" value={newPerformance.subject} onChange={e => setNewPerformance({ ...newPerformance, subject: e.target.value })} />
      <input placeholder="Grade" value={newPerformance.grade} onChange={e => setNewPerformance({ ...newPerformance, grade: e.target.value })} />
      <input placeholder="Score" type="number" value={newPerformance.score} onChange={e => setNewPerformance({ ...newPerformance, score: e.target.value })} />
      <input placeholder="Date" type="date" value={newPerformance.date} onChange={e => setNewPerformance({ ...newPerformance, date: e.target.value })} />
      <input placeholder="Comments" value={newPerformance.comments} onChange={e => setNewPerformance({ ...newPerformance, comments: e.target.value })} />
      <button onClick={addPerformance}>Add Performance</button>

      <h2>Students and Performances</h2>
      {students.map(student => (
        <div key={student.id}>
          <h3>{student.name} ({student.class})</h3>
          <ul>
            {performances.filter(p => p.studentId === student.id).map(perf => (
              <li key={perf.id}>{perf.subject}: {perf.grade} ({perf.score}) - {perf.comments}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2>Reports: Average Scores by Subject</h2>
      <BarChart width={600} height={300} data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="subject" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="average" fill="#8884d8" />
      </BarChart>
    </div>
  );
}

export default AdminDashboard;