import React, { useState, useEffect } from 'react';
import {
  X,
  Mail,
  Briefcase,
  Layers,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Save
} from 'lucide-react';
import { EmployeeItem, EmployeeStatus } from '../../types/employees';

// ==================== VIEW MODAL ====================
interface ViewEmployeeModalProps {
  employee: EmployeeItem | null;
  isOpen: boolean;
  onClose: () => void;
  onEditClick: (emp: EmployeeItem) => void;
}

export const ViewEmployeeModal: React.FC<ViewEmployeeModalProps> = ({
  employee,
  isOpen,
  onClose,
  onEditClick
}) => {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#fdfbf7] rounded-2xl border border-[#e8ded3] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="bg-[#0c342b] px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm text-[#34d399] border border-white/20">
              {employee.initials}
            </div>
            <div>
              <h3 className="text-base font-bold leading-tight">{employee.name}</h3>
              <p className="text-xs text-[#a0b5aa] font-mono mt-0.5">{employee.employeeId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Details */}
        <div className="p-6 space-y-4">
          {/* Status & Productivity row */}
          <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[#faf6f1] border border-[#e8ded3]">
            <div>
              <div className="text-[11px] text-[#71887c] font-medium uppercase tracking-wider">Status</div>
              <div className="mt-1">
                {employee.status === 'Active' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#e2efe8] text-[#124337]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>Active</span>
                  </span>
                ) : employee.status === 'On Leave' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#ffedd5] text-[#c2410c]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
                    <span>On Leave</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#f1f5f9] text-[#64748b]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#94a3b8]" />
                    <span>Inactive</span>
                  </span>
                )}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-[#71887c] font-medium uppercase tracking-wider">Productivity</div>
              <div className="mt-1 flex items-center gap-1 text-sm font-bold text-[#11241c]">
                <TrendingUp className="w-4 h-4 text-[#10b981]" />
                <span>{employee.productivity || 92}%</span>
              </div>
            </div>
          </div>

          {/* Key fields */}
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#f0eae1]">
              <span className="text-[#6c8577] flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#8fa397]" />
                <span>Designation</span>
              </span>
              <span
                className="px-2.5 py-0.5 rounded-md font-semibold text-xs"
                style={{
                  backgroundColor: employee.designationBadge.bg,
                  color: employee.designationBadge.text
                }}
              >
                {employee.designation}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[#f0eae1]">
              <span className="text-[#6c8577] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#8fa397]" />
                <span>Team</span>
              </span>
              <span className="font-semibold text-[#11241c]">{employee.team}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[#f0eae1]">
              <span className="text-[#6c8577] flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8fa397]" />
                <span>Work Email</span>
              </span>
              <span className="font-mono text-xs font-medium text-[#11241c] select-all">
                {employee.workEmail}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[#f0eae1]">
              <span className="text-[#6c8577] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#8fa397]" />
                <span>Join Date</span>
              </span>
              <span className="font-medium text-[#11241c]">{employee.joinDate || 'Jan 15, 2024'}</span>
            </div>
          </div>

          {/* Footer action buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#71887c] hover:text-[#11241c] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onEditClick(employee);
              }}
              className="px-4 py-2 rounded-xl bg-[#0c342b] text-white text-xs font-semibold hover:bg-[#154e41] transition-colors cursor-pointer"
            >
              Edit Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== EDIT MODAL ====================
interface EditEmployeeModalProps {
  employee: EmployeeItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: EmployeeItem) => void;
}

export const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({
  employee,
  isOpen,
  onClose,
  onSave
}) => {
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [team, setTeam] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [status, setStatus] = useState<EmployeeStatus>('Active');

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setDesignation(employee.designation);
      setTeam(employee.team);
      setWorkEmail(employee.workEmail);
      setStatus(employee.status);
    }
  }, [employee]);

  if (!isOpen || !employee) return null;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      ...employee,
      name: name.trim(),
      designation,
      designationBadge: getDesignationBadge(designation),
      team,
      workEmail: workEmail.trim(),
      status
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#fdfbf7] rounded-2xl border border-[#e8ded3] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
        <div className="bg-[#0c342b] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <h3 className="text-sm font-bold">Edit Employee: {employee.employeeId}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">Employee Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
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

          <div>
            <label className="block text-xs font-semibold text-[#11241c] mb-1">Work Email</label>
            <input
              type="email"
              required
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] focus:outline-hidden focus:border-[#0c342b]"
            />
          </div>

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
              className="px-5 py-2 text-xs sm:text-sm font-semibold bg-[#0c342b] text-white rounded-xl hover:bg-[#154e41] transition-colors shadow-sm cursor-pointer inline-flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==================== DELETE CONFIRMATION MODAL ====================
interface DeleteEmployeeModalProps {
  employee: EmployeeItem | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (emp: EmployeeItem) => void;
}

export const DeleteEmployeeModal: React.FC<DeleteEmployeeModalProps> = ({
  employee,
  isOpen,
  onClose,
  onConfirm
}) => {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#fdfbf7] rounded-2xl border border-[#e8ded3] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-3">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-[#11241c]">Delete Employee</h3>
        <p className="text-xs text-[#6e8578] mt-1.5 leading-relaxed">
          Are you sure you want to remove <span className="font-semibold text-[#11241c]">{employee.name}</span> ({employee.employeeId}) from Florence One directory?
        </p>

        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#e2d8cb] text-xs font-semibold text-[#5a7266] hover:bg-[#faf4ee] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm(employee);
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Delete Employee
          </button>
        </div>
      </div>
    </div>
  );
};
