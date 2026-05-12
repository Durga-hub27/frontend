import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">Antigravity</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
              <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
              <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
              <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-blue-600">Log in</Link>
              <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-8 animate-bounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            v2.0 is now live
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
            Manage your college <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              with CampusSync ERP
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
            The all-in-one Campus administration platform that streamlines your workflow, 
            automates your reports, and helps you scale faster than ever.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/dashboard" className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl">
              Launch Dashboard
            </Link>
            <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Everything you need to scale</h2>
            <p className="text-slate-600">Powerful tools designed for modern administration</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Real-time Analytics', desc: 'Monitor your business metrics in real-time with beautiful dashboards.', icon: '📊' },
              { title: 'Team Collaboration', desc: 'Manage your team with fine-grained permissions and activity logs.', icon: '👥' },
              { title: 'Automated Reports', desc: 'Generate professional PDF reports with a single click.', icon: '📄' }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-2xl hover:shadow-blue-100 transition-all group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-600">Choose the plan that's right for your business</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Starter', price: '$0', features: ['Up to 3 users', 'Basic analytics', 'Community support'] },
              { name: 'Professional', price: '$29', features: ['Unlimited users', 'Advanced reports', 'Priority support'], popular: true },
              { name: 'Enterprise', price: 'Custom', features: ['Custom integrations', 'Dedicated manager', 'SLA guarantee'] }
            ].map((plan, i) => (
              <div key={i} className={`p-8 rounded-[2rem] border transition-all ${
                plan.popular ? 'border-blue-600 shadow-2xl shadow-blue-100 scale-105 z-10' : 'border-slate-100 hover:shadow-xl'
              }`}>
                {plan.popular && <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Most Popular</span>}
                <h3 className="text-xl font-bold mt-4">{plan.name}</h3>
                <div className="my-6">
                  <span className="text-4xl font-black">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-slate-500 font-bold">/mo</span>}
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                      <span className="text-blue-500">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-2xl font-black transition-all ${
                  plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900 text-white rounded-[3rem] mx-4 mb-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-8 md:px-16 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black mb-8 leading-tight">Built by developers, <br />for business leaders.</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 font-medium">
              CampusSync ERP started with a simple goal: to make campus administration as smooth as gravity. 
              We believe that powerful tools should be beautiful, intuitive, and accessible to everyone.
            </p>
            <div className="flex gap-12">
              <div>
                <p className="text-3xl font-black text-blue-400">99.9%</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Uptime</p>
              </div>
              <div>
                <p className="text-3xl font-black text-blue-400">24/7</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Support</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-slate-800 p-8 rounded-[2rem] border border-slate-700 shadow-2xl relative z-10 transform md:rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 bg-blue-500 rounded-xl"></div>
                 <div className="space-y-2">
                   <div className="w-32 h-2 bg-slate-600 rounded"></div>
                   <div className="w-20 h-2 bg-slate-700 rounded"></div>
                 </div>
               </div>
               <div className="space-y-4">
                 <div className="w-full h-2 bg-slate-700 rounded"></div>
                 <div className="w-full h-2 bg-slate-700 rounded"></div>
                 <div className="w-3/4 h-2 bg-slate-700 rounded"></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-300">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50 -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-50 -ml-32 -mb-32"></div>
            <h2 className="text-4xl font-black text-white mb-6 relative">Ready to take control?</h2>
            <p className="text-blue-100 mb-10 text-lg relative">Join 500+ businesses using Antigravity today.</p>
            <Link to="/login" className="bg-white text-blue-600 px-10 py-5 rounded-3xl font-black hover:bg-blue-50 transition-all relative inline-block">
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">A</div>
            <span className="font-bold text-slate-900">Antigravity</span>
          </div>
          <div className="flex gap-8 text-sm font-semibold text-slate-500">
            <a href="#" className="hover:text-blue-600">Privacy</a>
            <a href="#" className="hover:text-blue-600">Terms</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
          </div>
          <div className="text-slate-400 text-sm">
            © 2026 Antigravity. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
