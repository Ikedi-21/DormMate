export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roomNumber?: string;
  avatar?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'maintenance' | 'event' | 'general';
  author?: string;
}

export interface DormChecklist {
  id: string;
  item: string;
  isCompleted: boolean;
  category: 'room' | 'common' | 'admin';
}

export interface MaintenanceRequest {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  issue: string;
  status: 'pending' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}
