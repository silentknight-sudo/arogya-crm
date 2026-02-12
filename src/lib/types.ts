import { Timestamp } from 'firebase/firestore';

export type UserProfile = {
  email: string;
  displayName: string;
  role: 'Super Admin' | 'Admin' | 'Sales Manager' | 'Sales Executive' | 'Marketing Manager' | 'Customer Support Agent' | 'Finance Manager' | 'Inventory Manager';
  photoURL?: string;
  phoneNumber?: string;
  disabled?: boolean;
};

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

export type Product = {
  id: string;
  name: string;
  description?: string;
  batchNumber: string;
  expiryDate: Timestamp;
  price: number;
  stock?: number;
  pricingTier: string;
  ingredientNotes?: string;
  complianceNotes?: string;
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Order = {
  id: string;
  customerId: string; // Contact ID
  customerName: string;
  customerEmail: string;
  orderDate: Timestamp;
  totalAmount: number;
  status: 'Placed' | 'Shipped' | 'Delivered' | 'Cancelled';
  currency: string;
  items: { 
    productId: string; 
    quantity: number; 
    price: number 
  }[];
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  discount?: number;
  gst?: number;
  invoicePDF?: string;
};

export type Ticket = {
  id: string;
  customerId: string; // Contact ID
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Closed';
  priority: 'High' | 'Medium' | 'Low';
  assignedTo?: string; // User ID
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
    
export type Tag = {
    id: string;
    name: string;
    description?: string;
    createdBy: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
};
