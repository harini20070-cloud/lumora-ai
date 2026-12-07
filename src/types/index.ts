// Core types for Lumora AI

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  topicCount: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  subjectCount: number;
  description: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
}

export interface VideoResource {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
  url: string;
  duration: string;
  views: string;
  topicId: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  topicId: string;
  subjectId: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

export interface Quiz {
  id: string;
  title: string;
  topicId: string;
  questions: Question[];
  timeLimit?: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferredLanguage: string;
  joinedAt: Date;
}

export interface StudyPlan {
  id: string;
  title: string;
  subjectId: string;
  tasks: StudyTask[];
  startDate: Date;
  endDate: Date;
  userId: string;
}

export interface StudyTask {
  id: string;
  title: string;
  completed: boolean;
  dueDate: Date;
  topicId?: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  topicId: string;
  subjectId: string;
  createdAt: Date;
}

export interface LearningProgress {
  userId: string;
  topicId: string;
  subjectId: string;
  completed: boolean;
  score?: number;
  lastVisited: Date;
}

export interface SearchResult {
  type: 'subject' | 'topic' | 'category';
  id: string;
  title: string;
  description: string;
  category?: string;
  subjectName?: string;
}

export type Language = {
  code: string;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
};

export type Theme = 'light' | 'dark';
