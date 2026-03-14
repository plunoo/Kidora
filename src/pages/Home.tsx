import { ArrowRight, ShieldCheck, CreditCard, UserCheck, Smartphone, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  const usps = [
    { icon: ShieldCheck, title: '100% Original', desc: 'Sealed iPhones with warranty' },
    { icon: CreditCard, title: '40% Down Payment', desc: 'Pay small small with ease' },
    { icon: UserCheck, title: 'No Guarantor', desc: 'Just your Ghana Card required' },
    { icon: Smartphone, title: 'Weekly & Monthly', desc: 'Flexible plans for everyone' },
  ];

  const steps = [
    { number: '01', title: 'Choose Your Phone', desc: 'Select from our wide range of original iPhones.' },
    { number: '02', title: 'Make 40% Deposit', desc: 'Pay your down payment to secure the device.' },
    { number: '03', title: 'Pay Weekly/Monthly', desc: 'Spread the balance over flexible installments.' },
    { number: '04', title: 'Enjoy Your Device', desc: 'Walk away with your new phone immediately!' },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=2000"
            alt="iPhone Hero"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-amber-500 text-black font-bold px-3 py-1 rounded-full text-xs uppercase tracking-widest mb-6">
              Buy Now, Pay Later
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Own an iPhone from <span className="text-amber-500">GHC 760</span> down!
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              100% original iPhones. No guarantor, no proof of income. Just your Ghana Card and 40% deposit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="bg-amber-500 text-black px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-amber-400 transition-all hover:scale-105"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/installment-plan"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
              >
                View Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* USPs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, idx) => (
            <motion.div
              key={usp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center"
            >
              <div className="bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                <usp.icon className="text-amber-600 w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{usp.title}</h3>
              <p className="text-sm text-gray-500">{usp.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Phones</h2>
            <p className="text-gray-500 mt-2">Latest arrivals and best sellers</p>
          </div>
          <Link to="/shop" className="text-amber-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            See All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-black py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Getting your dream iPhone is easier than ever. Follow these simple steps to start your journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {steps.map((step, idx) => (
              <div key={step.number} className="relative">
                <div className="text-6xl font-black text-white/10 absolute -top-8 -left-4 z-0">
                  {step.number}
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3 text-amber-500">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-gray-500">Join thousands of happy iPhone owners in Ghana.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6">"{t.text}"</p>
              <p className="font-bold text-gray-900">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Map Embed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-100 rounded-3xl overflow-hidden h-[400px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.814237198144!2d-0.2110595!3d5.5723466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9982422776c5%3A0x889895690334812b!2sCircle%20Mall!5e0!3m2!1sen!2sgh!4v1710000000000!5m2!1sen!2sgh"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="absolute bottom-6 left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
            <h3 className="font-bold text-gray-900 mb-2">Visit Our Shop</h3>
            <p className="text-sm text-gray-600 mb-4">Circle Mall, Block A, Shop 26, Accra, Ghana</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 font-bold text-sm hover:underline"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
