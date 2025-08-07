import React, { useState } from "react";
import TopBar from "./TopBar";
import GoogleHome from "./GoogleHome";
import TabSection from "./TabSection";

export default function BrowserWindow() {
  // Manage tabs
  const [tabs, setTabs] = useState([
    { id: 1, title: "Google" },
  ]);
  const [activeTabId, setActiveTabId] = useState(1);

  const renderTabContent = () => {
    const activeTab = tabs.find((tab) => tab.id === activeTabId);

    if (!activeTab) return null;

    // Customize per tab title if needed
    if (activeTab.title === "Google") {
      return <GoogleHome />;
    }

    return (
      <div className="flex-grow flex items-center justify-center text-gray-500 text-lg">
        New Tab Content
      </div>
    );
  };

  return (
    <div className="h-screen w-screen bg-white rounded-md shadow-xl border border-gray-300 overflow-hidden flex flex-col">
      <TabSection
        tabs={tabs}
        activeTabId={activeTabId}
        setActiveTabId={setActiveTabId}
        setTabs={setTabs}
      />
      <TopBar />
      <div className="flex-grow">{renderTabContent()}</div>
    </div>
  );
}
