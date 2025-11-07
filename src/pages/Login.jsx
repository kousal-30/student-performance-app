
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../utils/AppContext.jsx';

function Login() {
  const { setCurrentUser } = useContext(AppContext);
  const navigate = useNavigate();

  const [teacherUserId, setTeacherUserId] = useState('1');
  const [teacherPassword, setTeacherPassword] = useState('teacher');
  const [studentUserId, setStudentUserId] = useState('');
  const [studentPassword, setStudentPassword] = useState('student');

  const handleTeacherLogin = (e) => {
    e.preventDefault();
    setCurrentUser({ role: 'admin', loggedIn: true, userId: teacherUserId, studentId: null });
    navigate('/admin');
  };

  const handleStudentLogin = (e) => {
    e.preventDefault();
    const studentId = parseInt(studentUserId) || 1;
    setCurrentUser({ role: 'student', loggedIn: true, userId: studentUserId, studentId });
    navigate('/student');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      <h1 style={{ color: '#333' }}>Student Performance Analyzer</h1>

      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', width: '300px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#333' }}>Teacher Login</h2>
        <form onSubmit={handleTeacherLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{color: '#333', display: 'block', marginBottom: '0.5rem'}}>User ID:</label>
            <input type="text" value={teacherUserId} onChange={e => setTeacherUserId(e.target.value)} required 
              style={{color: 'black', width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc'}} />
          </div>
          <div>
            <label style={{color: '#333', display: 'block', marginBottom: '0.5rem'}}>Password:</label>
            <input type="password" value={teacherPassword} onChange={e => setTeacherPassword(e.target.value)} required 
              style={{color: '#333', width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc'}} />
          </div>
          <button type="submit" style={{ backgroundColor: '#4CAF50', color: 'white', padding: '0.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Login as Teacher
          </button>
        </form>
      </div>

      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', width: '300px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#333' }}>Student Login</h2>
        <form onSubmit={handleStudentLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{color: '#333', display: 'block', marginBottom: '0.5rem'}}>User ID:</label>
            <input type="text" value={studentUserId} onChange={e => setStudentUserId(e.target.value)} required 
              style={{color: '#333', width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc'}} />
          </div>
          <div>
            <label style={{color: '#333', display: 'block', marginBottom: '0.5rem'}}>Password:</label>
            <input type="password" value={studentPassword} onChange={e => setStudentPassword(e.target.value)} required 
              style={{color: '#333', width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc'}} />
          </div>
          <button type="submit" style={{ backgroundColor: '#4CAF50', color: 'white', padding: '0.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Login as Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;