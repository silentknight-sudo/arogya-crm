import { Timestamp } from 'firebase/firestore';

// Based on docs/backend.json
export type Lead = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  source: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Unqualified';
  assignedTo: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Contact = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    accountId: string;
    assignedTo: string;
    tags?: string[];
    createdAt: Timestamp;
    updatedAt: Timestamp;
};

export type Account = {
    id: string;
    name: string;
    type: string;
    website?: string;
    phone?: string;
    address?: string;
    assignedTo: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
};

export type Deal = {
  id: string;
  name: string;
  accountId: string;
  stage: 'Inquiry' | 'Consultation' | 'Negotiation' | 'Closed';
  amount: number;
  closeDate: Timestamp;
  assignedTo: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
