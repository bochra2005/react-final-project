import { FaHeadset } from 'react-icons/fa';
export function ContactHeader() {
  return (
    <div className="relative bg-gradient-to-r from-blue-800 to-blue-600 py-16 px-4 rounded-2xl mb-16 overflow-hidden">
      <div className="absolute inset-0 bg-blue-900 opacity-20"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full -mr-32 -mt-32 opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full -ml-32 -mb-32 opacity-20"></div>
      <div className="relative z-10 text-center">
        <div className="inline-block bg-white/10 p-4 rounded-full mb-6">
          <FaHeadset className="text-white text-4xl" />
        </div>
        <h1 className="text-4xl font-bold text-white sm:text-5xl mb-4">
          Get in Touch
        </h1>
        <p className="text-xl text-blue-100 max-w-3xl mx-auto">
          Have a question or want to work together? We'd love to hear from you.
          Send us a message and we'll respond as soon as possible.
        </p>
      </div>
    </div>
  );
}
