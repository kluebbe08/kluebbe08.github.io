import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { MapPin, Calendar } from 'lucide-react';

export default function Projects() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">
            Our <span className="text-[#1e40af]">Projects</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Explore our portfolio of successful water well installations across residential, agricultural, and commercial sectors.
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
          
          <div className="space-y-16">
            {/* Project 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666987571073-ce052bb99388?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBpcnJpZ2F0aW9uJTIwd2VsbHxlbnwxfHx8fDE3NzMzNTAxNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Agricultural Well Installation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4">Agricultural Well Installation</h3>
                <div className="flex items-center gap-4 text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Grand Island</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>March 2025</span>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">
                  Complete 500-foot deep well installation for a 200-acre farm, providing reliable irrigation water. The project included advanced geological surveying, precision drilling, and installation of a high-capacity submersible pump system.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• Depth: 500 feet</li>
                  <li>• Flow Rate: 150 GPM</li>
                  <li>• Well Diameter: 8 inches</li>
                  <li>• Completion Time: 3 days</li>
                </ul>
              </div>
            </div>

            {/* Project 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-3xl font-bold mb-4">Commercial Complex Water System</h3>
                <div className="flex items-center gap-4 text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>North Platte</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>January 2026</span>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">
                  Multi-well system for a new commercial development, including three production wells and complete distribution infrastructure. The project required careful coordination and adherence to strict commercial standards.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• Number of Wells: 3</li>
                  <li>• Average Depth: 400 feet</li>
                  <li>• Total Flow Rate: 300 GPM</li>
                  <li>• Project Duration: 2 weeks</li>
                </ul>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden order-1 md:order-2">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1563883980716-df710d018a53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwZHJpbGxpbmclMjBwcm9qZWN0fGVufDF8fHx8MTc3MzM1MDE3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Commercial Drilling Project"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Project 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1708244546493-079b001e0b5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwd2F0ZXIlMjB3ZWxsJTIwcHVtcHxlbnwxfHx8fDE3NzMzNTAxODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Residential Well Installation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4">Residential Property Water System</h3>
                <div className="flex items-center gap-4 text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Hastings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>December 2025</span>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">
                  Complete water well system for a new residential home, including drilling, pump installation, pressure tank, and water treatment system. The homeowner now enjoys clean, reliable water supply.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• Depth: 300 feet</li>
                  <li>• Flow Rate: 20 GPM</li>
                  <li>• Well Diameter: 6 inches</li>
                  <li>• Completion Time: 2 days</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}