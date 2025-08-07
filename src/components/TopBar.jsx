import React from "react";

const TopBar = () => {
    return (
        <>
            <div className="flex items-center justify-between w-full h-12 px-2 bg-[#c0dfc4] text-black shadow-inner">

                {/* Left Controls */}
                <div className="flex items-center space-x-3">
                    {/* ← */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/arrow_back_black_24dp.png"
                        alt="back"
                        className="w-4 h-4"
                    />
                    {/* → */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/arrow_forward_black_24dp.png"
                        alt="forward"
                        className="w-4 h-4"
                    />
                    {/* ⟳ */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/refresh_black_24dp.png"
                        alt="refresh"
                        className="w-4 h-4"
                    />
                    {/* 🏠 */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/home_black_24dp.png"
                        alt="home"
                        className="w-4 h-4"
                    />
                </div>

                {/* Center Address Bar */}
                <div className="flex items-center flex-grow mx-4  bg-[#e7f1e9] rounded-full border border-green-800 px-3 py-[6px] shadow-inner">
                    {/* 🔍 icon */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/search_black_24dp.png"
                        alt="search"
                        className="w-4 h-4 mr-2"
                    />

                    <input
                        type="text"
                        placeholder=""
                        className="bg-transparent outline-none flex-grow text-sm"
                    />

                    {/* ⭐ */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/star_border_black_24dp.png"
                        alt="star"
                        className="w-5 h-5 ml-2"
                    />
                </div>

                {/* Right Controls */}
                <div className="flex items-center space-x-3">
                    {/* Extensions */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/extension_black_24dp.png"
                        alt="extensions"
                        className="w-5 h-5"
                    />
                    {/* Divider */}
                    <div className="h-5 w-[1px] bg-green-800" />

                    {/* Profile Image */}
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="profile"
                        className="w-6 h-6 rounded-full"
                    />


                    {/* ⋮ */}
                    <img
                        src="https://www.gstatic.com/images/icons/material/system/2x/more_vert_black_24dp.png"
                        alt="menu"
                        className="w-4 h-4"
                    />
                </div>

            </div>
            {/* lower search bar items at the right corner */}
            <div className="flex justify-end items-center gap-4 w-full px-4 mt-2 text-sm text-gray-700">
                {/* Left: Gmail and Images */}
                <div className="flex gap-6">
                    <a href="https://mail.google.com" target="_blank" rel="noopener noreferrer">Gmail</a>
                    <a href="https://www.google.com/imghp" target="_blank" rel="noopener noreferrer">Images</a>
                </div>

                {/* Right: Apps Grid and Profile */}
                <div className="flex items-center gap-4">
                    {/* Google Apps Grid Icon */}
                    <button>
                        <img
                            src="https://ssl.gstatic.com/gb/images/bar/al-icon.png"
                            alt="Apps"
                            className="w-6 h-6"
                        />
                    </button>

                    {/* Profile Avatar */}
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="profile"
                        className="w-8 h-8 rounded-full"
                    />
                </div>
            </div>
        </>
    );
};

export default TopBar;
