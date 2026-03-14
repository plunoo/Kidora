import React from 'react';
import { CheckCircle2, AlertCircle, Info, Table, Calculator, MessageCircle } from 'lucide-react';
import { PRODUCTS, CONTACT_INFO } from '../constants';
import { motion } from 'motion/react';

export const InstallmentPlan = () => {
  const [selectedProductId, setSelectedProductId] = React.useState(PRODUCTS[0].id);
  const selectedProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];

  const requirements = [
    { title: 'Ghana Card', desc: 'Valid national identification card.' },
    { title: '40% Deposit', desc: 'Down payment based on the total price.' },
    { title: 'Weekly/Monthly Payments', desc: 'Choose a plan that fits your income cycle.' },
  ];

  const notRequired = [
    'No Mortgage',
    'No Proof of Income',
    'No Guarantor',
    'No Bank Statements',
  ];

  const whatsappMsg = encodeURIComponent(`Hi Kidora, I've calculated the installment for the ${selectedProduct.model} ${selectedProduct.storage} and I'd like to apply. Deposit: GHC ${selectedProduct.deposit}.`);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Installment Plans</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          At Kidora, we believe everyone deserves a premium smartphone. Our flexible payment plans make it easier for you to own your dream iPhone without breaking the bank.
        </p>
      </section>

      {/* Calculator Section */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 md:p-12 bg-gray-50">
            <div className="flex items-center gap-3 mb-8">
              <Calculator className="w-8 h-8 text-amber-600" />
              <h2 className="text-2xl font-bold text-gray-900">Installment Calculator</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Select iPhone Model</label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white font-medium"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.model} {p.storage}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-gray-200 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Full Cash Price</span>
                  <span className="text-xl font-bold text-gray-900">GHC {selectedProduct.price.toLocaleString()}</span>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex justify-between items-center">
                  <span className="text-amber-600 font-bold">40% Down Payment</span>
                  <span className="text-2xl font-black text-amber-600">GHC {selectedProduct.deposit.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12 bg-black text-white flex flex-col justify-center">
            <h3 className="text-xl font-bold mb-8 text-amber-500 uppercase tracking-widest">Choose Your Payment Plan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <p className="text-amber-500 text-xs font-bold uppercase mb-2">Weekly Plan</p>
                <p className="text-3xl font-bold">GHC {selectedProduct.weekly.toLocaleString()}</p>
                <p className="text-gray-400 text-sm mt-1">Per week</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <p className="text-amber-500 text-xs font-bold uppercase mb-2">Monthly Plan</p>
                <p className="text-3xl font-bold">GHC {selectedProduct.monthly.toLocaleString()}</p>
                <p className="text-gray-400 text-sm mt-1">Per month</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-amber-500 text-black py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-amber-400 transition-all"
            >
              Apply Now on WhatsApp <MessageCircle className="w-5 h-5" />
            </a>
            <p className="text-center text-gray-500 text-xs mt-4 italic">
              * Approval is subject to verification of your Ghana Card.
            </p>
          </div>
        </div>
      </section>

      {/* Requirements Grid */}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-amber-50 p-10 rounded-3xl border border-amber-100">
          <h2 className="text-2xl font-bold text-amber-900 mb-8 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-amber-600" />
            What You Need
          </h2>
          <div className="space-y-6">
            {requirements.map((req) => (
              <div key={req.title}>
                <h3 className="font-bold text-amber-900">{req.title}</h3>
                <p className="text-amber-700/80">{req.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 p-10 rounded-3xl text-white">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <AlertCircle className="w-8 h-8 text-amber-500" />
            What's NOT Required
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {notRequired.map((item) => (
              <div key={item} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 flex gap-3">
            <Info className="w-6 h-6 text-amber-500 shrink-0" />
            <p className="text-sm text-gray-300">
              We focus on accessibility. Our goal is to make high-end technology available to every Ghanaian consumer.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 mb-6">
          <Table className="w-8 h-8 text-amber-600" />
          <h2 className="text-3xl font-bold text-gray-900">Full Pricing Table</h2>
        </div>
        
        <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 font-bold text-gray-900">Model & Storage</th>
                <th className="px-6 py-4 font-bold text-gray-900">Full Price</th>
                <th className="px-6 py-4 font-bold text-amber-600">40% Deposit</th>
                <th className="px-6 py-4 font-bold text-gray-900">Weekly</th>
                <th className="px-6 py-4 font-bold text-gray-900">Monthly</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {PRODUCTS.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{p.model}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">{p.storage}</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-600">GHC {p.price.toLocaleString()}</td>
                  <td className="px-6 py-4 font-bold text-amber-600">GHC {p.deposit.toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-600">GHC {p.weekly.toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-600 font-semibold">GHC {p.monthly.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-500 rounded-3xl p-12 text-center">
        <h2 className="text-3xl font-bold text-black mb-4">Ready to get started?</h2>
        <p className="text-black/80 mb-8 max-w-xl mx-auto font-medium">
          Contact us today to verify availability and start your application. Most approvals happen within 24 hours!
        </p>
        <a
          href="https://wa.me/233244040036"
          className="inline-block bg-black text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg"
        >
          Chat with an Agent
        </a>
      </section>
    </div>
  );
};
