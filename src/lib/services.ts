'use server';
import { collection, doc, getDoc, getDocs, setDoc, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { CreateEvent, Event, Organization } from '@/lib/types';
import { events as seedEvents, organizations as seedOrganizations } from '@/lib/data';
import { summarizeEvent } from '@/ai/flows/ai-summarize-event';

// Organization Services
export async function getOrganizations(): Promise<Organization[]> {
    try {
        const querySnapshot = await getDocs(collection(db, "organizations"));
        return querySnapshot.docs.map(doc => doc.data() as Organization);
    } catch (error) {
        console.error("Error fetching organizations:", error);
        // Fallback to seed data in case of error
        return seedOrganizations;
    }
}

export async function getOrganization(id: string): Promise<Organization | undefined> {
    try {
        const docRef = doc(db, "organizations", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as Organization;
        } else {
            console.log("No such organization document!");
            return undefined;
        }
    } catch (error) {
        console.error("Error fetching organization:", error);
        return undefined;
    }
}

// Event Services
export async function getEvents(): Promise<Event[]> {
    try {
        const querySnapshot = await getDocs(collection(db, "events"));
        const events = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
        
        // Populate organization details for each event
        const eventsWithOrgs = await Promise.all(events.map(async (event) => {
            const organization = await getOrganization(event.organizationId);
            return { ...event, organization };
        }));

        return eventsWithOrgs;
    } catch (error) {
        console.error("Error fetching events:", error);
        // Fallback to seed data in case of error
        return seedEvents.map(event => {
            const organization = seedOrganizations.find(org => org.id === event.organizationId);
            return { ...event, organization: organization! };
        });
    }
}

export async function getEvent(id: string): Promise<Event | undefined> {
    try {
        const docRef = doc(db, "events", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const eventData = docSnap.data() as Event;
            const organization = await getOrganization(eventData.organizationId);
            return { ...eventData, id: docSnap.id, organization: organization! };
        } else {
            console.log("No such event document!");
            return undefined;
        }
    } catch (error) {
        console.error("Error fetching event:", error);
        return undefined;
    }
}

export async function createEvent(eventData: CreateEvent) {
    // In a real app, we would add this event to the database.
    // For this demo, we'll just generate the AI summary and return it.
    console.log("Creating event (demo mode):", eventData);

    // Generate AI Summary
    const { summaryAI } = await summarizeEvent({
        title: eventData.title,
        description: eventData.description,
    });
    
    // In a real app, you would save the eventData AND summaryAI to Firestore.
    // e.g., await addDoc(collection(db, "events"), { ...eventData, summaryAI });

    return { ...eventData, summaryAI };
}


// Seeding Service
export async function seedDatabase() {
  const batch = writeBatch(db);

  seedOrganizations.forEach(organization => {
    const docRef = doc(db, "organizations", organization.id);
    batch.set(docRef, organization);
  });

  // Use for...of loop to handle async operations correctly
  for (const event of seedEvents) {
    const { organization, ...eventData } = event as Event;

    // Generate AI Summary for each seed event
    const { summaryAI } = await summarizeEvent({
        title: event.title,
        description: event.description,
    });

    const docRef = doc(db, "events", event.id);
    batch.set(docRef, { ...eventData, summaryAI });
  }

  await batch.commit();
  console.log("Database seeded successfully with AI summaries!");
  return { success: true, message: "Database seeded successfully!" };
}
