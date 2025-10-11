export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-10 items-center">
                {/* Left side */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Keep dishes going —{" "}
                        <span className="block bg-gradient-to-r from-gray-900 to-gray-500 bg-clip-text text-transparent">
              order faster, eat happier.
            </span>
                    </h1>
                    <p className="mt-5 text-gray-600 text-base md:text-lg leading-relaxed">
                        Browse nearby restaurants, explore curated menus, and place
                        real-time orders. Built for speed, clarity, and delicious choices.
                    </p>

                    {/* Search bar */}
                    <div className="mt-6 flex items-center gap-2 bg-white border border-gray-200 rounded-2xl p-2 shadow-sm">
                        <input
                            placeholder="Search for restaurants, cuisines, or dishes…"
                            className="flex-1 bg-transparent outline-none px-3 py-2 text-sm"
                        />
                        <button className="rounded-xl bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800">
                            Search
                        </button>
                    </div>
                </div>

                {/* Right side (image) */}
                <div className="relative h-80 md:h-[420px] lg:h-[500px] rounded-3xl overflow-hidden shadow-md">
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop"
                        alt="Assorted dishes"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/0" />
                </div>
            </div>
        </section>
    );
}
