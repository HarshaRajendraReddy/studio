import { Event } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
    if (!event.organization) {
        // Handle case where organization is not populated
        return null; 
    }
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl group">
      <CardHeader className="p-0 relative">
        <Link href={`/events/${event.id}`}>
          <div className="overflow-hidden">
            <Image
              src={event.imageUrl}
              alt={event.title}
              width={400}
              height={250}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={event.imageHint}
            />
          </div>
        </Link>
        <Badge className="absolute top-2 right-2" variant="secondary">{event.category}</Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-bold mb-2 leading-tight">
          <Link href={`/events/${event.id}`} className="hover:text-civic-blue transition-colors">
            {event.title}
          </Link>
        </CardTitle>
        <div className="text-sm text-muted-foreground mb-4">
          by <Link href={`/organizations/${event.organization.id}`} className="font-medium text-foreground hover:text-civic-blue">{event.organization.name}</Link>
        </div>
        
        {event.summaryAI && (
          <div className="flex items-start gap-2 text-sm text-muted-foreground border-l-2 border-primary/50 pl-3 mb-4">
            <Sparkles className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <p className="italic">{event.summaryAI}</p>
          </div>
        )}

      </CardContent>
      <CardFooter className="p-4 bg-secondary/50 flex flex-col items-start gap-4">
        <div className="flex flex-col gap-2 text-sm text-muted-foreground w-full">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{event.date} at {event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{event.location}</span>
          </div>
        </div>
        <Button asChild className="w-full">
          <Link href={`/events/${event.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
