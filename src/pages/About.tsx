import { ShieldCheck, Target, Heart, Users } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  const values = [
    { icon: ShieldCheck, title: 'Authenticity', desc: 'We only sell 100% original, sealed iPhones. No refurbished or fake devices.' },
    { icon: Target, title: 'Affordability', desc: 'Our installment plans are designed to make premium tech accessible to everyone.' },
    { icon: Heart, title: 'Customer Service', desc: 'We treat every customer like family, providing support long after the sale.' },
    { icon: Users, title: 'Trust', desc: 'Built on transparency and honesty. No hidden charges, no stress.' },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            Kidora Phones & Accessories is a trusted Ghanaian phone shop committed to making quality iPhones accessible to every Ghanaian.
          </motion.p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Making iPhones Affordable</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in Accra, Kidora Phones & Accessories started with a simple mission: to bridge the gap between premium technology and the average Ghanaian consumer.
              </p>
              <p>
                We noticed that while many Ghanaians wanted the quality and reliability of iPhones, the high upfront cost was often a barrier. That's why we introduced our 40% down payment installment plan.
              </p>
              <p>
                Today, we are proud to have helped thousands of Ghanaians own their dream phones through a process that is transparent, fair, and accessible.
              </p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-3xl aspect-video relative overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1556740734-7f9583b8758c?auto=format&fit=crop&q=80&w=1000"
              alt="Kidora Shop"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-black shadow-lg">
                Our Shop at Circle Mall
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-amber-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">Our Mission</h2>
          <p className="text-2xl text-black/80 max-w-4xl mx-auto font-medium leading-tight">
            "To make high-quality iPhones affordable and accessible for every Ghanaian through innovative and flexible payment solutions."
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
          <p className="text-gray-500">The principles that guide everything we do at Kidora.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, idx) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center"
            >
              <div className="bg-amber-100 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <value.icon className="text-amber-600 w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
