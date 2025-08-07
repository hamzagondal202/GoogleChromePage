import camera from "../../public/camera.svg"
export default function GoogleHome() {
    const shortcuts = [
        {
            label: "YouTube",
            icon: (
                <img
                    src="https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png"
                    alt="YouTube"
                    className="w-8 h-8"
                />
            ),
        },
        {
            label: "Netflix",
            icon: (
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                    alt="Netflix"
                    className="w-8 h-8"
                />
            ),
        },
        {
            label: "Instagram",
            icon: (
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
                    alt="Instagram"
                    className="w-8 h-8"
                />
            ),
        },
        {
            label: "Gmail",
            icon: (
                <img
                    src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico"
                    alt="Gmail"
                    className="w-8 h-8"
                />
            ),
        },
        {
            label: "LinkedIn",
            icon: (
                <img
                    src="https://static-exp1.licdn.com/scds/common/u/images/logos/favicons/v1/favicon.ico"
                    alt="LinkedIn"
                    className="w-8 h-8"
                />
            ),
        },
    ];


    return (
        <div className="flex flex-col items-center justify-center text-center h-full relative">
            <image href="chrome://new-tab-page/icons/google_logo.svg" />
            <img
                src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
                alt="Google Logo"
                class="w-[272px] h-auto"
            />



            <div className="mt-6 w-2/3 sm:w-1/2 flex items-center border border-gray-300 rounded-full px-4 py-2 shadow hover:shadow-md transition">
                {/* Search Icon */}
                <svg
                    className="w-5 h-5 text-gray-500"
                    focusable="false"
                    viewBox="0 0 24 24"
                >
                    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 
             6.5 6.5 0 109.5 16c1.61 0 3.09-.59 
             4.23-1.57l.27.28v.79l5 4.99L20.49 
             19l-4.99-5zm-6 0C8.01 14 6 11.99 6 
             9.5S8.01 5 10.5 5 15 7.01 15 
             9.5 12.99 14 10.5 14z" />
                </svg>

                {/* Input */}
                <input
                    type="text"
                    placeholder="Search Google or type a URL"
                    className="flex-grow bg-transparent outline-none px-4 text-gray-700 text-sm"
                />

                {/* Voice Icon */}
                <img
                    src="https://www.gstatic.com/images/branding/googlemic/2x/googlemic_color_24dp.png"
                    alt="Voice"
                    className="w-5 h-5 mr-3 cursor-pointer"
                />

                {/* Lens Icon */}
                <img
                    src={camera}
                    alt="Lens"
                    className="w-5 h-5 cursor-pointer"
                />
            </div>


            <div className="mt-6 grid grid-cols-5 gap-4">
                {shortcuts.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-xl">
                            {item.icon}
                        </div>
                        <span className="text-sm mt-1 text-gray-700">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="absolute bottom-4 right-4">
                <button className="text-sm border border-yellow-500 text-yellow-600 px-3 py-1 rounded-md">
                    ✏ Customize Chrome
                </button>
            </div>
        </div>
    );
}

