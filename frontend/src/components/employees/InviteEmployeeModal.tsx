import React, { useState } from 'react';
import { X, UserPlus, Sparkles } from 'lucide-react';
import { EmployeeItem, EmployeeStatus } from '../../types/employees';

interface InviteEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (employee: Omit<EmployeeItem, 'id' | 'initials' | 'employeeId'>) => void;
}

export const InviteEmployeeModal: React.FC<InviteEmployeeModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [name, setName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [designation, setDesignation] = useState('Backend Developer');
  const [team, setTeam] = useState('Backend Development');
  const [status, setStatus] = useState<EmployeeStatus>('Active');
  const [joinDate, setJoinDate] = useState('Nov 27, 2026');

  if (!isOpen) return null;

  const getDesignationBadge = (desig: string) => {
    switch (desig) {
      case 'Backend Developer':
        return { bg: '#dbeafe', text: '#1d4ed8' };
      case 'Frontend Developer':
        return { bg: '#e2efe8', text: '#124337' };
      case 'UI/UX Designer':
        return { bg: '#ede9fe', text: '#6d28d9' };
      case 'QA Engineer':
        return { bg: '#fef3c7', text: '#b45309' };
      case 'DevOps Engineer':
        return { bg: '#e0f2fe', text: '#0369a1' };
      case 'Project Manager':
        return { bg: '#dcfce7', text: '#15803d' };
      default:
        return { bg: '#e2efe8', text: '#124337' };
    }
  };

  const getTeamIcon = (teamName: string): EmployeeItem['teamIcon'] => {
    switch (teamName) {
      case 'Backend Development':
        return 'server';
      case 'Frontend Development':
        return 'code';
      case 'UI/UX Design':
        return 'design';
      case 'Quality Assurance':
        return 'qa';
      case 'DevOps & Infrastructure':
        return 'devops';
      case 'Project Management':
        return 'management';
      default:
        return 'code';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const emailValue =
      workEmail.trim() ||
      `${name.toLowerCase().replace(/\s+/g, '.')}@florenceone.com`;

    onSave({
      name: name.trim(),
      designation,
      designationBadge: getDesignationBadge(designation),
      team,
      teamIcon: getTeamIcon(team),
      workEmail: emailValue,
      status,
      joinDate: joinDate || 'Nov 27, 2026',
      productivity: Math.floor(Math.random() * 15) + 85
    });

    setName('');
    setWorkEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#fdfbf7] rounded-2xl border border-[#e8ded3] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="bg-[#0c342b] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-[#34d399]" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Invite New Employee</h3>
              <p className="text-[11px] text-[#a0b5aa]">Add a team member to Florence One</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Arun Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">Work Email</label>
            <input
              type="email"
              placeholder="e.g. arun@florenceone.com"
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Designation</label>
              <select
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              >
                <option value="Backend Developer">Backend Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
                <option value="QA Engineer">QA Engineer</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
                <option value="Project Manager">Project Manager</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Team</label>
              <select
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              >
                <option value="Backend Development">Backend Development</option>
                <option value="Frontend Development">Frontend Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Quality Assurance">Quality Assurance</option>
                <option value="DevOps & Infrastructure">DevOps & Infrastructure</option>
                <option value="Project Management">Project Management</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EmployeeStatus)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#11241c] mb-1">Join Date</label>
              <input
                type="text"
                placeholder="e.g. Nov 27, 2026"
                value={joinDate}
                onChange={(e) => setJoinDate(e.target.value)}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
              />
            </div>
          </div>

          {/* Tips */}
          <div className="p-3 rounded-xl bg-[#eaf4ee] border border-[#d2e6da] flex items-center gap-2.5 text-xs text-[#124337]">
            <Sparkles className="w-4 h-4 text-[#10b981] flex-shrink-0" />
            <span>Florence One will assign the next available ID and send work credentials.</span>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#f0eae1]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#71887c] hover:text-[#11241c] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs sm:text-sm font-semibold bg-[#0c342b] text-white rounded-xl hover:bg-[#154e41] transition-colors shadow-sm cursor-pointer"
            >
              Add Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
