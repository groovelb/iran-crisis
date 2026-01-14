
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SECURITY_CONTENT, SECURITY_DATA_KO } from '../constants/security';

const SecurityCollapse: React.FC = () => {
  const content = SECURITY_CONTENT;

  return (
    <section className="py-24 border-t border-gray-900">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[11px] tracking-[0.15em] text-gray-500 uppercase font-medium block mb-4">
          {content.chapter.label}
        </span>
        <h3 className="font-serif text-4xl md:text-5xl font-semibold text-white tracking-[-0.02em] leading-[1.1] mb-2" style={{ wordSpacing: '0.08em' }}>
          {content.chapter.title}
        </h3>
        <p className="text-2xl text-white font-medium mb-6">{content.chapter.titleKo}</p>
        <p className="text-gray-300 font-medium text-[17px] leading-relaxed">
          {content.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-gray-950/30 border border-gray-900 rounded-xl p-8 h-[500px]">
          <h4 className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mb-8">
            {content.chart.title}
          </h4>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={SECURITY_DATA_KO} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" horizontal={true} vertical={false} />
              <XAxis type="number" domain={[0, 100]} stroke="#444" fontSize={10} />
              <YAxis dataKey="region" type="category" stroke="#fff" fontSize={12} width={140} />
              <Tooltip
                cursor={{ fill: '#111' }}
                contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
              />
              <Legend iconType="circle" />
              <Bar dataKey="defectedUnits" name={content.legend.defected} fill="#ef4444" radius={[0, 4, 4, 0]} />
              <Bar dataKey="loyalistStrength" name={content.legend.loyalist} fill="#444" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-6">
          <div className="p-6 border border-gray-800 rounded-xl bg-black">
            <span className="text-[9px] tracking-[0.12em] uppercase text-red-500">
              {content.cards.criticalFailure.label}
            </span>
            <h4 className="text-xl font-semibold mt-2 text-white tracking-[-0.01em]">{content.cards.criticalFailure.title}</h4>
            <p className="text-sm text-gray-400 font-medium mb-1">{content.cards.criticalFailure.titleKo}</p>
            <p className="text-sm text-gray-300 font-medium mt-2">
              {content.cards.criticalFailure.description}
            </p>
          </div>
          <div className="p-6 border border-gray-800 rounded-xl bg-black">
            <span className="text-[9px] tracking-[0.12em] uppercase text-gray-500">
              {content.cards.analysis.label}
            </span>
            <h4 className="text-xl font-semibold mt-2 text-white tracking-[-0.01em]">{content.cards.analysis.title}</h4>
            <p className="text-sm text-gray-400 font-medium mb-1">{content.cards.analysis.titleKo}</p>
            <p className="text-sm text-gray-300 font-medium mt-2">
              {content.cards.analysis.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityCollapse;
