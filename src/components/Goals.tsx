import React from 'react';
import { Target, Rocket, Star, Globe, Heart, Trophy } from 'lucide-react';

const Goals = () => {
  const goals = [
    {
      icon: Target,
      title: 'Master Full-Stack Development',
      description: 'Become proficient in modern web technologies and frameworks',
      timeline: 'Short-term',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Open Source Contribution',
      description: 'Contribute to meaningful open-source projects and help the community',
      timeline: 'Ongoing',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Rocket,
      title: 'Launch SaaS Product',
      description: 'Build and launch a successful software-as-a-service product',
      timeline: 'Medium-term',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Globe,
      title: 'Creative Technologist',
      description: 'Merge creativity with technology to build innovative experiences',
      timeline: 'Long-term',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Trophy,
      title: 'Industry Recognition',
      description: 'Gain recognition for outstanding work in web development',
      timeline: 'Long-term',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Star,
      title: 'Mentor Others',
      description: 'Share knowledge and help aspiring developers grow',
      timeline: 'Ongoing',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Vision & Goals
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My journey is guided by ambitious goals and a vision to create meaningful digital experiences
            that shape the future of technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {goals.map((goal, index) => (
            <div key={index} className="group relative">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 h-full hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 hover:shadow-xl border border-gray-700/50">
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${goal.color} flex items-center justify-center animate-float`}>
                    <goal.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <span className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                      {goal.timeline}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">{goal.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{goal.description}</p>
                
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center text-xs text-gray-500">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                    In Progress
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-blue-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">My Philosophy</h3>
            <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
              "Technology is not just about code and algorithms—it's about creating experiences that inspire, 
              connect, and empower people. My goal is to bridge the gap between creativity and functionality, 
              building digital solutions that are not only powerful but also beautiful and meaningful."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Goals;