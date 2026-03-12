import { Droplet, Wrench, TestTube, ShieldCheck } from 'lucide-react';

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">
            Our <span className="text-[#1e40af]">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Comprehensive water well solutions tailored to meet your specific needs, from initial drilling to ongoing maintenance.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Well Drilling */}
            <div className="bg-[#1a1a1a] p-8 rounded-lg border border-white/10">
              <Droplet className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-4">Well Drilling</h3>
              <p className="text-gray-300 mb-6">
                Professional water well drilling services for residential, agricultural, and commercial properties. We use advanced drilling techniques to reach optimal water sources at various depths.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Residential well drilling</li>
                <li>• Agricultural irrigation wells</li>
                <li>• Commercial and industrial wells</li>
                <li>• Geothermal well systems</li>
              </ul>
            </div>

            {/* Pump Installation */}
            <div className="bg-[#1a1a1a] p-8 rounded-lg border border-white/10">
              <Wrench className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-4">Pump Installation & Repair</h3>
              <p className="text-gray-300 mb-6">
                Expert installation and repair of water well pumps and pressure systems. We work with all major pump brands and can recommend the best system for your needs.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Submersible pump installation</li>
                <li>• Jet pump systems</li>
                <li>• Pump repair and replacement</li>
                <li>• Pressure tank installation</li>
              </ul>
            </div>

            {/* Water Testing */}
            <div className="bg-[#1a1a1a] p-8 rounded-lg border border-white/10">
              <TestTube className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-4">Water Testing & Analysis</h3>
              <p className="text-gray-300 mb-6">
                Comprehensive water quality testing to ensure your water is safe and meets all regulatory standards. We provide detailed analysis and recommendations.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Bacteria and contaminant testing</li>
                <li>• Mineral content analysis</li>
                <li>• pH and hardness testing</li>
                <li>• Treatment system recommendations</li>
              </ul>
            </div>

            {/* Well Maintenance */}
            <div className="bg-[#1a1a1a] p-8 rounded-lg border border-white/10">
              <ShieldCheck className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-4">Well Maintenance</h3>
              <p className="text-gray-300 mb-6">
                Regular maintenance services to keep your well operating at peak efficiency. Preventive care extends the life of your well and prevents costly repairs.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Annual well inspections</li>
                <li>• Well cleaning and rehabilitation</li>
                <li>• System troubleshooting</li>
                <li>• Emergency repair services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact us today for a free consultation and quote. Our team is ready to help you with all your water well needs.
          </p>
          <button className="bg-[#ff6b35] hover:bg-[#ff8555] px-8 py-3 rounded-md transition-colors text-lg">
            Request a Quote
          </button>
        </div>
      </section>
    </div>
  );
}