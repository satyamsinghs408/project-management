import { useState, useEffect } from 'react';               // both hooks
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TaskCard from '@/components/TaskCard';
import { getTasksByUser, dummyTasks } from '@/data/dummyData'; // functions + array
import { LogOut, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import eventBus from '@/utils/eventBus';

const TeamMemberDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(getTasksByUser(user?.id));

  useEffect(() => {
    const update = () => setTasks(getTasksByUser(user?.id));
    eventBus.on('task-created', update);
    return () => eventBus.off('task-created', update);
  }, [user?.id]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleTaskStatusChange = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-lg text-gray-600">Welcome back, {user?.name}</p>
          </div>
          <Button
            onClick={handleLogout}
            className="h-12 px-6 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">Pending Tasks</CardTitle>
              <AlertCircle className="h-6 w-6 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{pendingTasks}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">In Progress</CardTitle>
              <Clock className="h-6 w-6 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{inProgressTasks}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">Completed</CardTitle>
              <CheckSquare className="h-6 w-6 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{completedTasks}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="all" className="space-y-5">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 bg-white/90 backdrop-blur-xl border-0 rounded-xl p-1 shadow-md">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all text-xs md:text-sm"
            >
              All Tasks
            </TabsTrigger>
            <TabsTrigger 
              value="pending" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all text-xs md:text-sm"
            >
              Pending
            </TabsTrigger>
            <TabsTrigger 
              value="progress" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all text-xs md:text-sm"
            >
              In Progress
            </TabsTrigger>
            <TabsTrigger 
              value="completed" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all text-xs md:text-sm"
            >
              Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  showActions
                  onStatusChange={handleTaskStatusChange}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pending" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.filter(t => t.status === 'Pending').map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  showActions
                  onStatusChange={handleTaskStatusChange}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progress" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.filter(t => t.status === 'In Progress').map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  showActions
                  onStatusChange={handleTaskStatusChange}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.filter(t => t.status === 'Completed').map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default TeamMemberDashboard;