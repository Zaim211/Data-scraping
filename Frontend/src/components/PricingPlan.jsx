import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiX, FiZap, FiUser, FiUsers, FiBriefcase } from 'react-icons/fi';

const PricingPlan = () => {
  const plans = [
    {
      name: "Free",
      price: "$0/month",
      description: "Basic search & limited data",
      icon: <FiUser className="text-blue-500 text-2xl" />,
      features: [
        { text: "100 Searches", available: true },
        { text: "Contact Info", available: false },
        { text: "CSV Export", available: false },
        { text: "AI Enrichment", available: false },
        { text: "Search History", available: false },
        { text: "State Wide Super Search", available: false },
        { text: "Country Wide Super Search", available: false }
      ],
      buttonText: "Get Started",
      buttonVariant: "bg-gray-600 hover:bg-gray-700",
      popular: false
    },
    {
      name: "Starter",
      price: "$44/month",
      description: "For individuals",
      icon: <FiUser className="text-purple-500 text-2xl" />,
      features: [
        { text: "4,000 Monthly Leads", available: true },
        { text: "Contact Information", available: true },
        { text: "CSV Export", available: true },
        { text: "AI Enrichment", available: true },
        { text: "State Wide Super Search", available: false },
        { text: "Country Wide Super Search", available: false }
      ],
      buttonText: "Choose Starter",
      buttonVariant: "bg-purple-600 hover:bg-purple-700",
      popular: false
    },
    {
      name: "Agency",
      price: "$99/month",
      description: "For growing businesses",
      icon: <FiUsers className="text-green-500 text-2xl" />,
      features: [
        { text: "10,000 Monthly Leads", available: true },
        { text: "Contact Information", available: true },
        { text: "CSV Export", available: true },
        { text: "AI Enrichment", available: true },
        { text: "State Wide Super Search", available: true },
        { text: "Country Wide Super Search", available: true }
      ],
      buttonText: "Choose Agency",
      buttonVariant: "bg-green-600 hover:bg-green-700",
      popular: true
    },
    {
      name: "Professional",
      price: "$149/month",
      description: "Need lots of data?",
      icon: <FiBriefcase className="text-indigo-500 text-2xl" />,
      features: [
        { text: "15,000 Monthly Leads", available: true },
        { text: "Contact Information", available: true },
        { text: "CSV Export", available: true },
        { text: "AI Enrichment", available: true },
        { text: "State Wide Super Search", available: true },
        { text: "Country Wide Super Search", available: true }
      ],
      buttonText: "Choose Professional",
      buttonVariant: "bg-indigo-600 hover:bg-indigo-700",
      popular: false
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="py-16 px-2 bg-gradient-to-b from-black to-gray-900/50">
      <div className="container mx-auto max-w-10xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 font-serif">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-sans">
            Choose the perfect plan for your business needs. Scale up or down as needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className={`relative rounded-xl bg-white/5 backdrop-blur-md border ${plan.popular ? 'border-green-500/30' : 'border-white/10'} overflow-hidden transition-all duration-300 hover:shadow-lg ${plan.popular ? 'hover:shadow-green-500/10' : 'hover:shadow-blue-500/10'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}
              
              <div className="p-8">
                <div className="flex items-center mb-4">
                  {plan.icon}
                  <h3 className="text-2xl font-semibold text-white ml-3 font-serif">{plan.name}</h3>
                </div>
                <div className="mb-6">
                  <p className="text-3xl font-bold text-white mb-2">{plan.price}</p>
                  <p className="text-gray-300 font-sans">{plan.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      {feature.available ? (
                        <FiCheck className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                      ) : (
                        <FiX className="text-red-500 mt-1 mr-2 flex-shrink-0" />
                      )}
                      <span className={`${feature.available ? 'text-gray-100' : 'text-gray-500'} font-sans`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full py-3 px-6 rounded-lg font-medium text-white ${plan.buttonVariant} transition-all duration-300 flex items-center justify-center`}
                >
                  {plan.buttonText}
                  {plan.popular && <FiZap className="ml-2" />}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center text-gray-400 font-sans">
          <p>Need custom solutions or enterprise plans? <a href="#" className="text-blue-400 hover:underline">Contact us</a></p>
        </div>
      </div>
    </div>
  );
};

export default PricingPlan;