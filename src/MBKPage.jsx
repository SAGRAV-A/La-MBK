import { useEffect, useRef, useState } from "react";
import {
    Menu,
    X,
    Compass,
    Leaf,
    MapPin,
    Utensils,
    Shield,
    Play,
    ChevronDown,
    ArrowUpRight,
} from "lucide-react";

const SECTIONS = [
    { id: "portada", label: "Portada", num: "01", icon: Compass },
    { id: "caracteristicas", label: "Características Físicas", num: "02", icon: Leaf },
    { id: "habitat", label: "Hábitat y Distribución", num: "03", icon: MapPin },
    { id: "alimentacion", label: "Alimentación y Comportamiento", num: "04", icon: Utensils },
    { id: "conservacion", label: "Importancia y Conservación", num: "05", icon: Shield },
    { id: "video", label: "Video", num: "06", icon: Play },
];

// Local images served from /public/images
const IMG = {
    hero: import.meta.env.BASE_URL + "images/mbk-adult.png",
    scales: import.meta.env.BASE_URL + "images/mbk-nature.jpg",
    desert: import.meta.env.BASE_URL + "images/desert-sonora.jpg",
    hunting: import.meta.env.BASE_URL + "images/mbk-baby.png",
    nature: import.meta.env.BASE_URL + "images/desert-2.jpg",
};

function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("in");
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
}

