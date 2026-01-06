// src/pages/AdminDashboard.jsx   (or wherever your AdminDashboard lives)
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProjectCard from '@/components/ProjectCard';
import CreateProjectModal from '@/components/CreateProjectModal';
import { dummyProjects, dummyTasks } from '@/data/dummyData';
import { LogOut, FolderKanban, CheckSquare, Users, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [projects, setProjects] = useState(dummyProjects);   // local copy to refresh UI

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const totalProjects = projects.length;
  const totalTasks = dummyTasks.length;
  const completedTasks = dummyTasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = dummyTasks.filter(t => t.status === 'In Progress').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-lg text-gray-600">Welcome back, {user?.name}</p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setModalOpen(true)}
              className="h-12 px-6 text-base font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Project
            </Button>

            <Button
              onClick={handleLogout}
              className="h-12 px-6 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {/* ... your 4 stat cards (unchanged) ... */}
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">Total Projects</CardTitle>
              <FolderKanban className="h-6 w-6 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{totalProjects}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">Total Tasks</CardTitle>
              <CheckSquare className="h-6 w-6 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{totalTasks}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">Completed Tasks</CardTitle>
              <CheckSquare className="h-6 w-6 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{completedTasks}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-xl shadow-xl border-0 rounded-xl p-1">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-semibold text-gray-700">In Progress</CardTitle>
              <Users className="h-6 w-6 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-gray-900">{inProgressTasks}</div>
            </CardContent>
          </Card>
        </div>

        {/* Projects List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </main>

      {/* Modal */}
      <CreateProjectModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onCreated={newProj => setProjects([...projects, newProj])}
      />
    </div>
  );
};

export default AdminDashboard;