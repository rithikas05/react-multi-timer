import { useState } from "react";
import "./App.css";
export default function Tabs({ tabs }) {
  const tabNames = Object.keys(tabs);
  const [activeTab, setActiveTab] = useState(tabNames[0]);

  return (
    <div className="tabs-container">
      <div className="tabs-buttons">
        {tabNames.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tabs-content">
        {tabs[activeTab]}
      </div>
    </div>
  );
}
