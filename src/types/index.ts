export interface ApiUser {
  id: number;
  name: string;
  email: string;
  origin?: string;
  status?: number;
  created_at?: string;
  updated_at?: string;
}

export interface RegisterResponse {
  message: string;
  user: ApiUser;
}

export interface User {
  id: number;
  displayName?: string;
  username?: string;
  avatar: string;
  cellphone?: string;
  email?: string;
  token?: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatar: string;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  likedBy: string[];
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  duration: string;
  views: string;
  uploadedBy: string;
  savedAt?: string;
}

export interface Friend {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  isFollowing: boolean;
  mutualFriends: number;
}