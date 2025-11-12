"use client";

import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  const projects = [
    {
      title: "Image Classification System",
      description: "Deep learning model achieving 95% accuracy on custom dataset using CNNs and transfer learning.",
      tech: ["TensorFlow", "Python", "OpenCV"],
    },
    {
      title: "NLP Sentiment Analyzer",
      description: "Real-time sentiment analysis tool for social media data using transformer models.",
      tech: ["PyTorch", "BERT", "FastAPI"],
    },
    {
      title: "Predictive Analytics Dashboard",
      description: "ML-powered dashboard for forecasting trends using time series analysis and ensemble methods.",
      tech: ["Scikit-learn", "Pandas", "React"],
    },
    {
      title: "Computer Vision Object Detector",
      description: "Real-time object detection system using YOLO architecture for autonomous applications.",
      tech: ["YOLO", "Python", "CUDA"],
    },
  ];

  const team = [
    { name: "Alex Chen", role: "President", expertise: "Deep Learning & Computer Vision" },
    { name: "Sarah Johnson", role: "Vice President", expertise: "NLP & Transformers" },
    { name: "Michael Park", role: "Technical Lead", expertise: "MLOps & Deployment" },
    { name: "Emily Rodriguez", role: "Research Head", expertise: "Reinforcement Learning" },
    { name: "David Kim", role: "Events Coordinator", expertise: "Data Science & Analytics" },
    { name: "Lisa Wang", role: "Outreach Lead", expertise: "AI Ethics & Fairness" },
  ];

  const events = [
    { date: "Nov 2024", title: "ML Workshop Series", description: "Hands-on workshops covering fundamentals to advanced topics" },
    { date: "Oct 2024", title: "Kaggle Competition", description: "Internal competition with real-world datasets" },
    { date: "Sep 2024", title: "Industry Speaker Series", description: "Guest talks from ML engineers at top tech companies" },
    { date: "Aug 2024", title: "Summer Bootcamp", description: "Intensive 4-week program for beginners" },
  ];

  const achievements = [
    "🏆 1st Place - University AI Hackathon 2024",
    "📊 Published 3 research papers in ML conferences",
    "👥 Grew membership to 200+ active members",
    "🤝 Partnered with 5 tech companies for mentorship",
    "💡 Launched 12 successful ML projects",
    "🎓 Trained 150+ students in machine learning",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ML Society
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Projects", "Team", "Events", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-purple-400 transition-colors duration-200 font-medium"
                  onClick={() => setActiveSection(item.toLowerCase())}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            Machine Learning
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Society
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Empowering students to explore, innovate, and excel in artificial intelligence and machine learning
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#about"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              Join Us
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-12 text-center">
            About Us
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-400 mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To create a vibrant community where students can learn, collaborate, and innovate in the field of machine learning. 
                We provide hands-on experience, mentorship, and resources to help members develop practical ML skills and contribute 
                to cutting-edge projects.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-pink-400 mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                To be the leading student organization fostering AI innovation and excellence. We aim to bridge the gap between 
                academic learning and industry applications, preparing our members for successful careers in machine learning and 
                artificial intelligence.
              </p>
            </div>
          </div>
          
          {/* Achievements */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Our Achievements</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105"
                >
                  <p className="text-white text-lg">{achievement}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-12 text-center">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-12 text-center">
            Our Team
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-purple-400 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-12 text-center">
            Recent Events
          </h2>
          <div className="space-y-6">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center"
              >
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-4 min-w-[120px] text-center">
                  <p className="text-white font-bold text-lg">{event.date}</p>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-gray-300">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Interested in joining our community or collaborating with us? We'd love to hear from you!
          </p>
          <div className="grid sm:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-3xl mb-3">📧</div>
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <p className="text-gray-400">mlsociety@university.edu</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-3xl mb-3">💬</div>
              <h3 className="text-white font-semibold mb-2">Discord</h3>
              <p className="text-gray-400">discord.gg/mlsociety</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-3xl mb-3">🐙</div>
              <h3 className="text-white font-semibold mb-2">GitHub</h3>
              <p className="text-gray-400">github.com/mlsociety</p>
            </div>
          </div>
          <a
            href="mailto:mlsociety@university.edu"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Send us a message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Machine Learning Society. All rights reserved.
          </p>
          <p className="text-gray-500 mt-2">
            Empowering the next generation of AI innovators
          </p>
        </div>
      </footer>
    </div>
  );
}
