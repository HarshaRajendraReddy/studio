import { getEvent } from '@/lib/services';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, Building, Sparkles, RefreshCw } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type Props = {
  params: { id: string };
};

export default async function EventDetailPage({ params }: Props) {
  const event = await getEvent(params.id);

  if (!event || !event.organization) {
    notFound();
  }

  async function handleRegenerateSummary() {
    'use server';
    // This server action would call your GenAI flow.
    // For this prototype, we'll just log to the console.
    console.log(`Regenerating summary for event: ${event?.title}`);
    // const { regenerateAiSummary } = await import('@/ai/flows/regenerate-ai-summary');
    // const result = await regenerateAiSummary({ 
    //   eventId: event.id, 
    //   eventTitle: event.title, 
    //   eventDescription: event.description 
    // });
    // console.log("New summary:", result.summaryAI);
    // In a real app, you would update the database and revalidate this page.
  }
  
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <Image
                src={event.imageUrl.replace('/400/250', '/800/400')}
                alt={event.title}
                width={800}
                height={400}
                className="w-full h-auto object-cover rounded-lg shadow-lg"
                data-ai-hint={event.imageHint}
              />
            </div>

            <Badge variant="secondary" className="mb-4">{event.category}</Badge>
            <h1 className="text-4xl font-bold font-headline text-civic-blue mb-4">{event.title}</h1>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground mb-6">
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> <span>{event.date}</span></div>
              <Separator orientation="vertical" className="h-4 hidden sm:block" />
              <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> <span>{event.time}</span></div>
              <Separator orientation="vertical" className="h-4 hidden sm:block" />
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> <span>{event.location}</span></div>
            </div>

            <Separator className="my-8" />
            
            <article className="prose prose-lg max-w-none text-foreground prose-h2:font-semibold prose-h2:text-2xl prose-h2:mb-4">
              <h2>About this event</h2>
              <p>{event.description}</p>
            </article>
          </div>

          <aside className="lg:col-span-1 space-y-8">
            <Card className="overflow-hidden sticky top-24">
              <CardHeader className="bg-primary text-primary-foreground p-6">
                <CardTitle>Register Now!</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-6">Ready to make a difference? Register for this event to get involved.</p>
                <Button size="lg" className="w-full">Register</Button>
              </CardContent>
            </Card>

            {event.summaryAI && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-civic-blue" />
                      <CardTitle className="text-xl">AI Summary</CardTitle>
                    </div>
                    <form action={handleRegenerateSummary}>
                      <Button variant="ghost" size="icon" type="submit" aria-label="Regenerate AI Summary">
                        <RefreshCw className="w-4 h-4" />
                      </Button>
                    </form>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="italic text-muted-foreground">{event.summaryAI}</p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Building className="w-5 h-5 text-muted-foreground" />
                  <CardTitle className="text-xl">Organized By</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <Link href={`/organizations/${event.organization.id}`} className="flex items-center gap-4 group">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={event.organization.logoUrl} alt={event.organization.name} data-ai-hint={event.organization.logoHint}/>
                    <AvatarFallback>{event.organization.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-civic-blue transition-colors">{event.organization.name}</h3>
                    <p className="text-sm text-muted-foreground">View Profile</p>
                  </div>
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
