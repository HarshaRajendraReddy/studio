'use server';
import { collection, doc, getDoc, getDocs, setDoc, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Event, Organization } from '@/lib/types';
import { events as seedEvents, organizations as seedOrganizations } from '@/lib/data';

// Organization Services
export async function getOrganizations(): Promise<Organization[]> {
    // For now, returning seed data. Replace with Firestore logic.
    return seedOrganizations;
}

export async function getOrganization(id: string): Promise<Organization | undefined> {
    // For now, returning seed data. Replace with Firestore logic.
    return seedOrganizations.find(o => o.id === id);
}

// Event Services
export async function getEvents(): Promise<Event[]> {
     // For now, returning seed data with organization object populated
    const eventsWithOrgs = seedEvents.map(event => {
        const organization = seedOrganizations.find(org => org.id === event.organizationId);
        return { ...event, organization: organization! };
    });
    return eventsWithOrgs;
}

export async function getEvent(id: string): Promise<Event | undefined> {
    // For now, returning seed data with organization object populated
    const eventData = seedEvents.find(e => e.id === id);
    if (!eventData) return undefined;
    
    const organization = await getOrganization(eventData.organizationId);
    return { ...eventData, organization: organization! };
}


// Seeding Service
export async function seedDatabase() {
  const batch = writeBatch(db);

  seedOrganizations.forEach(organization => {
    const docRef = doc(db, "organizations", organization.id);
    batch.set(docRef, organization);
  });

  seedEvents.forEach(event => {
    const { organization, ...eventData } = event as Event;
    const docRef = doc(db, "events", event.id);
    batch.set(docRef, eventData);
  });

  await batch.commit();
  console.log("Database seeded successfully!");
  return { success: true, message: "Database seeded successfully!" };
}
