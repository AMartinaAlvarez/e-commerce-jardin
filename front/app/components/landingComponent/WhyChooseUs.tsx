import { Leaf, Truck, Sprout } from "lucide-react";
import FeatureCard from "./FeaturedCard";

export default function WhyChooseUs() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-darkgreen)] mb-6">
        Por qué elegirnos
      </h2>
      <p className="max-w-xl mx-auto text-gray-700 mb-12">
        Ofrecemos todo lo que necesitas para que tu pasión por la jardinería florezca,
        con productos de la más alta calidad y un servicio excepcional.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <FeatureCard
          icon={<Leaf />}
          title="Productos Ecológicos"
          description="Comprometidos con la sostenibilidad, ofrecemos productos que cuidan de tus plantas y del planeta."
        />
        <FeatureCard
          icon={<Truck />}
          title="Envíos Rápidos"
          description="Recibe tus plantas y herramientas con rapidez y el máximo cuidado en cada entrega."
        />
        <FeatureCard
          icon={<Sprout />}
          title="Asesoramiento Experto"
          description="Nuestro equipo de expertos está listo para ayudarte a resolver tus dudas y tener éxito en tus proyectos."
        />
      </div>
    </section>
  );
}