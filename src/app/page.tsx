import { getEvents, getOrganizations } from '@/lib/services';
import EventCard from '@/components/event-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const events = await getEvents();
  const organizations = await getOrganizations();
  const categories = [...new Set(events.map((e) => e.category))];

  return (
    <div className="flex flex-col">
      <section className="bg-card py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-civic-blue mb-4">
            Make a Difference Today
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Find and join volunteer opportunities that align with your passions
            and skills. Your community needs you.
          </p>
          <div className="flex justify-center">
            <Button size="lg" asChild>
              <Link href="#events">Explore Events</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="events" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Upcoming Events
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Browse through a list of events and find where you can contribute.
            Use the filters to narrow down your search.
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-card rounded-lg shadow-sm border">
            <Input placeholder="Search by keyword" className="flex-grow" />
            <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input type="date" placeholder="Date" className="w-full md:w-auto" />
            <Input placeholder="Location" className="w-full md:w-auto" />
            <Button className="w-full md:w-auto">Filter</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline">Load More Events</Button>
          </div>
        </div>
      </section>

      <section id="organizations" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Featured Organizations
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Get to know the amazing organizations making a change in our
            community.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {organizations.map((org) => (
              <Link href={`/organizations/${org.id}`} key={org.id}>
                <Card className="text-center hover:shadow-lg transition-shadow duration-300 h-full">
                  <CardContent className="p-6 flex flex-col items-center justify-center">
                    <Avatar className="h-24 w-24 mb-4 border-4 border-background">
                      <Image
                        src={org.logoUrl}
                        alt={org.name}
                        width={96}
                        height={96}
                        data-ai-hint={org.logoHint}
                        className="object-cover"
                      />
                      <AvatarFallback>{org.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-lg">{org.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
