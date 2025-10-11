export default function Footer() {
    return (
        <footer className="border-t border-gray-200 py-8 mt-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-2">
                <p>© {new Date().getFullYear()} Keep Dishes Going</p>
                <div className="flex items-center gap-4">
                    <a href="#" className="hover:text-gray-900">Privacy</a>
                    <a href="#" className="hover:text-gray-900">Terms</a>
                    <a href="#" className="hover:text-gray-900">Contact</a>
                </div>
            </div>
        </footer>
    );
}
