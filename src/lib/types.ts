export type Event = {
  id: string;
  title: string;
  description: string;
  summaryAI?: string;
  imageUrl: string;
  imageHint: string;
  category: string;
  date: string;
  time: string;
  location: string;
  organizationId: string;
  organization?: Organization; // Optional, can be populated after fetching
};

export type Organization = {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  logoHint: string;
  website: string;
  contact: {
    email: string;
    phone: string;
  };
};

export type Volunteer = {
  id: string;
  name: string;
  email: string;
  // A volunteer can be associated with an organization
  organizationId?: string; 
};
