import React, { useState } from 'react';
import { Home, Plus, Users } from 'lucide-react';
import { EmployeeTopCards } from './EmployeeTopCards';
import { EmployeesTable } from './EmployeesTable';
import { InviteEmployeeModal } from './InviteEmployeeModal';
import {
  ViewEmployeeModal,
  EditEmployeeModal,
  DeleteEmployeeModal
} from './EmployeeDetailModals';
import { initialEmployees } from '../../data/employeesData';
import { EmployeeItem } from '../../types/employees';

interface EmployeesViewProps {
  onNavigateHome?: () => void;
  onNotify?: (msg: string) => void;
}

export const EmployeesView: React.FC<EmployeesViewProps> = ({
  onNavigateHome,
  onNotify
}) => {
  const [employees, setEmployees] = useState<EmployeeItem[]>(initialEmployees);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [viewingEmp, setViewingEmp] = useState<EmployeeItem | null>(null);
  const [editingEmp, setEditingEmp] = useState<EmployeeItem | null>(null);
  const [deletingEmp, setDeletingEmp] = useState<EmployeeItem | null>(null);

  // Invite handler
  const handleInviteEmployee = (
    newEmpData: Omit<EmployeeItem, 'id' | 'initials' | 'employeeId'>
  ) => {
    const nextNum = employees.length + 1;
    const padded = String(nextNum).padStart(3, '0');
    const newEmployeeId = `FLO-${padded}`;
    const initials = newEmpData.name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    const newEmp: EmployeeItem = {
      ...newEmpData,
      id: String(nextNum),
      employeeId: newEmployeeId,
      initials
    };

    setEmployees([newEmp, ...employees]);
    onNotify?.(`Added ${newEmp.name} (${newEmp.employeeId}) to directory!`);
  };

  // Edit handler
  const handleSaveEdit = (updated: EmployeeItem) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === updated.id ? updated : emp))
    );
    onNotify?.(`Updated profile for ${updated.name} (${updated.employeeId})`);
  };

  // Delete handler
  const handleConfirmDelete = (emp: EmployeeItem) => {
    setEmployees((prev) => prev.filter((item) => item.id !== emp.id));
    onNotify?.(`Removed ${emp.name} from directory.`);
  };

  return (
    <div className="relative p-6 sm:p-8 max-w-[1380px] w-full mx-auto space-y-6 pb-14 animate-in fade-in">
      {/* Decorative Organic Gradient Ribbons in Header Background */}
      <div className="absolute top-0 right-12 w-[520px] h-48 opacity-40 pointer-events-none -z-10 overflow-hidden">
        <svg viewBox="0 0 500 200" fill="none" className="w-full h-full">
          <path
            d="M 50 10 C 150 90, 250 10, 450 180 C 480 200, 520 150, 480 80 C 440 20, 280 150, 180 50 Z"
            fill="url(#organicGradientEmployees)"
          />
          <defs>
            <linearGradient id="organicGradientEmployees" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0c342b" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 1. Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-[#71887c]">
        <button
          onClick={onNavigateHome}
          className="hover:text-[#11241c] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Home className="w-4 h-4 text-[#71887c]" />
        </button>
        <span className="text-[#a5b8ad]">/</span>
        <span className="hover:text-[#11241c] transition-colors">Workspace</span>
        <span className="text-[#a5b8ad]">/</span>
        <span className="font-semibold text-[#11241c]">Employees</span>
      </nav>

      {/* 2. Top Header Title & Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#e8f4ed] flex items-center justify-center flex-shrink-0 text-[#124337] shadow-xs">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#11241c] tracking-tight font-display leading-tight">
              Employees
            </h1>
            <p className="text-xs sm:text-sm text-[#5a7266] mt-1 font-normal">
              Manage your team members, roles and productivity.
            </p>
          </div>
        </div>

        <div>
          <button
            onClick={() => setIsInviteModalOpen(true)}
            className="h-10 px-4 rounded-xl bg-[#0c342b] text-white text-xs sm:text-sm font-semibold hover:bg-[#144f41] transition-colors shadow-xs cursor-pointer inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Invite Employee</span>
          </button>
        </div>
      </div>

      {/* 3. Top 4 Metric Cards matching user template:
          - Total Employees (48, ↑ 2%, wave)
          - Overall Productivity (92%, ↑ 5%, wave)
          - Employee Status (Donut chart with 48 Total in center, On Projects 60%, Unassigned 15%, On Leave 13%, Inactive 12%)
          - Top Performer This Month (Trophy icon, Arjun Kumar, 96% Productivity, ↑ 12%)
      */}
      <EmployeeTopCards totalCount={employees.length} />

      {/* 4. Full Width Employees Table with Replaced Columns:
          - EMPLOYEE ID (e.g. FLO-001)
          - EMPLOYEE NAME (e.g. Arun Kumar)
          - DESIGNATION (e.g. Backend Developer)
          - TEAM (e.g. Backend Development)
          - WORK EMAIL (e.g. arun@florenceone.com)
          - STATUS (e.g. Active)
          - ACTIONS (View / Edit / Delete)
      */}
      <EmployeesTable
        employees={employees}
        onViewEmployee={(emp) => setViewingEmp(emp)}
        onEditEmployee={(emp) => setEditingEmp(emp)}
        onDeleteEmployee={(emp) => setDeletingEmp(emp)}
      />

      {/* Modals */}
      <InviteEmployeeModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onSave={handleInviteEmployee}
      />

      <ViewEmployeeModal
        employee={viewingEmp}
        isOpen={!!viewingEmp}
        onClose={() => setViewingEmp(null)}
        onEditClick={(emp) => setEditingEmp(emp)}
      />

      <EditEmployeeModal
        employee={editingEmp}
        isOpen={!!editingEmp}
        onClose={() => setEditingEmp(null)}
        onSave={handleSaveEdit}
      />

      <DeleteEmployeeModal
        employee={deletingEmp}
        isOpen={!!deletingEmp}
        onClose={() => setDeletingEmp(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
