import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline text-civic-blue">
            Welcome to your Dashboard!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This is your personal dashboard. From here, you can manage your
            volunteer activities, track your impact, and discover new
            opportunities.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>My Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p>You have 2 upcoming events.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Hours Volunteered</CardTitle>
              </CardHeader>
              <CardContent>
                <p>You have logged 12 hours.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>My Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Complete your profile to get matched.</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
