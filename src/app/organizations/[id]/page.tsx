import { getOrganization, getEvents } from '@/lib/services';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import EventCard from '@/components/event-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Mail, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  params: { id: string };
};

export default async function OrganizationDetailPage({ params }: Props) {
  const organization = await getOrganization(params.id);
  
  if (!organization) {
    notFound();
  }
  const allEvents = await getEvents();
  const organizationEvents = allEvents.filter(e => e.organizationId === organization.id);

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="mb-12 overflow-hidden">
        <div className="relative h-48 bg-secondary">
          <Image 
            src="https://picsum.photos/seed/org-banner/1200/200"
            alt={`${organization.name} banner`}
            fill
            className="object-cover"
            data-ai-hint="abstract texture"
          />
        </div>
        <CardContent className="p-6 pt-0">
          <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-12 space-y-4 sm:space-y-0 sm:space-x-4">
            <Avatar className="h-32 w-32 border-4 border-card rounded-full shrink-0">
              <AvatarImage src={organization.logoUrl} alt={organization.name} data-ai-hint={organization.logoHint} />
              <AvatarFallback className="text-4xl">{organization.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left flex-grow">
              <h1 className="text-3xl font-bold">{organization.name}</h1>
              <p className="text-muted-foreground">Making a difference in our community</p>
            </div>
            <Button>Follow</Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">About {organization.name}</h2>
            <article className="prose max-w-none text-foreground">
              <p>{organization.description}</p>
            </article>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Upcoming Events</h2>
            {organizationEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {organizationEvents.map(event => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <Card className="flex items-center justify-center h-40">
                <p className="text-muted-foreground">This organization has no upcoming events.</p>
              </Card>
            )}
          </section>
        </div>

        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <a href={`mailto:${organization.contact.email}`} className="text-civic-blue hover:underline break-all">{organization.contact.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <span className="text-foreground">{organization.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <a href={organization.website} target="_blank" rel="noopener noreferrer" className="text-civic-blue hover:underline">
                  Visit Website
                </a>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
