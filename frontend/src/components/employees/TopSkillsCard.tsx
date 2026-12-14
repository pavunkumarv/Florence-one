import React from 'react';
import { topSkillsData } from '../../data/employeesData';

export const TopSkillsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-[#e8ded3] p-5 shadow-xs hover:shadow-md transition-all">
      <h3 className="text-xs sm:text-sm font-bold text-[#11241c] mb-3">Top Skills</h3>
      <div className="flex flex-wrap gap-2">
        {topSkillsData.map((skill, idx) => (
          <span
            key={idx}
            className="px-3 py-1 rounded-xl bg-[#e6f4ec] text-[#124337] text-xs font-semibold hover:bg-[#d6ecde] transition-colors cursor-pointer"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};
