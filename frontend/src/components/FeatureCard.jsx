import React from 'react';

function FeatureCard({ title, description, tag = "Upcoming" }) {
  return (
    <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 text-left hover:border-neutral-700 transition-colors duration-200">
      <span className="text-xs font-medium text-neutral-400 bg-neutral-800 px-3 py-1 rounded-full">
        {tag}
      </span>
      <h3 className="text-xl font-semibold text-white mt-4">{title}</h3>
      <p className="text-neutral-400 text-sm mt-2 leading-relaxed">{description}</p>
    </div>
  );
}

export default FeatureCard;

