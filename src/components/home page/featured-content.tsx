import { Link } from 'react-router';
export function FeaturedContent() {
  const featuredItems = [
    {
      title: "Specialized Care",
      description: "Our team of specialists provides expert care across all medical disciplines.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      link: "/services"
    },
    {
      title: "State-of-the-Art Facilities",
      description: "Experience healthcare in our modern, comfortable facilities with the latest technology.",
      image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      link: "/about-us"
    },
    {
      title: "Patient-Centered Approach",
      description: "We believe in personalized care that puts your needs and comfort first.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      link: "/contact-us"
    }
  ];
return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Featured Services</h2>
        <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Discover our range of specialized services designed to provide you with comprehensive healthcare solutions.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredItems.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-48 object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <Link to={item.link} className="text-blue-600 font-medium hover:text-blue-800 transition-colors">
                  Learn more →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}