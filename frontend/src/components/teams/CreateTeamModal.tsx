import React, { useState } from 'react';
import { X, Users, Sparkles } from 'lucide-react';
import { TeamItem } from '../../types/teams';

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (team: Omit<TeamItem, 'id'>) => void;
}

export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [iconType, setIconType] = useState<TeamItem['iconType']>('code');
  const [membersCount, setMembersCount] = useState<number>(4);
  const [utilization, setUtilization] = useState<number>(85);
  const [activeProjects, setActiveProjects] = useState<number>(1);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      description: description.trim() || 'Core engineering and operations',
      iconType,
      membersCount: Number(membersCount) || 1,
      utilization: Number(utilization) || 80,
      activeProjects: Number(activeProjects) || 1,
      status: 'Active'
    });

    setName('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#fdfbf7] rounded-2xl border border-[#e8ded3] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="bg-[#0c342b] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-[#34d399]" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Create New Team</h3>
              <p className="text-[11px] text-[#a0b5aa]">Set up a development or operational team</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">Team Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Mobile Engineering, Security & Compliance"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">Description / Focus</label>
            <input
              type="text"
              placeholder="e.g. iOS & Android cross-platform apps"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Team Category</label>
              <select
                value={iconType}
                onChange={(e) => setIconType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              >
                <option value="code">Frontend / Code</option>
                <option value="server">Backend / APIs</option>
                <option value="design">UI/UX Design</option>
                <option value="qa">Quality Assurance</option>
                <option value="devops">DevOps & Cloud</option>
                <option value="research">Product Research</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Members Count</label>
              <input
                type="number"
                min="1"
                max="100"
                value={membersCount}
                onChange={(e) => setMembersCount(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Active Projects</label>
              <input
                type="number"
                min="0"
                max="20"
                value={activeProjects}
                onChange={(e) => setActiveProjects(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Initial Utilization (%)</label>
              <input
                type="number"
                min="10"
                max="100"
                value={utilization}
                onChange={(e) => setUtilization(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              />
            </div>
          </div>

          {/* AI Helper tip */}
          <div className="p-3 rounded-xl bg-[#eaf4ee] border border-[#d2e6da] flex items-center gap-2.5 text-[11px] text-[#124337]">
            <Sparkles className="w-4 h-4 text-[#10b981] flex-shrink-0" />
            <span>Florence AI will automatically track workload balance across newly added members.</span>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#f0eae1]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#71887c] hover:text-[#11241c] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold bg-[#0c342b] text-white rounded-xl hover:bg-[#154e41] transition-colors shadow-sm cursor-pointer"
            >
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
