import React, { useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  Code2,
  Palette,
  Server,
  ShieldCheck,
  Briefcase,
  Cloud,
  FolderKanban
} from 'lucide-react';
import { EmployeeItem } from '../../types/employees';

interface EmployeesTableProps {
  employees: EmployeeItem[];
  onViewEmployee: (emp: EmployeeItem) => void;
  onEditEmployee: (emp: EmployeeItem) => void;
  onDeleteEmployee: (emp: EmployeeItem) => void;
}

export const EmployeesTable: React.FC<EmployeesTableProps> = ({
  employees,
  onViewEmployee,
  onEditEmployee,
  onDeleteEmployee
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'On Leave' | 'Inactive'>('All');
  const [sortBy, setSortBy] = useState<'id' | 'name' | 'designation' | 'team' | 'status'>('id');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const getTeamIcon = (teamIcon: EmployeeItem['teamIcon']) => {
    switch (teamIcon) {
      case 'code':
        return <Code2 className="w-3.5 h-3.5 text-[#11241c]" />;
      case 'design':
        return <Palette className="w-3.5 h-3.5 text-[#11241c]" />;
      case 'server':
        return <Server className="w-3.5 h-3.5 text-[#11241c]" />;
      case 'qa':
        return <ShieldCheck className="w-3.5 h-3.5 text-[#11241c]" />;
      case 'management':
        return <Briefcase className="w-3.5 h-3.5 text-[#11241c]" />;
      case 'devops':
        return <Cloud className="w-3.5 h-3.5 text-[#11241c]" />;
      default:
        return <FolderKanban className="w-3.5 h-3.5 text-[#11241c]" />;
    }
  };

  // Filter
  let filtered = employees;
  if (statusFilter !== 'All') {
    filtered = filtered.filter((e) => e.status === statusFilter);
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.employeeId.toLowerCase().includes(q) ||
        e.name.toLowerCase().includes(q) ||
        e.designation.toLowerCase().includes(q) ||
        e.team.toLowerCase().includes(q) ||
        e.workEmail.toLowerCase().includes(q) ||
        e.status.toLowerCase().includes(q)
    );
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'id') return a.employeeId.localeCompare(b.employeeId);
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'designation') return a.designation.localeCompare(b.designation);
    if (sortBy === 'team') return a.team.localeCompare(b.team);
    if (sortBy === 'status') return a.status.localeCompare(b.status);
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sorted.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = sorted.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-white rounded-2xl border border-[#e8ded3] shadow-xs overflow-hidden">
      {/* Header toolbar with search and filter controls */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#f0eae1]">
        {/* Left: Summary Title */}
        <div className="flex items-center gap-3">
          <h3 className="text-sm sm:text-base font-bold text-[#11241c]">
            Employee Directory ({employees.length})
          </h3>
          <span className="text-xs text-[#71887c] hidden sm:inline">
            All registered team members across Florence One
          </span>
        </div>

        {/* Right: Search, Filter, Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#8ca094] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, name, email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="h-9 pl-9 pr-3 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] placeholder-[#8ca094] focus:outline-hidden focus:border-[#0c342b] w-48 sm:w-56 transition-all"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="h-9 appearance-none pl-3 pr-7 rounded-xl border border-[#e2d8cb] bg-white text-xs font-semibold text-[#3b5245] hover:bg-[#faf4ee] focus:outline-hidden cursor-pointer"
            >
              <option value="All">Status: All</option>
              <option value="Active">Status: Active</option>
              <option value="On Leave">Status: On Leave</option>
              <option value="Inactive">Status: Inactive</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6c8577] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="h-9 appearance-none pl-3 pr-7 rounded-xl border border-[#e2d8cb] bg-white text-xs font-semibold text-[#3b5245] hover:bg-[#faf4ee] focus:outline-hidden cursor-pointer"
            >
              <option value="id">Sort by: ID</option>
              <option value="name">Sort by: Name</option>
              <option value="designation">Sort by: Designation</option>
              <option value="team">Sort by: Team</option>
              <option value="status">Sort by: Status</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6c8577] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table Container with EXACT REPLACED COLUMNS:
          1. EMPLOYEE ID (e.g. FLO-001)
          2. EMPLOYEE NAME (e.g. Arun Kumar)
          3. DESIGNATION (e.g. Backend Developer)
          4. TEAM (e.g. Backend Development)
          5. WORK EMAIL (e.g. arun@florenceone.com)
          6. STATUS (e.g. Active)
          7. ACTIONS (View / Edit / Delete)
      */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#f0eae1] text-[#71887c] font-semibold text-xs bg-[#faf6f1]/60 uppercase tracking-wider">
              <th className="py-3 px-6 font-semibold">Employee ID</th>
              <th className="py-3 px-4 font-semibold">Employee Name</th>
              <th className="py-3 px-4 font-semibold">Designation</th>
              <th className="py-3 px-4 font-semibold">Team</th>
              <th className="py-3 px-4 font-semibold">Work Email</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-6 text-center font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3ede5]">
            {currentItems.map((emp) => (
              <tr
                key={emp.id}
                className="hover:bg-[#faf6f1] transition-colors group"
              >
                {/* 1. EMPLOYEE ID (FLO-001) */}
                <td className="py-3.5 px-6 font-mono text-xs font-bold text-[#124337]">
                  <span className="px-2.5 py-1 rounded-md bg-[#eaf4ee] border border-[#d2e6da]">
                    {emp.employeeId}
                  </span>
                </td>

                {/* 2. EMPLOYEE NAME (Avatar + Name) */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#e2efe8] text-[#124337] flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-2xs">
                      {emp.initials}
                    </div>
                    <span className="font-bold text-[#11241c] text-sm group-hover:text-[#0c342b] transition-colors">
                      {emp.name}
                    </span>
                  </div>
                </td>

                {/* 3. DESIGNATION (Badge) */}
                <td className="py-3.5 px-4">
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: emp.designationBadge.bg,
                      color: emp.designationBadge.text
                    }}
                  >
                    {emp.designation}
                  </span>
                </td>

                {/* 4. TEAM (Icon + Team Name) */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-md bg-[#f0eae1]/70 text-[#11241c]">
                      {getTeamIcon(emp.teamIcon)}
                    </span>
                    <span className="font-medium text-[#11241c] text-xs sm:text-sm">
                      {emp.team}
                    </span>
                  </div>
                </td>

                {/* 5. WORK EMAIL */}
                <td className="py-3.5 px-4 text-xs font-medium text-[#5a7266]">
                  {emp.workEmail}
                </td>

                {/* 6. STATUS */}
                <td className="py-3.5 px-4">
                  {emp.status === 'Active' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#e2efe8] text-[#124337]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                      <span>Active</span>
                    </span>
                  ) : emp.status === 'On Leave' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ffedd5] text-[#c2410c]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
                      <span>On Leave</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#f1f5f9] text-[#64748b]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#94a3b8]" />
                      <span>Inactive</span>
                    </span>
                  )}
                </td>

                {/* 7. ACTIONS (View / Edit / Delete) */}
                <td className="py-3.5 px-6 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    {/* View Button (Eye) */}
                    <button
                      onClick={() => onViewEmployee(emp)}
                      title="View Details"
                      className="p-1.5 rounded-lg text-[#6c8577] hover:text-[#0c342b] hover:bg-[#eaf4ee] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Edit Button (Pencil) */}
                    <button
                      onClick={() => onEditEmployee(emp)}
                      title="Edit Employee"
                      className="p-1.5 rounded-lg text-[#6c8577] hover:text-[#0c342b] hover:bg-[#eaf4ee] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    {/* Delete Button (Trash) */}
                    <button
                      onClick={() => onDeleteEmployee(emp)}
                      title="Delete Employee"
                      className="p-1.5 rounded-lg text-[#8fa397] hover:text-[#ef4444] hover:bg-[#fee2e2]/60 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sorted.length === 0 && (
          <div className="py-12 text-center text-xs text-[#71887c]">
            No employees found matching your criteria.
          </div>
        )}
      </div>

      {/* Pagination Footer matching Image template */}
      <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#f0eae1] bg-[#faf6f1]/30">
        <div className="text-xs text-[#71887c] font-medium">
          Showing {sorted.length > 0 ? startIndex + 1 : 0}–
          {Math.min(startIndex + itemsPerPage, sorted.length)} of {sorted.length} employees
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="w-8 h-8 rounded-lg border border-[#e2d8cb] bg-white flex items-center justify-center text-[#5a7266] hover:bg-[#faf4ee] disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                currentPage === page
                  ? 'bg-[#0c342b] text-white shadow-xs'
                  : 'text-[#5a7266] hover:bg-[#faf4ee]'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="w-8 h-8 rounded-lg border border-[#e2d8cb] bg-white flex items-center justify-center text-[#5a7266] hover:bg-[#faf4ee] disabled:opacity-40 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
