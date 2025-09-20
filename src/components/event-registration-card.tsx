'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

type EventRegistrationCardProps = {
  eventId: string;
};

export default function EventRegistrationCard({ eventId }: EventRegistrationCardProps) {
  const { toast } = useToast();
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = () => {
    // In a real app, you would handle the registration logic here,
    // like making an API call to register the user for the event.
    console.log(`Registering for event ${eventId}`);
    
    setIsRegistered(true);

    toast({
      title: 'Registration Successful!',
      description: "You're all signed up. We've sent details to your email.",
    });
  };

  return (
    <Card className="overflow-hidden sticky top-24">
      <CardHeader className="bg-primary text-primary-foreground p-6">
        <CardTitle>Register Now!</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {isRegistered ? (
          <div className="flex flex-col items-center justify-center text-center h-full gap-4">
            <CheckCircle className="w-12 h-12 text-green-500" />
            <h3 className="text-xl font-semibold">You&apos;re Registered!</h3>
            <p className="text-muted-foreground">
              Thank you for volunteering. A confirmation has been sent to your email.
            </p>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground mb-6">
              Ready to make a difference? Register for this event to get involved.
            </p>
            <Button size="lg" className="w-full" onClick={handleRegister}>
              Register
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
