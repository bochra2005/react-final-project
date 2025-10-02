import { ServiceCard } from './service-card';
import type { ServiceProps } from './service-card';
export function Services() {
  const services: ServiceProps[] = [
    {
      title: "Primary Care",
      description: "Comprehensive healthcare services for patients of all ages, including preventive care, routine check-ups, and management of chronic conditions.",
      icon: "https://cdn-icons-png.flaticon.com/512/3004/3004458.png",
      price: "From $100 per visit"
    },
    {
      title: "Specialized Consultations",
      description: "Expert consultations with specialists in cardiology, neurology, orthopedics, and more to address specific health concerns.",
      icon: "https://cdn-icons-png.flaticon.com/512/3004/3004573.png",
      price: "From $150 per consultation"
    },
    {
      title: "Diagnostic Services",
      description: "State-of-the-art diagnostic services including laboratory tests, imaging studies, and specialized procedures.",
      icon: "https://cdn-icons-png.flaticon.com/512/3004/3004447.png",
      price: "Starting at $75"
    },
    {
      title: "Preventive Health Screenings",
      description: "Comprehensive health screenings to detect potential health issues early and prevent serious conditions.",
      icon: "https://cdn-icons-png.flaticon.com/512/3004/3004466.png",
      price: "Packages from $200"
    },
    {
      title: "Women's Health",
      description: "Specialized care for women including gynecological exams, prenatal care, and menopause management.",
      icon: "https://cdn-icons-png.flaticon.com/512/3004/3004479.png",
      price: "From $125 per visit"
    },
    {
      title: "Pediatric Care",
      description: "Compassionate healthcare for children from newborns to adolescents, including well-child visits and immunizations.",
      icon: "https://cdn-icons-png.flaticon.com/512/3004/3004456.png",
      price: "From $90 per visit"
    },];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our range of services is designed to provide comprehensive care for you and your family.
            </p>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                price={service.price}
              />
            ))}
          </div>
        </div>
      </section>
</div>
  );
}