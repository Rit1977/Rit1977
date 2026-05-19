import React from "react";

export default function Home() {
  const investmentPlans = [
    {
      id: 1,
      name: "Starter Plan",
      investment: "₹950",
      returns: "₹4,500",
      description: "Perfect for beginners looking to start their crypto journey",
      features: [
        "Basic market insights",
        "Daily updates",
        "Community support",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      name: "Growth Plan",
      investment: "₹1,970",
      returns: "₹11,000",
      description: "Ideal for investors ready to scale their portfolio",
      features: [
        "Advanced analysis tools",
        "Priority support",
        "Weekly reports",
        "Signal alerts",
      ],
      color: "from-purple-500 to-purple-600",
      popular: true,
    },
    {
      id: 3,
      name: "Premium Plan",
      investment: "₹25,000",
      returns: "₹150,000",
      description: "For serious investors seeking maximum growth potential",
      features: [
        "Elite trading signals",
        "24/7 dedicated support",
        "Monthly strategy sessions",
        "VIP community access",
        "Risk management consulting",
      ],
      color: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-40 -right-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/90 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-orange-500 bg-clip-text text-transparent">
              CryptoInvest
            </div>
            <a
              href="#telegram"
              className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition transform hover:scale-105"
            >
              Join Telegram
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 bg-indigo-500/20 border border-indigo-500/50 rounded-full text-sm font-semibold text-indigo-300">
              🚀 Next-Gen Crypto Solutions
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Maximize Your <br />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-orange-500 bg-clip-text text-transparent">
              Crypto Growth
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get expert insights, professional trading signals, and strategic guidance
            to unlock your crypto investment potential and achieve financial growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#plans"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-indigo-500/50 transition transform hover:scale-105 w-full sm:w-auto text-center"
            >
              Explore Plans
            </a>
            <a
              href="#"
              className="px-8 py-4 border-2 border-indigo-500 text-indigo-300 rounded-full font-bold text-lg hover:bg-indigo-500/10 transition w-full sm:w-auto text-center"
            >
              Learn More
            </a>
          </div>

          {/* Hero Stats */}
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8">
            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-bold text-indigo-400">5000+</div>
              <p className="text-slate-400 text-sm mt-2">Active Members</p>
            </div>
            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-bold text-purple-400">24/7</div>
              <p className="text-slate-400 text-sm mt-2">Market Support</p>
            </div>
            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-bold text-orange-400">98%</div>
              <p className="text-slate-400 text-sm mt-2">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Plans Section */}
      <section id="plans" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Investment <span className="text-indigo-400">Plans</span>
            </h2>
            <p className="text-slate-300 text-lg">
              Choose the perfect plan to start your crypto investment journey
            </p>
          </div>

          {/* Plans Grid */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {investmentPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative group ${plan.popular ? "md:scale-105" : ""}`}
              >
                {/* Card Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${plan.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition duration-500`}></div>

                {/* Card */}
                <div className="relative bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition duration-300 h-full flex flex-col">
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="px-4 py-1 bg-gradient-to-r from-purple-600 to-orange-600 rounded-full text-sm font-bold">
                        Most Popular ⭐
                      </span>
                    </div>
                  )}

                  {/* Plan Header */}
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <p className="text-slate-400 text-sm mb-6">{plan.description}</p>

                  {/* Investment & Returns */}
                  <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-slate-400">Initial Investment</span>
                      <span className="text-2xl font-bold text-indigo-400">
                        {plan.investment}
                      </span>
                    </div>
                    <div className="border-t border-slate-700 pt-3">
                      <span className="text-slate-400">Expected Returns</span>
                      <p className="text-2xl font-bold text-green-400 mt-1">
                        {plan.returns}
                      </p>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mb-8 flex-grow">
                    <p className="text-sm font-semibold text-slate-400 mb-4">
                      Includes:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-slate-300">
                          <span className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <a
                    href="#"
                    className={`w-full py-3 px-6 rounded-lg font-bold text-center transition transform hover:scale-105 ${
                      plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-orange-600 hover:shadow-lg hover:shadow-purple-500/50"
                        : "bg-slate-800 border border-slate-700 hover:bg-slate-700"
                    }`}
                  >
                    View Details on Telegram
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="mt-20 bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">How It Works</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Choose Plan", desc: "Select the investment plan" },
                { step: "2", title: "Contact Us", desc: "Reach out via Telegram" },
                { step: "3", title: "Invest", desc: "Start your investment journey" },
                { step: "4", title: "Earn Returns", desc: "Monitor your growth" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    {item.step}
                  </div>
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="telegram" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join our Telegram community and get instant access to exclusive investment
            opportunities and expert market analysis.
          </p>
          <a
            href="#"
            className="inline-block px-10 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-orange-600 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-indigo-500/50 transition transform hover:scale-105"
          >
            Join Our Telegram Channel
          </a>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-slate-900 border border-orange-500/30 rounded-lg p-6">
            <h3 className="font-bold text-lg text-orange-400 mb-3">⚠️ Disclaimer</h3>
            <p className="text-slate-300 leading-relaxed">
              Crypto investments involve high market risk. The returns shown are estimates
              and not guaranteed. Cryptocurrency markets are highly volatile and unpredictable.
              Past performance does not guarantee future results. Please perform your own
              thorough research before making any investment decisions. We are not financial
              advisors, and this information is for educational purposes only. Always consult
              with qualified financial professionals before investing. By using this platform,
              you acknowledge that you have read and understood this disclaimer and accept
              full responsibility for your investment decisions.
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400 text-sm">
            <p className="mb-2">© 2024 CryptoInvest. All rights reserved.</p>
            <p>For inquiries, reach us on Telegram @cryptoinvestchannel</p>
          </div>
        </div>
      </section>
    </div>
  );
}
