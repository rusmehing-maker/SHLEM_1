export enum MessageStatus {
  PENDING = 'pending',
  READ = 'read',
  ARCHIVED = 'archived'
}

export interface Project {
  id: string;
  title: string;
  description?: string;
  modelUrl: string;
  category?: string;
  createdAt: number;
}

export interface FeedbackMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  attachmentUrl?: string;
  status: MessageStatus;
  createdAt: number;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}
