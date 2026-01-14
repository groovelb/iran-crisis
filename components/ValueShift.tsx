
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { VALUE_SHIFT_DATA } from '../data/iranHistory';

const ValueShift: React.FC = () => {
  return (
    <section className="py-32 border-t border-gray-900">
      <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2">
          <h3 className="text-4xl nyt-serif italic font-black mb-6">Chapter 5: Psychological Secession</h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            The regime didn't just lose the streets; it lost the soul of the nation. 
            A quiet revolution of values preceded the loud revolution of the streets.
          </p>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-800 pb-2">
              <span className="text-sm nyt-sans uppercase">Secular Identification</span>
              <span className="text-2xl font-bold text-white">85%</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-800 pb-2">
              <span className="text-sm nyt-sans uppercase">Theocratic Support</span>
              <span className="text-2xl font-bold text-red-600">&lt; 10%</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 h-[400px] bg-black border border-gray-900 rounded-xl p-6">
           <h4 className="nyt-sans text-[10px] uppercase tracking-[0.2em] text-center mb-6 text-gray-500">
             Self-Identification Shift: 2010 - 2026 (Survey Aggregation)
           </h4>
           <ResponsiveContainer width="100%" height="90%">
             <LineChart data={VALUE_SHIFT_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#111" />
               <XAxis dataKey="year" stroke="#444" fontSize={11} />
               <YAxis unit="%" stroke="#444" fontSize={11} />
               <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} />
               <Legend />
               <Line type="monotone" dataKey="secular" name="Secular/Humanist" stroke="#fff" strokeWidth={3} dot={{ r: 4, fill: '#fff' }} activeDot={{ r: 8 }} />
               <Line type="monotone" dataKey="religious" name="Pro-Theocracy" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4, fill: '#ef4444' }} />
             </LineChart>
           </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default ValueShift;
