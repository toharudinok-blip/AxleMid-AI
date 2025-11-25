export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  attachment?: {
    data: string; // Base64 string
    mimeType: string;
  };
}

export interface TestCase {
  id: number;
  vehicle: string;
  description: string;
  category: 'Mobil' | 'Motor';
}

export enum SendingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}