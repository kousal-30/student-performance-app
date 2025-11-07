import { Student, Performance } from './models.js';

export const mockUsers = [
  { id: 1, username: 'admin', password: 'admin', role: 'admin' },
  { id: 2, username: 'alice', password: 'pass', role: 'student', studentId: 1 },
  { id: 3, username: 'bob', password: 'pass', role: 'student', studentId: 2 },
  { id: 4, username: 'charlie', password: 'pass', role: 'student', studentId: 3 }
];

export const mockStudents = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    class: '10A',
    performances: []
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    class: '10A',
    performances: []
  },
  {
    id: 3,
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    class: '10B',
    performances: []
  }
];

export const mockPerformances = [
  {
    id: 1,
    studentId: 1,
    subject: 'Math',
    grade: 'A',
    score: 95,
    date: '2023-10-01',
    comments: 'Excellent understanding of algebra'
  },
  {
    id: 2,
    studentId: 1,
    subject: 'Science',
    grade: 'B',
    score: 85,
    date: '2023-10-01',
    comments: 'Good but needs improvement in experiments'
  },
  {
    id: 3,
    studentId: 2,
    subject: 'Math',
    grade: 'B',
    score: 80,
    date: '2023-10-01',
    comments: 'Solid performance'
  },
  {
    id: 4,
    studentId: 2,
    subject: 'Science',
    grade: 'A',
    score: 92,
    date: '2023-10-01',
    comments: 'Outstanding lab work'
  },
  {
    id: 5,
    studentId: 3,
    subject: 'Math',
    grade: 'C',
    score: 70,
    date: '2023-10-01',
    comments: 'Needs tutoring'
  },
  {
    id: 6,
    studentId: 3,
    subject: 'Science',
    grade: 'B',
    score: 78,
    date: '2023-10-01',
    comments: 'Average'
  }
];