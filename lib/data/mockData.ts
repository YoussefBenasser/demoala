import { Course, Student, Message } from '../types';

export const INITIAL_COURSES: Course[] = [
  { id: '1', title: 'Basic Traffic Rules', totalHours: 10, completedHours: 8, nextSession: '2023-12-01T10:00:00' },
  { id: '2', title: 'Highway Driving', totalHours: 5, completedHours: 1, nextSession: '2023-12-03T14:00:00' },
  { id: '3', title: 'Parking Maneuvers', totalHours: 4, completedHours: 0, nextSession: '2023-12-05T09:00:00' },
];

export const INITIAL_STUDENTS: Student[] = [
  { id: 's1', name: 'Alice Johnson', progress: 75, paymentStatus: 'paid', nextLesson: '2023-12-01T10:00:00', location: { lat: 40.7128, lng: -74.0060 } },
  { id: 's2', name: 'Bob Smith', progress: 30, paymentStatus: 'pending', nextLesson: '2023-12-02T11:00:00', location: { lat: 40.7138, lng: -74.0070 } },
  { id: 's3', name: 'Charlie Brown', progress: 90, paymentStatus: 'overdue', nextLesson: '2023-12-01T15:00:00', location: { lat: 40.7118, lng: -74.0050 } },
];

export const INITIAL_MESSAGES: Message[] = [
  { id: 'm1', senderId: 'monitor', text: 'Don\'t forget your lesson tomorrow!', timestamp: '2023-11-29T10:00:00' },
  { id: 'm2', senderId: 'student', text: 'I will be there, thanks!', timestamp: '2023-11-29T10:05:00' },
];
