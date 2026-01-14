
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SECURITY_DATA } from '../data/iranHistory';

const SecurityCollapse: React.FC = () => {
  return (
    <section className="py-24 border-t border-gray-900">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h3 className="text-4xl nyt-serif italic font-black mb-6">Chapter 3: The Military Fracture</h3>
        <p className="text-gray-400 text-lg leading-relaxed">
          The turning point arrived not when the people rose, but when the guns lowered. 
          By early 2026, "horizontal loyalty"—the bond between soldiers and their families—overtook 
          vertical loyalty to the Supreme Leader.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-gray-950/30 border border-gray-900 rounded-xl p-8 h-[500px]">
          <h4 className="nyt-sans text-[10px] uppercase tracking-widest text-gray-500 mb-8">Defection Rates by Strategic Military Region (%)</h4>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={SECURITY_DATA} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" horizontal={true} vertical={false} />
              <XAxis type="number" domain={[0, 100]} stroke="#444" fontSize={10} />
              <YAxis dataKey="region" type="category" stroke="#fff" fontSize={12} width={120} />
              <Tooltip 
                cursor={{ fill: '#111' }}
                contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
              />
              <Legend iconType="circle" />
              <Bar dataKey="defectedUnits" name="Defected / Neutral" fill="#ef4444" radius={[0, 4, 4, 0]} />
              <Bar dataKey="loyalistStrength" name="Loyalist / IRGC Core" fill="#444" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-6">
          <div className="p-6 border border-gray-800 rounded-xl bg-black">
            <span className="text-xs nyt-sans uppercase tracking-widest text-red-500">Critical Failure</span>
            <h4 className="text-xl font-bold mt-2">Artesh Neutrality</h4>
            <p className="text-sm text-gray-400 mt-2">
              The regular army (Artesh) was the first to blink. On Jan 12, the 77th Victory Division 
              in Mashhad refused orders to clear the Grand Square.
            </p>
          </div>
          <div className="p-6 border border-gray-800 rounded-xl bg-black">
            <span className="text-xs nyt-sans uppercase tracking-widest text-gray-500">Analysis</span>
            <h4 className="text-xl font-bold mt-2">The Basij Drain</h4>
            <p className="text-sm text-gray-400 mt-2">
              Low-level paramilitary forces, recruited from poor districts, suffered 35% absenteeism 
              as food shortages hit their own neighborhoods.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityCollapse;
