import heroImg from "../assets/hero.png";
import headpaper from "../assets/headpaper1.jpeg";
import appimg from "../assets/appimg.png";
import work1 from "../assets/workex1.png";
import work2 from "../assets/workex2.png";
import work3 from "../assets/workex3.png";
import work4 from "../assets/workex4.png";
import footerImg from "../assets/footer.png";
import star from "../assets/star.png";


const Hero = () => {
    return (
        <div
            className="
      min-h-screen flex flex-col items-center justify-center px-6 text-white

      bg-[radial-gradient(circle_at_22%_40%,rgba(139,92,246,0.4),transparent_35%),
          radial-gradient(circle_at_20%_65%,rgba(139,92,246,0.25),transparent_45%),
          linear-gradient(to_bottom,#05000a,#120022)]
    "
        >
            {/* TOP SECTION */}
            <div className="flex flex-col py-32 md:flex-row items-center gap-16">

                {/* IMAGE + GLOW */}
                <div className="relative flex justify-center items-center">

                    {/* ONLY ONE glow */}
                    {/* MULTI-LAYER GLOW (exact like design) */}
                    <div className="absolute w-[200px] h-[200px] bg-white opacity-50 blur-[20px] rounded-full"></div>

                    <div className="absolute w-[50px] h-[100px] bg-blue-100 opacity-45 blur-[100px] rounded-full"></div>

                    <div className="absolute w-[420px] h-[420px] bg-purple-500 opacity-20 blur-[180px] rounded-full"></div>

                    {/* IMAGE (no effects) */}
                    <img
                        src={heroImg}
                        alt="hero"
                        className="relative w-48 md:w-60 z-10"
                    />
                </div>

                {/* TEXT */}
                <div className="max-w-xl relative -mt-16 md:-mt-24">

                    <svg
                        className="absolute -top-5 left-[-200px] w-52 opacity-70"
                        viewBox="0 0 220 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* tighter curve → directly bends to head */}
                        <path
                            d="M200 30 C 150 10, 100 10, 70 55"
                            stroke="#706f71"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />

                        {/* arrow head tilted correctly */}
                        <path
                            d="M70 45 L58 62 L78 60"
                            stroke="#706f71"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                    <p className="text-white text-sm mb-2 -mt-4">
                        Hello! I am{" "}
                        <span className="text-purple-400">Ibrahim Memom</span>
                    </p>

                    <p className="text-white text-sm">
                        A Designer who
                    </p>

                    <h1 className="text-4xl md:text-6xl font-semibold leading-tight mt-2 tracking-tight text-white">
                        Judges a book <br />
                        by its{" "}
                        <span className="relative text-white-400 px-3 py-1">
                            cover
                            <span className="absolute inset-0 border border-purple-400 rounded-full"></span>
                        </span>
                        ...
                    </h1>

                    <p className="text-white text-sm mt-2">
                        Because if the cover does not impress you what else can?
                    </p>

                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div className="mt-1 max-w-3xl text-start">

                <h2 className="text-3xl md:text-5xl font-semibold text-white">
                    I'm a Software Engineer.
                </h2>

                <p className="mt-3 text-white">
                    Currently, I'm a Software Engineer at{" "}
                    <span className="text-blue-400">Facebook</span>.
                </p>

                <p className="mt-10 text-white leading-8 max-w-xl">
                    A self-taught UI/UX designer, functioning in the industry for 3+ years now.
                    I make meaningful and delightful digital products that create an equilibrium
                    between user needs and business goals.
                </p>

            </div>

            {/* ================= WORK EXPERIENCE ================= */}
            <div className="relative w-[850px] py-24 text-white mx-auto">

                {/* 🔥 BACKGROUND GLOW */}
                <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                    <div className="absolute w-[500px] h-[400px] bg-purple-300 opacity-40 blur-[50px] rounded-full"></div>

                    <div className="absolute w-[50px] h-[100px] bg-sky-500 opacity-45 blur-[300px] rounded-full"></div>

                    <div className="absolute w-[420px] h-[420px] bg-purple-500 opacity-20 blur-[180px] rounded-full"></div>                </div>

                {/* TITLE */}
                <h2 className="text-3xl md:text-4xl mb-12">
                    Work Experience
                </h2>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-5">

                    {/* CARD 1 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            {/* <div className="w-12 h-12 bg-purple-600 rounded-lg"></div> */}
                            <img
                                src={work1}
                                alt="work"
                                className="w-12 h-12 object-contain"
                            />

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-lg">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 2 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            {/* <div className="w-12 h-12 bg-pink-500 rounded-full"></div> */}
                            <img
                                src={work2}
                                alt="work2"
                                className="w-12 h-12 object-contain"
                            />

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-lg">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 3 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            {/* <div className="w-12 h-12 bg-indigo-500 rounded-full"></div> */}
                            <img
                                src={work3}
                                alt="work"
                                className="w-12 h-12 object-contain"
                            />

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-lg">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 4 */}
                    <div className="bg-gradient-to-r from-purple-900/60 to-purple-800/40 p-6 rounded-2xl backdrop-blur-md border border-purple-500/20">
                        <div className="flex items-center gap-4">
                            {/* <div className="w-12 h-12 bg-purple-500 rounded-full"></div> */}
                            <img
                                src={work4}
                                alt="work"
                                className="w-12 h-12 object-contain"
                            />

                            <div>
                                <h3 className="text-lg font-semibold">CIB on the Mobile</h3>
                                <p className="text-sm text-gray-300">
                                    Take your client onboard seamlessly by our amazing tool of digital onboard process.
                                </p>

                                <button className="mt-3 text-xs border border-purple-400 px-3 py-1 rounded-lg">
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>



            {/* ================= SKILLS / TECH SECTION ================= */}
            <div className="w-full py-5 text-center relative">

                {/* TOP TEXT */}
                <p className="text-xl md:text-2xl">
                    I'm currently looking to join a{" "}
                    <span className="text-purple-400">cross-functional</span> team
                </p>

                <p className="text-gray-400 mt-2 text-sm text-white">
                    that values improving people's lives through accessible design
                </p>

                {/* ICONS */}
                <div className="flex justify-center gap-4 mt-10 flex-wrap">

                    {/* {["Figma", "React", "C", "Node", "Redux", "JS", "CSS", "XD", "Next", "Git", "AI", "Mongo"]
                        .map((item, i) => (
                            <div
                                key={i}
                                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs"
                            >
                                {item}
                            </div>
                        ))} */}

                    <div className="flex justify-center gap-4 mt-10 flex-wrap">
                        <img
                            src={appimg}
                            alt="app"
                            className="w-[600px] h-auto object-contain rounded-lg shadow-lg"
                        />
                    </div>


                </div>
            </div>

            {/* ================= PROJECTS ================= */}
            <div className="w-full py-32 px-6 flex justify-center">

                <div className="relative w-full max-w-6xl">

                    {/* IMAGE (RIGHT SIDE) */}
                    <div className="flex justify-end">
                        <div className="relative">

                            {/* glow */}
                            <div className="absolute -inset-10 bg-purple-600 opacity-30 blur-[120px] rounded-xl"></div>

                            <img
                                src={headpaper}
                                alt="project"
                                className="relative rounded-xl w-[520px] md:w-[600px]"
                            />
                        </div>
                    </div>

                    {/* OVERLAY CARD (WIDE LIKE DESIGN) */}
                    <div
                        className="
  absolute top-1/2 left-0 -translate-y-1/2

  w-[600px]   /* width little reduced */
  py-1 px-3   /* height reduced (less padding) */

  rounded-xl

bg-[linear-gradient(to_right,rgba(20,0,40,0.95)_75%,rgba(80,0,120,0.5)_100%)]  border border-purple-500/10

  shadow-[0_0_80px_rgba(139,92,246,0.18)]  /* glow reduced */
"
                    >
                        <p className="text-purple-400 text-sm">Featured Project</p>

                        <h3 className="text-3xl font-semibold mt-2 text-white">
                            Example Project
                        </h3>

                        <p className="text-gray-300 text-base mt-4 leading-7">
                            A web app for visualizing personalized Spotify data. View your top artists,
                            top tracks, recently played tracks, and detailed audio information about each track.
                            Create and save new playlists of recommended tracks based on your existing playlists and more.
                        </p>

                        <div className="flex gap-4 mt-5">
                            <img src={star} alt="star" className="w-5 h-5" />
                            <img src={star} alt="star" className="w-5 h-5" />
                        </div>
                    </div>

                </div>

            </div>

            {/* ================= SECOND PROJECT ================= */}
            <div className="w-full py-20 px-6 flex justify-center">
                <div className="relative w-full max-w-6xl">

                    {/* IMAGE (LEFT SIDE) */}
                    <div className="flex justify-start">
                        <div className="relative">

                            {/* glow */}
                            <div className="absolute -inset-10 bg-purple-600 opacity-30 blur-[120px] rounded-xl"></div>

                            <img
                                src={headpaper}
                                alt="project"
                                className="relative rounded-xl w-[520px] md:w-[600px]"
                            />
                        </div>
                    </div>

                    {/* OVERLAY CARD (RIGHT SIDE) */}
                    <div

                        className="
absolute top-1/2 right-0 -translate-y-1/2
w-[600px]
py-2 px-4
rounded-xl

bg-[linear-gradient(to_left,rgba(40,0,80,0.75)_70%,rgba(40,0,80,0.45)_100%)]

backdrop-blur-xl

border border-purple-500/20
shadow-[0_0_40px_rgba(139,92,246,0.12)]
"
                    >
                        <p className="text-purple-400 text-sm">Featured Project</p>

                        <h3 className="text-3xl font-semibold mt-2 text-white">
                            Example Project
                        </h3>

                        <p className="text-gray-300 text-base mt-4 leading-7">
                            A web app for visualizing personalized Spotify data. View your top artists,
                            top tracks, recently played tracks, and detailed audio information about each track.
                            Create and save new playlists of recommended tracks based on your existing playlists and more.
                        </p>

                        {/* <div className=" flex gap-4 mt-5 text-white text-xl">
                            <img src={star} alt="star" className="w-5 h-5" />
                            <img src={star} alt="star" className="w-5 h-5" />
                        </div> */}

                        <div className="flex justify-end mt-5">
                            <div className="flex gap-2 text-white text-xl">
                                <img src={star} alt="star" className="w-5 h-5" />
                                <img src={star} alt="star" className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* ================= CONTACT ================= */}
            <div className="w-full py-32 text-white flex justify-center">

                <div className="w-full max-w-5xl px-6">

                    <h2 className="text-3xl md:text-4xl mb-8">
                        Contact
                    </h2>

                    <p className="text-gray-300 text-base md:text-lg leading-8 max-w-2xl">
                        I'm currently looking to join a cross-functional team that values improving
                        people's lives through accessible design, or have a project in mind?
                        Let's connect.
                    </p>

                    <p className="mt-8 text-white text-base">
                        ibrahimemom930@gmail.com
                    </p>

                    <div className="flex gap-6 mt-8 text-xl">
                        <img
                            src={footerImg}
                            alt="footer"
                            className="mt-6 w-40 object-contain"
                        />
                    </div>

                </div>

            </div>



        </div>
    );
};

export default Hero;