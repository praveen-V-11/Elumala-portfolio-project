const WorkExperience = () => {
    return (
        <>
            {/* ================= WORK EXPERIENCE ================= */}
            <div className="w-full px-6 md:px-20 py-24 text-white">

                {/* 🔥 BACKGROUND GLOW */}
                <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                    <div className="w-[900px] h-[500px] bg-purple-700 opacity-30 blur-[200px] rounded-full"></div>
                </div>

                {/* TITLE */}
                <h2 className="text-3xl md:text-4xl mb-12">
                    Work Experience
                </h2>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-8">

                    {/* CARD 1 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-600 rounded-lg"></div>

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-full">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 2 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-pink-500 rounded-full"></div>

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-full">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 3 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-500 rounded-full"></div>

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-full">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 4 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-500 rounded-full"></div>

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-full">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* BOTTOM TEXT */}

            </div>
        </>
    );
}

export default WorkExperience;