import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TaskCard = ({ task, showActions = false, onStatusChange }) => {
  const [currentStatus, setCurrentStatus] = useState(task.status);
  const { toast } = useToast();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-gradient-to-r from-red-500 to-red-600 text-white';
      case 'Medium':
        return 'bg-gradient-to-r from-amber-500 to-amber-600 text-white';
      case 'Low':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      default:
        return 'bg-gradient-to-r from-gray-400 to-gray-500 text-white';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'In Progress':
        return 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white';
      case 'Pending':
        return 'bg-gradient-to-r from-amber-500 to-amber-600 text-white';
      default:
        return 'bg-gradient-to-r from-gray-400 to-gray-500 text-white';
    }
  };

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus);
    if (onStatusChange) {
      onStatusChange(task.id, newStatus);
    }
    toast({
      title: "Status Updated",
      description: `Task marked as ${newStatus}`,
    });
  };

  return (
    <Card className="bg-white/90 backdrop-blur-xl border-0 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 group overflow-hidden">
      <CardHeader className="pb-3 pt-4 px-4">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-base font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-700 transition-colors">
            {task.title}
          </CardTitle>
          <Badge 
            className={`${getPriorityColor(task.priority)} text-xs font-medium px-2 py-0.5 rounded-full shadow-sm`}
          >
            {task.priority}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-4 pt-0 space-y-2.5">
        <p className="text-xs text-gray-600 line-clamp-2">{task.description}</p>
        
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <User className="w-3.5 h-3.5 text-indigo-500" />
          <span className="truncate">{task.assignedToName}</span>
        </div>
        
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <Calendar className="w-3.5 h-3.5 text-purple-500" />
          <span>Due: {task.dueDate}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600">Status:</span>
          <Badge 
            className={`${getStatusColor(currentStatus)} text-xs font-medium px-2 py-0.5 rounded-full shadow-sm`}
          >
            {currentStatus}
          </Badge>
        </div>

        {showActions && currentStatus !== 'Completed' && (
          <div className="flex gap-2 pt-2">
            <Button 
              size="sm" 
              onClick={() => handleStatusChange('In Progress')}
              disabled={currentStatus === 'In Progress'}
              className="h-8 text-xs font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg shadow-sm"
            >
              Start
            </Button>
            <Button 
              size="sm" 
              variant="secondary"
              onClick={() => handleStatusChange('Completed')}
              className="h-8 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg"
            >
              Complete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TaskCard;