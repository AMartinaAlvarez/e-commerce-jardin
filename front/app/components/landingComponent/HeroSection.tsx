'use client';

export default function HeroSection() {
  return (
    <section className="relative bg-[url('/images/green-leaves.jpg')] bg-cover bg-center rounded-2xl overflow-hidden mt-8 text-center text-white px-6 py-24">
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Transforma tu espacio. Cultiva tu bienestar.
        </h1>
        <p className="mb-8 text-lg font-light">
          Descubre una selección única de plantas y herramientas para dar vida a tu hogar y jardín.
        </p>
        <button
          className="bg-[var(--color-orange)] hover:bg-[var(--color-orange2)] text-white px-6 py-3 rounded-full font-semibold transition-colors"
        >
          Explorar Productos
        </button>
      </div>
    </section>
  );
}