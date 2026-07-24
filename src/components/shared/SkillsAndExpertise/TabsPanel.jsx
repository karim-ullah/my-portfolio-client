import { Label, Meter } from '@heroui/react';
import React from 'react';

const TabsPanel = ({items}) => {
    return (
         <div className="grid grid-cols-2 gap-4">
                      {items.map((item, index) => (
                        <div key={index} className="bg-slate-900 p-5 rounded-2xl">
                          <Meter
                            aria-label={item.label}
                            className="w-full"
                            value={item.value}
                          >
                            <Label className='flex items-center gap-2'><div className='w-2 h-2 bg-green-400 rounded-full'></div>{item.name}</Label>
                            <Meter.Output />
                            <Meter.Track>
                              <Meter.Fill className="bg-blue-600" />
                            </Meter.Track>
                          </Meter>
                        </div>
                      ))}
                    </div>
    );
};

export default TabsPanel;