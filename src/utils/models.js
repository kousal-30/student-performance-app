// Data models for Student Performance App

export const Student = {
  id: 0,
  name: '',
  email: '',
  class: '',
  performances: []
};

export const Performance = {
  id: 0,
  studentId: 0,
  subject: '',
  grade: '', // A, B, C, etc.
  score: 0, // percentage or points
  date: '', // YYYY-MM-DD
  comments: ''
};