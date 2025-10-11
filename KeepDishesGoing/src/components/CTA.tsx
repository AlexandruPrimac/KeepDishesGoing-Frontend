export default function CTA() {
    return (
        <section className="py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl bg-gray-900 text-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-2xl font-semibold">Own a restaurant?</h3>
                        <p className="mt-1.5 text-sm text-gray-300">
                            Join Keep Dishes Going and reach more hungry customers today.
                        </p>
                    </div>
                    <button className="rounded-xl bg-white text-gray-900 px-5 py-2.5 text-sm font-semibold hover:bg-gray-100">
                        Become a partner
                    </button>
                </div>
            </div>
        </section>
    );
}
