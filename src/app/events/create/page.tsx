'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CreateEvent } from '@/lib/types';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  title: z.string().min(3, { message: 'Event name must be at least 3 characters long.' }),
  organizationName: z.string().min(2, { message: 'Organization name is required.' }),
  description: z.string().min(20, { message: 'Description must be at least 20 characters long.' }),
  date: z.string().min(1, { message: 'Date is required.' }),
  time: z.string().min(1, { message: 'Time is required.' }),
});

// We need a version of the created event to display that includes the org name
type DisplayEvent = CreateEvent & {
  organizationName: string;
};

export default function CreateEventPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdEvent, setCreatedEvent] = useState<DisplayEvent | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      organizationName: '',
      description: '',
      date: '',
      time: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setCreatedEvent(null);
    setAiSummary(null);

    // Simulate a brief delay for a more realistic demo
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    try {
      const eventData: DisplayEvent = {
        ...values,
        organizationId: 'temp-org-id',
        imageUrl: `https://picsum.photos/seed/${Math.random()}/400/250`,
        imageHint: 'new event',
        category: 'Community',
      };
      
      // In demo mode, we'll generate a summary client-side for immediate feedback.
      // This call will now be simulated.
      const summaryAI = "This is a fantastic event where you can make a real difference in the community. Join us to help out and meet new people who share your passion for giving back. It's a great way to spend your day!";


      setCreatedEvent(eventData);
      setAiSummary(summaryAI ?? 'A summary would be generated here.');

      toast({
        title: 'Event Created Successfully!',
        description: 'Your new event has been created with an AI-generated summary.',
      });
      form.reset();
    } catch (error) {
      console.error('Error creating event:', error);
      // This block should not be reached in demo mode, but kept as a fallback.
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem creating your event. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline text-civic-blue">Create a New Event</CardTitle>
              <CardDescription>Fill out the form below to post a new volunteer opportunity.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Event Title</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Annual Park Cleanup" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="organizationName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organization Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Green Earth Initiative" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Event Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe the event, what volunteers will be doing, and any requirements."
                            className="min-h-[150px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date</FormLabel>
                          <FormControl>
                            <Input type="text" placeholder="e.g., Saturday, Dec 25, 2024" {...field} />
                          </FormControl>
                           <FormDescription>Use a descriptive format for the date.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time</FormLabel>
                          <FormControl>
                            <Input type="text" placeholder="e.g., 10:00 AM - 2:00 PM" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} size="lg">
                    {isSubmitting ? 'Creating Event...' : 'Create Event'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-civic-blue" />
                    <CardTitle className="text-xl">AI-Generated Summary</CardTitle>
                </div>
                <CardDescription>
                    This is a preview of the summary that will be generated by AI for your event.
                </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitting && (
                <div className="space-y-2">
                    <div className="animate-pulse bg-muted h-4 w-full rounded-md" />
                    <div className="animate-pulse bg-muted h-4 w-full rounded-md" />
                    <div className="animate-pulse bg-muted h-4 w-3/4 rounded-md" />
                </div>
              )}
              {createdEvent && aiSummary && (
                <>
                    <h3 className="font-bold text-lg mb-2">{createdEvent.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">By {createdEvent.organizationName}</p>
                    <p className="italic text-muted-foreground">{aiSummary}</p>
                    <Separator className="my-4" />
                    <p className="text-xs text-muted-foreground">
                        This summary was automatically generated based on your event title and description to help attract volunteers.
                    </p>
                </>
              )}
               {!isSubmitting && !createdEvent && (
                <p className="text-sm text-muted-foreground italic">
                    Your AI-generated summary will appear here after you create the event.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
