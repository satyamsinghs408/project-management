import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderKanban, Users, CheckSquare } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Project Management System</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Welcome to Your Project Hub</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Manage projects, assign tasks, and track progress all in one place
          </p>
          <Button onClick={() => navigate('/login')} size="lg">
            Get Started
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <FolderKanban className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Project Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Create and manage multiple projects with detailed tracking and progress monitoring
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CheckSquare className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Task Assignment</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Assign tasks to team members with priority levels and due dates
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Team Collaboration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Real-time updates and status tracking for seamless team collaboration
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Index;
