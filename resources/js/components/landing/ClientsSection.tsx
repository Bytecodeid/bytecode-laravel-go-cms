const CLIENTS = [
    { src: '/img/client/telkom.png', alt: 'PT. Telkom Indonesia' },
    { src: '/img/client/disdukcapil-purwakarta.png', alt: 'Disdukcapil Kabupaten Purwakarta' },
    { src: '/img/client/pjt2.svg', alt: 'Perum Jasa Tirta II (PJT II)' },
    { src: '/img/client/Mitamantari.png', alt: 'Mitamantari' },
    { src: '/img/client/pt-telview.webp', alt: 'PT. TelView Technology' },
    { src: '/img/client/Kikastar.png', alt: 'PT. Kikastar Kreasi Inovasi' },
];

export function ClientsSection() {
    return (
        <section id="clients" className="overflow-hidden bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="mb-12 flex items-center justify-center gap-4">
                    <div className="h-px w-12 bg-gray-200 lg:w-32" />
                    <span className="text-sm font-bold tracking-[0.3em] text-gray-400 uppercase">
                        Trusted by Our Partners
                    </span>
                    <div className="h-px w-12 bg-gray-200 lg:w-32" />
                </div>

                <div className="relative flex w-full overflow-hidden before:absolute before:top-0 before:left-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:top-0 after:right-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:from-white after:to-transparent">
                    <div className="animate-marquee flex gap-12 whitespace-nowrap lg:gap-24">
                        {[0, 1].map((dupIndex) =>
                            CLIENTS.map((client) => (
                                <div
                                    key={`${dupIndex}-${client.alt}`}
                                    className="flex h-16 shrink-0 items-center justify-center p-2"
                                >
                                    <img
                                        src={client.src}
                                        alt={client.alt}
                                        className="max-h-12 w-auto object-contain opacity-60 grayscale transition duration-500 hover:scale-110 hover:opacity-100 hover:grayscale-0"
                                    />
                                </div>
                            )),
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
