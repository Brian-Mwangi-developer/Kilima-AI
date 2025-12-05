'use client'

import { motion } from 'framer-motion'
import { AlertCircle, ArrowRight, Cloud, Leaf, MapPin, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Satellite Monitoring',
      description: 'Real-time crop monitoring using satellite imagery to track crop size and type with complete accuracy.',
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'Weather Forecasting',
      description: 'Monitor temperature and rainfall levels with predictive forecasting to prevent claims before they happen.',
    },
    {
      icon: <AlertCircle className="w-8 h-8" />,
      title: 'Proactive Alerts',
      description: 'Get notified instantly of potential claim triggers so you can respond before farmers lose everything.',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Verified Location Data',
      description: 'Eliminate manual data collection with verified satellite data on registered farmer locations.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Claims Assessment',
      description: 'Transform from reactive to proactive with automated assessments and faster claim processing.',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Risk Analytics',
      description: 'Data-driven insights to optimize your insurance portfolio and reduce operational costs.',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-black">Kilima</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-black transition">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-600 hover:text-black transition">
              How It Works
            </a>
            <a href="#about" className="text-gray-600 hover:text-black transition">
              About
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="text-gray-600 hover:text-black transition font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-6 flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  AI-Powered Agricultural Insurance
                </span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 variants={fadeInUp} className="text-6xl md:text-7xl font-bold text-black mb-6 leading-tight">
              Transform Insurance from
              <br />
              <span className="text-orange-500">Reactive to Proactive</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Eliminate manual data collection and delayed assessments. Use satellite imagery and AI-driven insights to monitor crops, predict risks, and process claims faster.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/auth/signup"
                className="px-8 py-4 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition flex items-center justify-center gap-2 group"
              >
                Request Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>
              <button className="px-8 py-4 border-2 border-black text-black rounded-full font-semibold hover:bg-black hover:text-white transition">
                Learn More
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200"
            >
              <div>
                <div className="text-3xl font-bold text-black">95%</div>
                <div className="text-sm text-gray-600">Accuracy Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">60%</div>
                <div className="text-sm text-gray-600">Cost Reduction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">24/7</div>
                <div className="text-sm text-gray-600">Monitoring</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              The Startup Greatness Method
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Six core capabilities that revolutionize how insurance companies operate and protect farmers.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="p-8 border border-gray-200 rounded-xl hover:border-orange-500 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-100 transition">
                  <div className="text-black group-hover:text-orange-500 transition">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-black mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              How Kilima Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A seamless workflow from registration to proactive risk management.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {[
              {
                step: '01',
                title: 'Register Farmers',
                description: 'Register farmer locations with satellite verification.',
              },
              {
                step: '02',
                title: 'Continuous Monitoring',
                description: 'Real-time satellite and weather data collection.',
              },
              {
                step: '03',
                title: 'Risk Detection',
                description: 'AI analyzes data to identify potential claim triggers.',
              },
              {
                step: '04',
                title: 'Instant Alerts',
                description: 'Proactive notifications enable quick response.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-xl border border-gray-200">
                  <div className="text-4xl font-bold text-orange-500 mb-2">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 w-6 h-0.5 bg-orange-500 transform -translate-y-1/2"></div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-black mb-6">
                Built for Insurance Companies, Designed for Farmers
              </h2>
              <div className="space-y-4">
                {[
                  'Reduce operational costs through automation',
                  'Eliminate manual agent dispatches and delays',
                  'Gain verifiable crop and location data',
                  'Process claims 60% faster with AI insights',
                  'Minimize fraud with satellite verification',
                  'Stay ahead with predictive analytics',
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl p-12 aspect-square flex items-center justify-center"
            >
              <div className="text-center">
                <Cloud className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Satellite visualization coming soon</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-black text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Insurance Operations?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join forward-thinking insurance companies leveraging AI and satellite data to protect farmers and reduce costs.
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex px-8 py-4 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition gap-2 group"
          >
            Get Started Today
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-black">Kilima</span>
              </div>
              <p className="text-gray-600 text-sm">
                Transforming agricultural insurance with AI and satellite technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-black mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black transition">Features</a></li>
                <li><a href="#" className="hover:text-black transition">Pricing</a></li>
                <li><a href="#" className="hover:text-black transition">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-black mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black transition">About</a></li>
                <li><a href="#" className="hover:text-black transition">Blog</a></li>
                <li><a href="#" className="hover:text-black transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-black mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black transition">Privacy</a></li>
                <li><a href="#" className="hover:text-black transition">Terms</a></li>
                <li><a href="#" className="hover:text-black transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2025 Kilima AI. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-black transition">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-black transition">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-black transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
