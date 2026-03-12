import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">
            About <span className="text-[#1e40af]">DMC WELL LLC</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Leading the water well drilling industry for over three decades with unmatched expertise and dedication to excellence.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-300 mb-4">
                Founded in 1996, DMC WELL LLC has grown from a small family operation to one of the most trusted names in water well drilling. Our journey began with a simple mission: to provide reliable, sustainable water solutions to communities across the region.
              </p>
              <p className="text-gray-300 mb-4">
                Today, we combine traditional craftsmanship with cutting-edge technology to deliver superior results for residential, agricultural, and commercial clients.
              </p>
              <p className="text-gray-300">
                Our commitment to quality, safety, and customer satisfaction has earned us numerous industry certifications and the trust of thousands of satisfied customers.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-white/10">
                <div className="text-4xl font-bold text-[#1e40af] mb-2">30+</div>
                <p className="text-gray-300">Years Experience</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-white/10">
                <div className="text-4xl font-bold text-[#1e40af] mb-2">5000+</div>
                <p className="text-gray-300">Wells Drilled</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-white/10">
                <div className="text-4xl font-bold text-[#1e40af] mb-2">100%</div>
                <p className="text-gray-300">Satisfaction Rate</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-white/10">
                <div className="text-4xl font-bold text-[#1e40af] mb-2">24/7</div>
                <p className="text-gray-300">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-24 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-300 mb-4">
                Our experienced team of certified professionals brings decades of combined expertise in water well drilling, geological assessment, and water system installation. Each member is dedicated to delivering exceptional service and ensuring the success of every project.
              </p>
              <p className="text-gray-300 mb-4">
                From our skilled drillers to our customer service specialists, everyone at DMC WELL LLC is committed to maintaining the highest standards of workmanship and professionalism.
              </p>
              <p className="text-gray-300">
                We invest in ongoing training and certification to stay at the forefront of industry advancements, ensuring our clients benefit from the latest techniques and technologies.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1659353589462-d407d429a4df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXJzJTIwdGVhbSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzM1MDM4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="DMC WELL LLC Team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
