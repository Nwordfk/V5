import React, { useState } from 'react';
import { REINFORCEMENT_MEASURES } from '../constants';
import DisasterSimulation from './DisasterSimulation';

const MeasureLibrary: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [show3D, setShow3D] = useState<Record<string, boolean>>({});

  const toggle3D = (id: string) => {
      setShow3D(prev => ({...prev, [id]: !prev[id]}));
  };

  const filteredMeasures = REINFORCEMENT_MEASURES.filter(m => 
    m.name.includes(filter) || 
    m.suitability.some(s => s.includes(filter)) ||
    m.bestFor.some(b => b.includes(filter))
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4 border-gray-200">
        <div>
           <h2 className="text-2xl font-bold text-gray-800">
             路基加固措施库 (Measures Catalog)
           </h2>
           <p className="text-sm text-gray-500 mt-1">
             包含典型加固技术、适用病害、成本估算、3D演示及所需机械
           </p>
        </div>
        <div className="relative">
          <input 
            type="text"
            placeholder="搜索措施或病害..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMeasures.map((measure) => (
          <div key={measure.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
            <div className="bg-gradient-to-r from-gray-50 to-white p-4 border-b border-gray-100 flex justify-between items-start">
              <div>
                  <h3 className="text-lg font-bold text-gray-800">{measure.name}</h3>
                  <span className="text-xs font-mono bg-blue-100 text-blue-800 px-2 py-1 rounded mt-1 inline-block">
                    ID: {measure.id.toUpperCase()}
                  </span>
              </div>
              <button 
                onClick={() => toggle3D(measure.id)}
                className={`text-xs px-2 py-1 rounded border transition-colors ${show3D[measure.id] ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50'}`}
              >
                {show3D[measure.id] ? '隐藏3D' : '显示3D'}
              </button>
            </div>
            
            {/* 3D Visual Demo (Toggleable) */}
            {show3D[measure.id] && (
                <div className="h-48 bg-gray-100 relative border-b border-gray-100 animate-fade-in">
                   <DisasterSimulation 
                      width={20} height={6} 
                      disasterType="演示模式" 
                      subgradeType="fill" 
                      severity={0.5} 
                      measures={[measure]} 
                      initialMode="repair" 
                   />
                   <div className="absolute bottom-2 left-2 text-[10px] text-white bg-black/50 px-2 py-1 rounded pointer-events-none">
                     3D 施工演示: {measure.name}
                   </div>
                </div>
            )}

            <div className="p-5 flex-1 space-y-4">
              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed border-b border-gray-100 pb-3">
                {measure.description}
              </p>

              {/* Solved Diseases (Suitability) */}
              <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-1">解决病害 (Suitability):</h4>
                  <div className="flex flex-wrap gap-1">
                      {measure.suitability.map((s, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded border border-gray-200">
                              {s}
                          </span>
                      ))}
                  </div>
              </div>

              {/* Best For (Recommendation) */}
              <div>
                  <h4 className="text-xs font-bold text-green-600 uppercase mb-1">⭐ 最推荐/最适用 (Best For):</h4>
                  <div className="flex flex-wrap gap-1">
                      {measure.bestFor.map((b, i) => (
                          <span key={i} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-200 font-medium">
                              {b}
                          </span>
                      ))}
                  </div>
              </div>

              {/* Machinery Info */}
              <div className="text-xs bg-gray-50 p-2 rounded border border-gray-100">
                  <span className="font-bold text-gray-600">所需机械:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                      {measure.requiredMachinery.map((m,i) => (
                          <span key={i} className="bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded">{m}</span>
                      ))}
                  </div>
              </div>

              {/* Cost & Difficulty */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="text-center p-2 bg-blue-50/50 rounded-lg border border-blue-100">
                  <div className="text-xs text-blue-500 mb-1">单位成本</div>
                  <div className="font-bold text-primary">¥{measure.unitCostCNY}<span className="text-xs font-normal text-gray-400"> /m²</span></div>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="text-xs text-gray-500 mb-1">施工难度</div>
                  <div className="flex justify-center space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < measure.difficultyIndex / 2 ? 'bg-orange-400' : 'bg-gray-200'}`}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Metrics */}
            <div className="bg-gray-50 px-5 py-3 text-xs flex justify-between border-t border-gray-100 text-gray-500">
               <span title="Cost Index (Lower is better)">
                  成本指数: <b>{measure.costIndex}</b>
               </span>
               <span title="Time Index (Lower is faster)">
                  工期指数: <b>{measure.timeIndex}</b>
               </span>
               <span title="Eco Index">
                  环保: <b>{measure.ecoFriendliness}</b>
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MeasureLibrary;