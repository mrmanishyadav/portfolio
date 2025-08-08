import React from 'react';
import { Code, Database, Palette, Globe, Smartphone, Zap } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'Frontend Development', icon: Code, level: 95 },
    { name: 'Backend Development', icon: Database, level: 85 },
    { name: 'UI/UX Design', icon: Palette, level: 90 },
    { name: 'Web Technologies', icon: Globe, level: 92 },
    { name: 'Mobile Development', icon: Smartphone, level: 75 },
    { name: 'Performance', icon: Zap, level: 88 },
  ];

  const education = [
    {
      year: '2022 - 2026',
      title: 'Computer Science',
      institution: 'Stanford University',
      description: 'Specializing in Full-Stack Development & AI',
    },
    {
      year: '2020 - 2022',
      title: 'High School Diploma',
      institution: 'Tech High School',
      description: 'Mathematics & Computer Science Focus',
    },
    {
      year: '2021',
      title: 'Web Development Bootcamp',
      institution: 'FreeCodeCamp',
      description: 'Full-Stack JavaScript Development',
    },
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Skills & Education
            </span>
          </h2>
          <p className="text-xl text-gray-400">Crafting digital experiences with modern technologies</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-blue-400">Technical Skills</h3>
            <div className="grid gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="group">
                  <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                        <skill.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">{skill.name}</h4>
                        <p className="text-sm text-gray-400">{skill.level}% Proficiency</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-purple-400">Education Journey</h3>
            <div className="space-y-6">
              {education.map((item, index) => (
                <div key={index} className="relative pl-8 pb-8 border-l-2 border-gray-700 last:border-l-0">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
                  <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 hover:scale-105">
                    <div className="flex items-center mb-2">
                      <span className="text-sm font-medium text-blue-400 bg-blue-400/20 px-3 py-1 rounded-full">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                    <p className="text-purple-400 font-medium mb-2">{item.institution}</p>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;