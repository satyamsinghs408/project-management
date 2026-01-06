import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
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

  return (
    <Card 
      className="cursor-pointer bg-white/90 backdrop-blur-xl border-0 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 group overflow-hidden"
      onClick={() => navigate(`/project/${project.id}`)}
    >
      <CardHeader className="pb-3 pt-4 px-4">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-base font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-700 transition-colors">
            {project.name}
          </CardTitle>
          <Badge 
            className={`${getStatusColor(project.status)} text-xs font-medium px-2 py-0.5 rounded-full shadow-sm`}
          >
            {project.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-4 pt-0 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <MapPin className="w-3.5 h-3.5 text-indigo-500" />
          <span className="truncate">{project.location}</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <Calendar className="w-3.5 h-3.5 text-purple-500" />
          <span className="truncate">{project.startDate} – {project.endDate}</span>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-600">Progress</span>
            <span className="font-semibold text-gray-900">{project.progress}%</span>
          </div>
          <Progress 
            value={project.progress} 
            className="h-1.5 bg-gray-100"
            indicatorClassName="bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </div>

        <div className="pt-1">
          <Badge 
            variant="outline" 
            className="text-xs font-medium border-gray-300 text-gray-700 bg-gray-50 px-2 py-0.5"
          >
            {project.type}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;