// src/pages/ProjectDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import TaskCard from '@/components/TaskCard';
import CreateTaskModal from '@/components/CreateTaskModal';
import { getProjectById, getTasksByProject, dummyTasks } from '@/data/dummyData';
import { ArrowLeft, Calendar, MapPin, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const project = getProjectById(id);
  const [tasks, setTasks] = useState(getTasksByProject(id));
  const [createTaskOpen, setCreateTaskOpen] = useState(false);

  // Sync tasks when dummyTasks changes
  useEffect(() => {
    setTasks(getTasksByProject(id));
  }, [dummyTasks.length, id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Project Not Found</h2>
          <Button 
            onClick={() => navigate(-1)}
            className="h-11 px-5 text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const totalTasks = tasks.length;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Progress':
        return 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white';
      case 'Completed':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'Pending':
        return 'bg-gradient-to-r from-amber-500 to-amber-600 text-white';
      default:
        return 'bg-gradient-to-r from-gray-400 to-gray-500 text-white';
    }
  };

  const handleTaskCreated = () => {
    setTasks(getTasksByProject(id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-6">
        <div className="max-w-7xl mx-auto">
          <Button 
            onClick={() => navigate(-1)} 
            variant="ghost" 
            className="mb-3 h-10 px-4 text-sm font-medium text-gray-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{project.name}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto space-y-8">
        {/* Project Details Card */}
        <Card className="bg-white/85 backdrop-blur-xl shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 pb-5">
            <CardTitle className="text-xl font-bold text-gray-900">Project Details</CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-600">Location</p>
                <div className="flex items-center text-sm">
                  <MapPin className="w-4 h-4 mr-2 text-indigo-600" />
                  <p className="font-semibold text-gray-900">{project.location}</p>
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-600">Type</p>
                <Badge variant="outline" className="text-xs font-medium border-gray-300 text-gray-700 bg-gray-50">
                  {project.type}
                </Badge>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-600">Duration</p>
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-purple-600" />
                  <p className="font-semibold text-gray-900">
                    {project.startDate} – {project.endDate || 'Ongoing'}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-600">Status</p>
                <Badge className={`${getStatusBadge(project.status)} text-xs font-medium px-2.5 py-0.5 rounded-full`}>
                  {project.status}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <p className="text-xs font-medium text-gray-600">Overall Progress</p>
                <p className="text-lg font-bold text-gray-900">{project.progress}%</p>
              </div>
              <Progress 
                value={project.progress} 
                className="h-2 bg-gray-100"
                indicatorClassName="bg-gradient-to-r from-indigo-500 to-purple-500"
              />
            </div>

            <div className="pt-2">
              <p className="text-xs font-medium text-gray-600 mb-1">Tasks Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {completedTasks} <span className="text-lg text-gray-500">/ {totalTasks}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Tasks Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Project Tasks</h2>
            {user?.role === 'manager' && (
              <Button
                onClick={() => setCreateTaskOpen(true)}
                className="h-10 px-4 text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl shadow-md transition-all"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Add Task
              </Button>
            )}
          </div>

          {tasks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map(task => (
                <TaskCard key={task.id} task={task} showActions={user?.role === 'member'} />
              ))}
            </div>
          ) : (
            <Card className="bg-white/80 backdrop-blur-xl border-0 rounded-xl p-8">
              <CardContent className="text-center">
                <p className="text-base text-gray-600">No tasks assigned to this project yet.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Create Task Modal */}
      <CreateTaskModal
        projectId={project.id}
        open={createTaskOpen}
        onOpenChange={setCreateTaskOpen}
        onCreated={handleTaskCreated}
      />
    </div>
  );
};

export default ProjectDetails;