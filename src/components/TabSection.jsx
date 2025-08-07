import { Plus } from 'lucide-react';

const TabSection = ({ tabs, activeTabId, setActiveTabId, setTabs }) => {
  const handleNewTab = () => {
    const newId = Date.now();
    setTabs((prev) => [...prev, { id: newId, title: 'New Tab' }]);
    setActiveTabId(newId);
  };

  const handleTabClick = (id) => setActiveTabId(id);

  return (
    <div className="flex items-center h-10 px-2 bg-[#f2f2f2]">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => handleTabClick(tab.id)}
          className={`flex items-center px-4 py-1 mr-1 rounded-t-md cursor-pointer text-sm relative transition-all duration-200
            ${
              activeTabId === tab.id
                ? 'bg-white shadow text-black z-10'
                : 'bg-[#e0e0e0] text-gray-600 hover:bg-[#d4d4d4]'
            }`}
          style={{
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
          }}
        >
          {tab.title}
        </div>
      ))}

      {/* Add New Tab Icon */}
      <button
        onClick={handleNewTab}
        className="ml-1 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-300 transition"
        title="New Tab"
      >
        <Plus size={18} />
      </button>
    </div>
  );
};

export default TabSection;