function SideNav() {
    const [open, setOpen] = useState(false);
    const [isTouch, setIsTouch] = useState(false);
    const [active, setActive] = useState("portada");
    const ref = useRef(null);

    useEffect(() => {
        const mq = window.matchMedia("(hover: none), (max-width: 768px)");
        const update = () => setIsTouch(mq.matches);
        update();
        mq.addEventListener?.("change", update);
        return () => mq.removeEventListener?.("change", update);
    }, []);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
        );
        SECTIONS.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, []);

    const handleEnter = () => {
        if (!isTouch) setOpen(true);
    };
    const handleLeave = () => {
        if (!isTouch) setOpen(false);
    };
    const handleToggle = () => {
        if (isTouch) setOpen((v) => !v);
    };

    const goTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        if (isTouch) setOpen(false);
    };

    return (
        <nav
            ref={ref}
            className="side-nav"
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            data-testid="side-nav"
        >
            <div
                className={`side-nav-shell ${open ? "open" : ""}`}
                style={{
                    width: open ? 280 : 52,
                    padding: open ? "16px 14px" : "8px",
                }}
            >
                {!open && (
                    <button
                        onClick={handleToggle}
                        aria-label="Abrir menú"
                        data-testid="side-nav-toggle"
                        className="w-9 h-9 flex items-center justify-center text-[var(--mbk-text)] hover:text-[var(--mbk-accent-2)] transition-colors"
                    >
                        <Menu size={20} />
                    </button>
                )}
                {open && (
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between px-2 pb-2 mb-1 border-b border-[var(--mbk-line)]">
                            <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-muted)]">
                                Índice
                            </span>
                            {isTouch && (
                                <button
                                    onClick={handleToggle}
                                    aria-label="Cerrar menú"
                                    data-testid="side-nav-close"
                                    className="text-[var(--mbk-muted)] hover:text-[var(--mbk-text)]"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        {SECTIONS.map((s) => {
                            const Icon = s.icon;
                            const isActive = active === s.id;
                            return (
                                <button
                                    key={s.id}
                                    onClick={() => goTo(s.id)}
                                    data-testid={`side-nav-item-${s.id}`}
                                    className={`group flex items-center gap-3 px-3 py-2.5 text-left rounded-md transition-all ${
                                        isActive
                                            ? "bg-[rgba(111,138,77,0.12)] text-[var(--mbk-accent-2)]"
                                            : "text-[var(--mbk-text)] hover:bg-[rgba(255,255,255,0.03)] hover:text-[var(--mbk-accent-2)]"
                                    }`}
                                >
                                    <span
                                        className={`text-[10px] tracking-[0.2em] w-6 ${
                                            isActive
                                                ? "text-[var(--mbk-accent)]"
                                                : "text-[var(--mbk-muted)]"
                                        }`}
                                    >
                                        {s.num}
                                    </span>
                                    <Icon
                                        size={15}
                                        className={
                                            isActive
                                                ? "text-[var(--mbk-accent)]"
                                                : "text-[var(--mbk-muted)] group-hover:text-[var(--mbk-accent)]"
                                        }
                                    />
                                    <span className="font-body text-[13px] leading-snug">
                                        {s.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </nav>
    );
}

function SectionLabel({ num, label }) {
    return (
        <div className="flex items-center gap-4 mb-8 reveal">
            <span className="text-[var(--mbk-gold)] font-body text-xs tracking-[0.3em] uppercase">
                {num}
            </span>
            <span className="h-px w-12 bg-[var(--mbk-gold)] opacity-50" />
            <span className="text-[var(--mbk-muted)] font-body text-xs tracking-[0.25em] uppercase">
                {label}
            </span>
        </div>
    );
}

function Hero() {
    return (
        <section
            id="portada"
            className="hero-bg relative min-h-screen flex items-center"
            data-testid="section-portada"
        >
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32 w-full grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 relative z-10">
                    <div className="reveal flex items-center gap-3 mb-8">
                        <span className="h-px w-10 bg-[var(--mbk-gold)]" />
                        <span className="font-body text-[11px] tracking-[0.4em] uppercase text-[var(--mbk-muted)]">
                            Lampropeltis getula nigrita
                        </span>
                    </div>
                    <h1
                        className="h-display reveal text-[clamp(2.6rem,6.5vw,5.8rem)] text-[var(--mbk-text)] mb-6"
                        data-testid="hero-title"
                    >
                        Serpiente Topo
                        <br />
                        <em className="italic text-[var(--mbk-accent-2)]">
                            Negra
                        </em>{" "}
                        Mexicana
                    </h1>
                    <p
                        className="reveal font-display italic text-[var(--mbk-muted)] text-[clamp(1.05rem,1.6vw,1.35rem)] mb-10 max-w-xl"
                        style={{ animationDelay: "0.15s" }}
                    >
                        Una de las serpientes más fascinantes y apreciadas de
                        México.
                    </p>
                    <p
                        className="reveal font-body text-[15px] leading-[1.85] text-[var(--mbk-text)]/85 max-w-xl mb-10"
                        style={{ animationDelay: "0.3s" }}
                    >
                        La Serpiente Topo Negra Mexicana —conocida
                        internacionalmente como{" "}
                        <em className="text-[var(--mbk-accent-2)] not-italic font-medium">
                            Mexican Black Kingsnake
                        </em>{" "}
                        o MBK— es una serpiente no venenosa originaria del
                        noroeste de México. Destaca por su impresionante color
                        negro brillante y su temperamento generalmente dócil,
                        características que la han convertido en una de las
                        especies más populares entre los aficionados a los
                        reptiles.
                    </p>
                    <div
                        className="reveal flex flex-wrap items-center gap-6"
                        style={{ animationDelay: "0.45s" }}
                    >
                        <button
                            onClick={() =>
                                document
                                    .getElementById("caracteristicas")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            data-testid="hero-explore-btn"
                            className="group inline-flex items-center gap-3 px-6 py-3 border border-[var(--mbk-accent)] text-[var(--mbk-accent-2)] hover:bg-[var(--mbk-accent)] hover:text-[#0a0a0a] transition-all rounded-full"
                        >
                            <span className="font-body text-sm tracking-wide">
                                Explorar la especie
                            </span>
                            <ArrowUpRight
                                size={16}
                                className="group-hover:rotate-45 transition-transform"
                            />
                        </button>
                        <div className="flex items-center gap-2 text-[var(--mbk-muted)]">
                            <ChevronDown
                                size={16}
                                className="animate-bounce"
                            />
                            <span className="font-body text-xs tracking-[0.2em] uppercase">
                                Desplázate
                            </span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 relative">
                    <div className="reveal img-frame aspect-[3/4] relative">
                        <img
                            src={IMG.hero}
                            alt="Serpiente Topo Negra Mexicana adulta"
                            className="w-full h-full object-cover"
                            loading="eager"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                            <div>
                                <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-muted)]">
                                    Espécimen adulto
                                </p>
                                <p className="font-display italic text-[var(--mbk-text)] text-lg">
                                    MBK · Sonora, México
                                </p>
                            </div>
                        </div>
                    </div>
                    <div
                        className="absolute -bottom-6 -left-6 hidden md:block reveal"
                        style={{ animationDelay: "0.5s" }}
                    >
                        <div className="bg-[var(--mbk-panel)] border border-[var(--mbk-line)] px-5 py-4 rounded-sm">
                            <div className="flex items-baseline gap-2">
                                <span className="font-display text-3xl text-[var(--mbk-accent-2)]">
                                    150
                                </span>
                                <span className="font-body text-xs text-[var(--mbk-muted)]">
                                    cm máx.
                                </span>
                            </div>
                            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-[var(--mbk-muted)] mt-1">
                                Longitud adulta
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-6 md:left-12 lg:left-20">
                <span className="vtext">Capítulo I — Portada</span>
            </div>
        </section>
    );
}

function Caracteristicas() {
    return (
        <section
            id="caracteristicas"
            className="py-28 md:py-36 px-6 md:px-12 lg:px-20"
            data-testid="section-caracteristicas"
        >
            <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                    <SectionLabel num="02" label="Características" />
                    <h2 className="h-display text-[clamp(2rem,4.5vw,3.6rem)] text-[var(--mbk-text)] mb-6 reveal">
                        Una armadura
                        <br />
                        <em className="italic text-[var(--mbk-accent-2)]">
                            de obsidiana viva
                        </em>
                    </h2>
                    <div
                        className="reveal img-frame aspect-[4/5] mt-8"
                        style={{ animationDelay: "0.2s" }}
                    >
                        <img
                            src={IMG.scales}
                            alt="Primer plano de escamas negras brillantes"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
                <div className="lg:col-span-7 space-y-8">
                    <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                        La Mexican Black Kingsnake pertenece al género{" "}
                        <em className="text-[var(--mbk-accent-2)] not-italic font-medium">
                            Lampropeltis
                        </em>
                        , conocido comúnmente como serpientes rey. Los
                        ejemplares adultos suelen medir entre 90 y 150
                        centímetros de longitud.
                    </p>
                    <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                        Su característica más distintiva es su coloración
                        completamente negra, acompañada de escamas brillantes
                        que reflejan la luz y producen un{" "}
                        <em className="font-display text-[var(--mbk-accent-2)] not-italic text-lg">
                            efecto casi metálico
                        </em>
                        .
                    </p>
                    <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                        A diferencia de muchas otras serpientes, la MBK posee
                        una constitución robusta y musculosa, lo que le permite
                        desenvolverse eficazmente en diversos tipos de terreno.
                    </p>

                    <div className="hairline my-10" />

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-[var(--mbk-line)]">
                        {[
                            { k: "Género", v: "Lampropeltis" },
                            { k: "Longitud", v: "90 – 150 cm" },
                            { k: "Veneno", v: "No venenosa" },
                            { k: "Coloración", v: "Negro azabache" },
                            { k: "Constitución", v: "Robusta" },
                            { k: "Escamas", v: "Brillo metálico" },
                        ].map((d, i) => (
                            <div
                                key={i}
                                className="bg-[var(--mbk-bg)] p-5 reveal"
                                style={{ animationDelay: `${i * 0.05}s` }}
                            >
                                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-[var(--mbk-muted)] mb-2">
                                    {d.k}
                                </p>
                                <p className="font-display text-xl text-[var(--mbk-text)]">
                                    {d.v}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function Habitat() {
    return (
        <section
            id="habitat"
            className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 bg-[var(--mbk-bg-2)]"
            data-testid="section-habitat"
        >
            <div className="scale-divider absolute top-0 inset-x-0" />
            <div className="max-w-[1400px] mx-auto">
                <div className="grid lg:grid-cols-12 gap-12 items-end mb-16">
                    <div className="lg:col-span-6">
                        <SectionLabel num="03" label="Hábitat y Distribución" />
                        <h2 className="h-display text-[clamp(2rem,4.5vw,3.6rem)] text-[var(--mbk-text)] reveal">
                            ¿Dónde
                            <em className="italic text-[var(--mbk-accent-2)]">
                                {" "}
                                vive
                            </em>
                            ?
                        </h2>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <p
                            className="reveal font-display italic text-[var(--mbk-muted)] text-xl md:text-2xl leading-snug"
                            style={{ animationDelay: "0.1s" }}
                        >
                            “Donde la piedra arde de día y se enfría con la luna
                            — allí caza la MBK.”
                        </p>
                    </div>
                </div>

                <div className="reveal img-frame relative aspect-[21/9] mb-16">
                    <img
                        src={IMG.desert}
                        alt="Paisaje desértico del noroeste de México"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 max-w-md">
                        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-muted)] mb-1">
                            Distribución principal
                        </p>
                        <p className="font-display text-3xl md:text-4xl text-[var(--mbk-text)]">
                            Sonora · Noroeste de México
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 space-y-6">
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            La Serpiente Topo Negra Mexicana es originaria
                            principalmente del estado de{" "}
                            <em className="text-[var(--mbk-accent-2)] not-italic font-medium">
                                Sonora
                            </em>{" "}
                            y otras regiones del noroeste de México.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Habita zonas áridas, semidesérticas, matorrales y
                            áreas rocosas donde puede encontrar refugio bajo
                            piedras, troncos y madrigueras abandonadas.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Gracias a su capacidad de adaptación, puede
                            sobrevivir en ambientes con temperaturas extremas,
                            siempre que disponga de refugios adecuados para
                            regular su temperatura corporal.
                        </p>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="border border-[var(--mbk-line)] p-7 reveal">
                            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-gold)] mb-4">
                                Ecotonos preferidos
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Matorral xerófilo",
                                    "Zonas semidesérticas",
                                    "Afloramientos rocosos",
                                    "Cauces secos y arroyos",
                                    "Madrigueras abandonadas",
                                ].map((it, i) => (
                                    <li
                                        key={i}
                                        className="flex items-center gap-3 font-body text-[15px] text-[var(--mbk-text)]/90"
                                    >
                                        <span className="h-px w-6 bg-[var(--mbk-accent)]" />
                                        {it}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Alimentacion() {
    return (
        <section
            id="alimentacion"
            className="py-28 md:py-36 px-6 md:px-12 lg:px-20"
            data-testid="section-alimentacion"
        >
            <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-6 order-2 lg:order-1">
                    <div className="reveal img-frame aspect-[4/5]">
                        <img
                            src={IMG.hunting}
                            alt="MBK explorando su entorno"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                    <SectionLabel num="04" label="Alimentación y Comportamiento" />
                    <h2 className="h-display text-[clamp(2rem,4.5vw,3.6rem)] text-[var(--mbk-text)] mb-8 reveal">
                        Constrictora,
                        <br />
                        <em className="italic text-[var(--mbk-accent-2)]">
                            paciente y precisa
                        </em>
                    </h2>
                    <div className="space-y-6">
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            La MBK es una serpiente carnívora que se alimenta
                            principalmente de pequeños mamíferos, aves,
                            lagartijas y otras serpientes.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Como otras serpientes rey, posee cierta resistencia
                            natural al veneno de algunas especies, lo que le
                            permite alimentarse{" "}
                            <em className="text-[var(--mbk-accent-2)] not-italic font-medium">
                                ocasionalmente de otras serpientes
                            </em>
                            .
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Su método de caza consiste en la{" "}
                            <em className="font-display text-xl text-[var(--mbk-accent-2)] not-italic">
                                constricción
                            </em>
                            : rodea a su presa con su cuerpo y la inmoviliza
                            antes de ingerirla.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Generalmente presenta un comportamiento tranquilo y
                            curioso, aunque puede mostrarse defensiva cuando se
                            siente amenazada.
                        </p>
                    </div>

                    <div className="hairline my-10" />

                    <div className="grid grid-cols-2 gap-6">
                        <div className="reveal">
                            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-gold)] mb-2">
                                Dieta
                            </p>
                            <p className="font-display text-xl text-[var(--mbk-text)] leading-snug">
                                Roedores, aves, lagartijas y serpientes
                            </p>
                        </div>
                        <div className="reveal">
                            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-gold)] mb-2">
                                Temperamento
                            </p>
                            <p className="font-display text-xl text-[var(--mbk-text)] leading-snug">
                                Dócil y curioso
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Conservacion() {
    return (
        <section
            id="conservacion"
            className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 bg-[var(--mbk-bg-2)]"
            data-testid="section-conservacion"
        >
            <div className="scale-divider absolute top-0 inset-x-0" />
            <div className="max-w-[1400px] mx-auto">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <SectionLabel num="05" label="Importancia ecológica" />
                        <h2 className="h-display text-[clamp(2rem,4.5vw,3.6rem)] text-[var(--mbk-text)] mb-8 reveal">
                            Guardiana
                            <br />
                            <em className="italic text-[var(--mbk-accent-2)]">
                                del equilibrio
                            </em>
                        </h2>
                        <div
                            className="reveal img-frame aspect-[4/3]"
                            style={{ animationDelay: "0.15s" }}
                        >
                            <img
                                src={IMG.nature}
                                alt="MBK en su entorno natural"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="lg:col-span-7 space-y-6">
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            La Serpiente Topo Negra Mexicana desempeña un papel
                            importante en los ecosistemas donde habita, ya que
                            ayuda a controlar poblaciones de roedores y otros
                            pequeños animales.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Además, contribuye al equilibrio ecológico al formar
                            parte de la cadena alimenticia de su entorno.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            Aunque actualmente no se considera una especie
                            gravemente amenazada, la{" "}
                            <em className="text-[var(--mbk-accent-2)] not-italic font-medium">
                                pérdida de hábitat
                            </em>{" "}
                            y la captura ilegal para el comercio de animales
                            exóticos pueden afectar a algunas poblaciones
                            locales.
                        </p>
                        <p className="reveal font-body text-[16px] md:text-[17px] leading-[1.95] text-[var(--mbk-text)]/90">
                            La conservación de los ecosistemas naturales es
                            fundamental para garantizar la supervivencia de
                            esta especie en el futuro.
                        </p>

                        <div className="hairline my-8" />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    n: "01",
                                    t: "Control",
                                    d: "Regula poblaciones de roedores en zonas áridas.",
                                },
                                {
                                    n: "02",
                                    t: "Cadena",
                                    d: "Eslabón clave en el ecosistema sonorense.",
                                },
                                {
                                    n: "03",
                                    t: "Amenazas",
                                    d: "Tráfico ilegal y pérdida de hábitat.",
                                },
                            ].map((c, i) => (
                                <div
                                    key={i}
                                    className="border-t border-[var(--mbk-line)] pt-5 reveal"
                                    style={{ animationDelay: `${i * 0.08}s` }}
                                >
                                    <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--mbk-gold)] mb-2">
                                        {c.n} · {c.t}
                                    </p>
                                    <p className="font-body text-[14px] leading-relaxed text-[var(--mbk-text)]/85">
                                        {c.d}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Video() {
    return (
        <section
            id="video"
            className="py-28 md:py-36 px-6 md:px-12 lg:px-20"
            data-testid="section-video"
        >
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-4 mb-6 reveal">
                        <span className="h-px w-12 bg-[var(--mbk-gold)] opacity-50" />
                        <span className="font-body text-[11px] tracking-[0.4em] uppercase text-[var(--mbk-muted)]">
                            Capítulo VI · Documento visual
                        </span>
                        <span className="h-px w-12 bg-[var(--mbk-gold)] opacity-50" />
                    </div>
                    <h2 className="h-display text-[clamp(2rem,4.5vw,3.6rem)] text-[var(--mbk-text)] reveal">
                        Conoce más sobre la
                        <br />
                        <em className="italic text-[var(--mbk-accent-2)]">
                            MBK
                        </em>
                    </h2>
                </div>

                <div className="reveal video-wrap" data-testid="video-frame">
                    <iframe
                        src="https://www.youtube.com/embed/4pXBSFuKeaY"
                        title="Mexican Black Kingsnake"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                </div>

                <p
                    className="reveal font-display italic text-center text-[var(--mbk-muted)] text-lg md:text-xl mt-10 max-w-3xl mx-auto leading-relaxed"
                    style={{ animationDelay: "0.2s" }}
                >
                    “La Mexican Black Kingsnake es una especie emblemática del
                    noroeste de México y un excelente ejemplo de la diversidad
                    biológica presente en los ecosistemas áridos del país.”
                </p>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="border-t border-[var(--mbk-line)] py-12 px-6 md:px-12 lg:px-20">
            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <p className="font-display text-2xl text-[var(--mbk-text)]">
                        Mexican Black Kingsnake
                    </p>
                    <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--mbk-muted)] mt-1">
                        Lampropeltis getula nigrita
                    </p>
                </div>
                <div className="font-body text-[12px] text-[var(--mbk-muted)] max-w-md md:text-right">
                    Página informativa con fines educativos. Contenido sobre la
                    fauna del desierto sonorense.
                </div>
            </div>
        </footer>
    );
}

export default function MBKPage() {
    useReveal();
    return (
        <div className="grain relative overflow-x-hidden">
            <SideNav />
            <Hero />
            <Caracteristicas />
            <Habitat />
            <Alimentacion />
            <Conservacion />
            <Video />
            <Footer />
        </div>
    );
}
