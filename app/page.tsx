'use client';

import { useState } from 'react';

const agents = [
  {
    id: 1,
    name: 'CustomerCare AI',
    category: 'Customer Support',
    description: 'Intelligent customer support agent that handles inquiries 24/7 with natural language understanding.',
    features: ['24/7 Availability', 'Multi-language Support', 'Sentiment Analysis', 'CRM Integration'],
    price: '$299/month',
    image: '🤖',
  },
  {
    id: 2,
    name: 'SalesBoost Pro',
    category: 'Sales',
    description: 'AI-powered sales assistant that qualifies leads, schedules meetings, and follows up automatically.',
    features: ['Lead Qualification', 'Meeting Scheduling', 'Email Automation', 'Pipeline Management'],
    price: '$499/month',
    image: '💼',
  },
  {
    id: 3,
    name: 'ContentGenius',
    category: 'Marketing',
    description: 'Creative AI agent that generates engaging content for social media, blogs, and marketing campaigns.',
    features: ['Content Generation', 'SEO Optimization', 'Multi-platform Publishing', 'Analytics'],
    price: '$399/month',
    image: '✍️',
  },
  {
    id: 4,
    name: 'DataInsight AI',
    category: 'Analytics',
    description: 'Advanced analytics agent that processes data and provides actionable business insights.',
    features: ['Data Processing', 'Predictive Analytics', 'Custom Reports', 'Real-time Dashboards'],
    price: '$599/month',
    image: '📊',
  },
  {
    id: 5,
    name: 'CodeAssist Pro',
    category: 'Development',
    description: 'Developer-focused AI that helps with code review, debugging, and documentation.',
    features: ['Code Review', 'Bug Detection', 'Auto Documentation', 'Best Practices'],
    price: '$449/month',
    image: '💻',
  },
  {
    id: 6,
    name: 'HRHelper AI',
    category: 'Human Resources',
    description: 'HR automation agent for recruitment, onboarding, and employee engagement.',
    features: ['Resume Screening', 'Interview Scheduling', 'Onboarding Automation', 'Employee Surveys'],
    price: '$349/month',
    image: '👥',
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAgent, setSelectedAgent] = useState<number | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

  const categories = ['All', ...Array.from(new Set(agents.map(a => a.category)))];
  const filteredAgents = selectedCategory === 'All' 
    ? agents 
    : agents.filter(a => a.category === selectedCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! Our team will contact you shortly.');
    setShowContactForm(false);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-indigo-600">🤖 AgentHub</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-indigo-600 transition">Home</a>
              <a href="#agents" className="text-gray-700 hover:text-indigo-600 transition">AI Agents</a>
              <a href="#features" className="text-gray-700 hover:text-indigo-600 transition">Features</a>
              <a href="#pricing" className="text-gray-700 hover:text-indigo-600 transition">Pricing</a>
            </div>
            <button
              onClick={() => setShowContactForm(true)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <section id="home" className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Your Business with
            <span className="text-indigo-600"> AI Agents</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover powerful AI agents designed to automate tasks, boost productivity, and drive growth across every department of your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowContactForm(true)}
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
            >
              Request Demo
            </button>
            <a
              href="#agents"
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition shadow-lg border-2 border-indigo-600"
            >
              Browse Agents
            </a>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Why Choose Our AI Agents?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Deploy AI agents in minutes and see results immediately</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2">Enterprise Security</h3>
              <p className="text-gray-600">Bank-level encryption and compliance with global standards</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-bold mb-2">Global Scale</h3>
              <p className="text-gray-600">Serve customers worldwide with multi-language support</p>
            </div>
          </div>
        </div>
      </section>

      <section id="agents" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Our AI Agent Marketplace</h2>
          <p className="text-center text-gray-600 mb-8">Choose from our collection of specialized AI agents</p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAgents.map(agent => (
              <div
                key={agent.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
                onClick={() => setSelectedAgent(agent.id)}
              >
                <div className="p-6">
                  <div className="text-6xl mb-4 text-center">{agent.image}</div>
                  <div className="inline-block bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                    {agent.category}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{agent.name}</h3>
                  <p className="text-gray-600 mb-4">{agent.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {agent.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <span className="text-green-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-indigo-600">{agent.price}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowContactForm(true);
                      }}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Flexible Pricing for Every Business</h2>
          <p className="text-gray-600 mb-12">Start with a free trial, scale as you grow</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-2 border-gray-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <p className="text-4xl font-bold text-indigo-600 mb-4">$99<span className="text-lg text-gray-600">/mo</span></p>
              <ul className="space-y-3 mb-6 text-left">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 1 AI Agent</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 1,000 requests/month</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Email support</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Basic analytics</li>
              </ul>
              <button onClick={() => setShowContactForm(true)} className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition">
                Get Started
              </button>
            </div>
            <div className="border-4 border-indigo-600 rounded-xl p-8 relative">
              <div className="absolute top-0 right-0 bg-indigo-600 text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm font-semibold">
                Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <p className="text-4xl font-bold text-indigo-600 mb-4">$299<span className="text-lg text-gray-600">/mo</span></p>
              <ul className="space-y-3 mb-6 text-left">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 3 AI Agents</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 10,000 requests/month</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Priority support</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Advanced analytics</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Custom integrations</li>
              </ul>
              <button onClick={() => setShowContactForm(true)} className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
                Get Started
              </button>
            </div>
            <div className="border-2 border-gray-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
              <p className="text-4xl font-bold text-indigo-600 mb-4">Custom</p>
              <ul className="space-y-3 mb-6 text-left">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Unlimited AI Agents</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Unlimited requests</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 24/7 dedicated support</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Custom AI development</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> SLA guarantee</li>
              </ul>
              <button onClick={() => setShowContactForm(true)} className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8">Join thousands of companies already using AI agents to scale their operations</p>
          <button
            onClick={() => setShowContactForm(true)}
            className="bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Start Your Free Trial
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">🤖 AgentHub</h3>
              <p className="text-gray-400">Empowering businesses with intelligent AI agents worldwide.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#agents" className="hover:text-white transition">AI Agents</a></li>
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AgentHub. All rights reserved. Serving customers worldwide.</p>
          </div>
        </div>
      </footer>

      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowContactForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold mb-4">Get Started with AI Agents</h3>
            <p className="text-gray-600 mb-6">Fill out the form and our team will contact you within 24 hours.</p>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  placeholder="John Doe"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  placeholder="john@company.com"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Company</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  placeholder="Company Name"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  rows={4}
                  placeholder="Tell us about your needs..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
