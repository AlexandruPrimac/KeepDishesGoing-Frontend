export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gray-900 text-white font-bold">
            K
          </span>
                    <span className="text-gray-900 font-semibold">Keep Dishes Going</span>
                </a>
                <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
                    <a className="hover:text-gray-900" href="#how-it-works">How it works</a>
                    <a className="hover:text-gray-900" href="#restaurants">Restaurants</a>
                    <a className="hover:text-gray-900" href="#faq">FAQ</a>
                </nav>
                <div className="flex items-center gap-3">
                    <button className="text-sm font-medium px-3 py-2 rounded-xl hover:bg-gray-100">Sign in</button>
                    <button className="text-sm font-medium px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-gray-800">Get started</button>
                </div>
            </div>
        </header>
    );
}
