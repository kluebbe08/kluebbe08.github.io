import { Zap, Settings, Shield, Award, Users, Target } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1721148004441-076584bd02d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHdlbGwlMjBkcmlsbGluZyUyMHJpZ3xlbnwxfHx8fDE3NzMzNDc4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Trusted<br />
              <span className="text-[#1e40af]">Water Well</span><br />
              Solutions
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Delivering excellence and reliability in water well drilling and maintenance services
            </p>
            <button className="bg-[#1e40af] hover:bg-[#1d4ed8] px-8 py-3 rounded-md transition-colors text-lg">
              LEARN MORE
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="relative py-32">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZHJpbGxpbmclMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzczMzUwMTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/70"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">
            Why Choose <span className="text-[#1e40af]">DMC WELL LLC</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mb-16">
            With over 30 years of experience in water well drilling, we combine traditional expertise with modern technology to deliver sustainable water solutions. Our commitment to quality and customer satisfaction sets us apart in the industry.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-transparent">
              <Zap className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold mb-3">Advanced Technology</h3>
              <p className="text-gray-400">
                Utilizing cutting-edge drilling equipment and geological survey technology for optimal well placement and maximum water yield.
              </p>
            </div>
            <div className="bg-transparent">
              <Settings className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold mb-3">Customized Solutions</h3>
              <p className="text-gray-400">
                Tailored water well systems designed to meet your specific needs, whether residential, agricultural, or commercial applications.
              </p>
            </div>
            <div className="bg-transparent">
              <Shield className="w-12 h-12 text-[#1e40af] mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold mb-3">Safety First Approach</h3>
              <p className="text-gray-400">
                Strict adherence to safety protocols and environmental regulations ensuring safe water access for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Award className="w-16 h-16 text-[#1e40af] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-3">Excellence</h3>
              <p className="text-gray-400">
                We strive for the highest standards in every project, ensuring quality workmanship and lasting results.
              </p>
            </div>
            <div className="text-center">
              <Users className="w-16 h-16 text-[#1e40af] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-3">Integrity</h3>
              <p className="text-gray-400">
                Honesty and transparency guide our relationships with clients, partners, and communities.
              </p>
            </div>
            <div className="text-center">
              <Target className="w-16 h-16 text-[#1e40af] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-400">
                We embrace new technologies and methods to provide the most efficient and effective solutions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
