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
  organization: Organization;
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
