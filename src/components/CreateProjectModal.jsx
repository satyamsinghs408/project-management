// src/components/CreateProjectModal.jsx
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
import { dummyProjects } from '@/data/dummyData';

export default function CreateProjectModal({ open, onOpenChange, onCreated }) {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: '',
    location: '',
    type: '',
    startDate: '',
    endDate: '',
  });

  const handleSubmit = () => {
    if (!form.name || !form.location || !form.type) {
      toast({ title: 'Missing fields', description: 'Name, Location and Type are required.', variant: 'destructive' });
      return;
    }

    const newId = Math.max(...dummyProjects.map(p => p.id), 0) + 1;
    const newProject = {
      id: newId,
      name: form.name,
      location: form.location,
      type: form.type,
      startDate: form.startDate || null,
      endDate: form.endDate || null,
      status: 'Pending',
      progress: 0,
    };

    dummyProjects.push(newProject);               // persist in-memory
    onCreated?.(newProject);                      // optional callback
    toast({ title: 'Project created', description: `${form.name} added.` });

    setForm({ name: '', location: '', type: '', startDate: '', endDate: '' });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-xl border-0 rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">Create New Project</DialogTitle>
          <DialogDescription className="text-gray-600">
            Fill in the basic details to onboard a project.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="proj-name">Project Name *</Label>
            <Input
              id="proj-name"
              placeholder="e.g., Electrical Grid Upgrade"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="h-11 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="proj-loc">Location *</Label>
            <Input
              id="proj-loc"
              placeholder="e.g., Mumbai, India"
              value={form.location}
              onChange={e => setForm({ ...form, location: e.target.value })}
              className="h-11 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="proj-type">Project Type *</Label>
            <Select value={form.type} onValueChange={v => setForm({ ...form, type: v })}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Electrical">Electrical</SelectItem>
                <SelectItem value="Civil">Civil</SelectItem>
                <SelectItem value="Labor">Labor</SelectItem>
                <SelectItem value="Mechanical">Mechanical</SelectItem>
                <SelectItem value="IT">IT</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="proj-start">Start Date</Label>
              <Input
                id="proj-start"
                type="date"
                value={form.startDate}
                onChange={e => setForm({ ...form, startDate: e.target.value })}
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proj-end">End Date</Label>
              <Input
                id="proj-end"
                type="date"
                value={form.endDate}
                onChange={e => setForm({ ...form, endDate: e.target.value })}
                className="h-11 rounded-xl"
              />
            </div>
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
            Create Project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}