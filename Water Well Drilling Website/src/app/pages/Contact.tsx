import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">
            Contact <span className="text-[#1e40af]">Us</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Get in touch with our team to discuss your water well needs. We're here to help 24/7.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-md focus:outline-none focus:border-[#1e40af] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-md focus:outline-none focus:border-[#1e40af] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-md focus:outline-none focus:border-[#1e40af] transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-md focus:outline-none focus:border-[#1e40af] transition-colors"
                  >
                    <option>Select a service</option>
                    <option>Well Drilling</option>
                    <option>Pump Installation</option>
                    <option>Well Maintenance</option>
                    <option>Water Testing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-md focus:outline-none focus:border-[#1e40af] transition-colors"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#1e40af] hover:bg-[#1d4ed8] px-8 py-3 rounded-md transition-colors text-lg font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#1e40af]/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-[#1e40af]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-gray-400">(555) 123-4567</p>
                    <p className="text-gray-400">(555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#1e40af]/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-[#1e40af]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-gray-400">info@dmcwellllc.com</p>
                    <p className="text-gray-400">support@dmcwellllc.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#1e40af]/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-[#1e40af]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-gray-400">123 Drilling Way</p>
                    <p className="text-gray-400">Kearney, NE 68847</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#1e40af]/10 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-[#1e40af]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Business Hours</h3>
                    <p className="text-gray-400">Monday - Friday: 7:00 AM - 6:00 PM</p>
                    <p className="text-gray-400">Saturday: 8:00 AM - 4:00 PM</p>
                    <p className="text-gray-400">Emergency Service: 24/7</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 h-64 bg-[#1a1a1a] rounded-lg border border-white/10 flex items-center justify-center">
                <p className="text-gray-400">Map Location</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}