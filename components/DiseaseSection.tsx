import React, { useState } from 'react';
import { JTG_DISEASES, DiseaseCategory } from '../types/jtg';
import DisasterSimulation from './DisasterSimulation';

const DiseaseSection: React.FC = () => {
  const [show3D, setShow3D] = useState<Record<string, boolean>>({});

  const toggle3D = (id: string) => {
    setShow3D(prev => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center border-b pb-4 border-gray-300">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">
                路基病害图谱 (JTG 5150-2020)
            </h2>
            <p className="text-sm text-gray-500 mt-1">基于《公路路基养护技术规范》分类标准</p>
        </div>
      </div>

      {Object.values(DiseaseCategory).map(category => (
        <div key={category} className="space-y-4">
            <h3 className="text-lg font-bold text-primary flex items-center">
                <span className="w-1.5 h-6 bg-primary rounded mr-2"></span>
                {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {JTG_DISEASES.filter(d => d.category === category).map((d) => (
                <div key={d.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-200">
                    <div className="p-4 bg-gray-50 flex justify-between items-center border-b border-gray-100">
                        <h4 className="font-bold text-gray-800">{d.name}</h4>
                        <button 
                        onClick={() => toggle3D(d.id)}
                        className={`text-[10px] px-2 py-1 rounded border transition-all ${show3D[d.id] ? 'bg-accent text-white border-accent' : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-100'}`}
                        >
                        {show3D[d.id] ? '隐藏演示' : '3D 演示'}
                        </button>
                    </div>

                    {/* 3D Visualization */}
                    {show3D[d.id] && (
                    <div className="h-48 bg-gray-100 border-b border-gray-200 animate-fade-in relative">
                        <DisasterSimulation 
                            width={20} 
                            height={6} 
                            disasterType={d.name} 
                            subgradeType="fill" 
                            severity={0.8}
                            initialMode="disaster"
                        />
                    </div>
                    )}
                    
                    <div className="p-4 space-y-3">
                        <div>
                            <span className="text-xs font-bold text-gray-500 uppercase block mb-1">病害描述</span>
                            <p className="text-sm text-gray-700 leading-relaxed">{d.description}</p>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                            <div className="text-xs text-gray-500">
                                扣分标准: <span className="font-bold text-red-500">{d.deduction}分</span>
                            </div>
                            <div className="text-xs text-gray-500">
                                权重: <span className="font-bold text-blue-600">{d.weight}</span>
                            </div>
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
      ))}
    </div>
  );
};

export default DiseaseSection;