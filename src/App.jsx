import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ruler, Scale, Thermometer, Layers, HardDrive, ArrowRightLeft, ChevronDown } from 'lucide-react';
import { categories, convert } from './utils';
import './index.css';

const getIcon = (id, size=20) => {
  switch(id) {
    case 'length': return <Ruler size={size}/>;
    case 'weight': return <Scale size={size}/>;
    case 'temperature': return <Thermometer size={size}/>;
    case 'area': return <Layers size={size}/>;
    case 'data': return <HardDrive size={size}/>;
    default: return null;
  }
}

function App() {
  const [activeTab, setActiveTab] = useState('length');
  const [val1, setVal1] = useState('1');
  const [val2, setVal2] = useState('');
  const [unit1, setUnit1] = useState(categories['length'].defaultFrom);
  const [unit2, setUnit2] = useState(categories['length'].defaultTo);

  // When tab changes, reset to defaults for that tab
  useEffect(() => {
    const cat = categories[activeTab];
    setUnit1(cat.defaultFrom);
    setUnit2(cat.defaultTo);
    setVal1('1');
    setVal2(String(convert(1, cat.defaultFrom, cat.defaultTo, activeTab)));
  }, [activeTab]);

  const handleVal1Change = (e) => {
    const val = e.target.value;
    setVal1(val);
    setVal2(val === '' || val === '-' ? val : String(convert(val, unit1, unit2, activeTab)));
  };

  const handleVal2Change = (e) => {
    const val = e.target.value;
    setVal2(val);
    setVal1(val === '' || val === '-' ? val : String(convert(val, unit2, unit1, activeTab)));
  };

  const handleUnit1Change = (e) => {
    const newUnit = e.target.value;
    setUnit1(newUnit);
    setVal2(val1 === '' || val1 === '-' ? val1 : String(convert(val1, newUnit, unit2, activeTab)));
  };

  const handleUnit2Change = (e) => {
    const newUnit = e.target.value;
    setUnit2(newUnit);
    setVal2(val1 === '' || val1 === '-' ? val1 : String(convert(val1, unit1, newUnit, activeTab)));
  };

  const handleSwap = () => {
    const tempUnit = unit1;
    const tempVal = val1;
    setUnit1(unit2);
    setUnit2(tempUnit);
    setVal1(val2);
    setVal2(tempVal);
  };

  const currentCat = categories[activeTab];
  const unitKeys = Object.keys(currentCat.units);

  return (
    <div className="app-container">
      <motion.div 
        className="converter-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="header">
          <h1>Transfer.</h1>
          <p>Seamless utility for converting units</p>
        </div>

        <div className="tabs">
          {Object.keys(categories).map(catKey => (
            <button 
              key={catKey}
              className={`tab-btn ${activeTab === catKey ? 'active' : ''}`}
              onClick={() => setActiveTab(catKey)}
            >
              {getIcon(catKey)}
              {categories[catKey].name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            className="converter-body"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {/* Input 1 */}
            <div className="input-group">
              <label>From</label>
              <div className="input-wrapper">
                <input 
                  type="number" 
                  className="unit-input" 
                  value={val1} 
                  onChange={handleVal1Change}
                  placeholder="0"
                />
                <div className="select-container">
                  <select className="unit-select" value={unit1} onChange={handleUnit1Change}>
                    {unitKeys.map(u => (
                      <option key={u} value={u}>{currentCat.units[u].name}</option>
                    ))}
                  </select>
                  <ChevronDown className="select-icon" size={16} />
                </div>
              </div>
            </div>

            {/* Swap Button */}
            <button className="swap-btn" onClick={handleSwap} aria-label="Swap units">
              <ArrowRightLeft size={22} />
            </button>

            {/* Input 2 */}
            <div className="input-group">
              <label>To</label>
              <div className="input-wrapper">
                <input 
                  type="number" 
                  className="unit-input" 
                  value={val2} 
                  onChange={handleVal2Change}
                  placeholder="0"
                />
                <div className="select-container">
                  <select className="unit-select" value={unit2} onChange={handleUnit2Change}>
                    {unitKeys.map(u => (
                      <option key={u} value={u}>{currentCat.units[u].name}</option>
                    ))}
                  </select>
                  <ChevronDown className="select-icon" size={16} />
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default App;
