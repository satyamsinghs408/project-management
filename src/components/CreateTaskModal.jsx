// src/components/CreateTaskModal.jsx
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { dummyTasks, dummyUsers } from '@/data/dummyData';
import eventBus from '@/utils/eventBus';

export default function CreateTaskModal({ projectId, open, onOpenChange, onCreated }) {
  const { toast } = useToast();
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'Medium',
    dueDate: '',
  });

  const teamMembers = dummyUsers.filter(u => u.role === 'member');

  const handleSubmit = () => {
    if (!form.title || !form.assignedTo || !form.dueDate) {
      toast({ title: 'Missing fields', description: 'Title, assignee, and due date are required.', variant: 'destructive' });
      return;
    }

    const newId = Math.max(...dummyTasks.map(t => t.id), 0) + 1;
    const assignee = dummyUsers.find(u => u.id === parseInt(form.assignedTo));

    const newTask = {
      id: newId,
      projectId: parseInt(projectId),
      title: form.title,
      description: form.description || 'No description',
      assignedTo: parseInt(form.assignedTo),
      assignedToName: assignee.name,
      status: 'Pending',
      priority: form.priority,
      dueDate: form.dueDate,
    };

    dummyTasks.push(newTask);
    eventBus.emit('task-created', newTask);
    onCreated?.(newTask);
    toast({ title: 'Task created', description: `Assigned to ${assignee.name}` });

    setForm({ title: '', description: '', assignedTo: '', priority: 'Medium', dueDate: '' });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-xl border-0 rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">Create New Task</DialogTitle>
          <DialogDescription className="text-gray-600">
            Assign a task to a team member.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Task Title *</Label>
            <Input
              id="task-title"
              placeholder="e.g., Install main panel"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              className="h-11 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-desc">Description</Label>
            <Input
              id="task-desc"
              placeholder="Optional details"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              className="h-11 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-assignee">Assign To *</Label>
            <Select value={form.assignedTo} onValueChange={v => setForm({ ...form, assignedTo: v })}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue placeholder="Select team member" />
              </SelectTrigger>
              <SelectContent>
                {teamMembers.map(member => (
                  <SelectItem key={member.id} value={member.id.toString()}>
                    {member.name} ({member.role})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-priority">Priority</Label>
            <Select value={form.priority} onValueChange={v => setForm({ ...form, priority: v })}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-due">Due Date *</Label>
            <Input
              id="task-due"
              type="date"
              value={form.dueDate}
              onChange={e => setForm({ ...form, dueDate: e.target.value })}
              className="h-11 rounded-xl"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="rounded-xl">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl"
          >
            Create Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}