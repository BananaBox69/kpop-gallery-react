// src/components/GroupSection.tsx

import React from 'react';

interface GroupSectionProps {
  groupName: string;
  children: React.ReactNode;
}

const GroupSection: React.FC<GroupSectionProps> = ({ groupName, children }) => {
  return (
    <section className="min-h-screen py-16 border-b border-gray-800 flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold font-serif mb-4">{groupName}</h2>
      {children}
    </section>
  );
};

export default GroupSection;