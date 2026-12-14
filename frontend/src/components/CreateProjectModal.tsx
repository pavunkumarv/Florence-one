import React, { useState } from 'react';
import { X, Calendar, DollarSign, UserCheck, Briefcase } from 'lucide-react';
import { ProjectItem } from '../types';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newProject: Omit<ProjectItem, 'id' | 'code'>) => void;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [deadline, setDeadline] = useState('15 Nov 2026');
  const [category, setCategory] = useState<ProjectItem['categoryIcon']>('code');
  const [budget, setBudget] = useState('₹1,50,000');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name,
      client: client || 'Internal Client',
      progress: 0,
      status: 'In Progress',
      deadline,
      categoryIcon: category,
      team: [
        {
          id: 'u-sa',
          name: 'Super Admin',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces'
        }
      ]
    });

    setName('');
    setClient('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl w-full max-w-lg border border-[#eedfd1] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0e6d8] bg-[#fff8ef]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0b3d2e] text-white flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#11241c]">Create New Project</h3>
              <p className="text-xs text-[#5f756a]">Set up project scope, deadlines & team</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#718579] hover:text-[#11241c] hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">
              Project Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. AI Customer Support Agent"
              className="w-full px-3.5 py-2 text-sm bg-white border border-[#e2d5c5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/20 focus:border-[#0b3d2e] transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">
                Client / Organization
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="e.g. TechNova Ltd."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#e2d5c5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/20 focus:border-[#0b3d2e]"
                />
                <UserCheck className="w-4 h-4 text-[#718579] absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">
                Deadline
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#e2d5c5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/20 focus:border-[#0b3d2e]"
                />
                <Calendar className="w-4 h-4 text-[#718579] absolute left-3 top-2.5" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">
                Budget (INR)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#e2d5c5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/20 focus:border-[#0b3d2e]"
                />
                <DollarSign className="w-4 h-4 text-[#718579] absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectItem['categoryIcon'])}
                className="w-full px-3 py-2 text-sm bg-white border border-[#e2d5c5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/20 focus:border-[#0b3d2e]"
              >
                <option value="code">Web / Engineering</option>
                <option value="mobile">Mobile Application</option>
                <option value="design">UI/UX Redesign</option>
                <option value="server">Cloud / Infrastructure</option>
              </select>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#f0e6d8]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#52685d] hover:text-[#11241c] hover:bg-[#fff8ef] rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-[#0b3d2e] hover:bg-[#124e3c] rounded-xl transition-all shadow-sm"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
