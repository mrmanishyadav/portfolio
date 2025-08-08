import React from 'react';
import { 
  Code, Database, Palette, Globe, Smartphone, Zap, Server, Shield,
  Monitor, Layers, GitBranch, Package, Settings, Cloud, Lock,
  Cpu, FileCode, Brush, Camera, Music, Coffee
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React/Next.js', level: 95, icon: Code },
        { name: 'TypeScript', level: 90, icon: FileCode },
        { name: 'Tailwind CSS', level: 92, icon: Brush },
        { name: 'Three.js', level: 85, icon: Cpu },
        { name: 'GSAP', level: 88, icon: Zap },
      ]
    },
    {
      title: 'Backend Development',
      icon: Server,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Node.js', level: 88, icon: Server },
        { name: 'Python', level: 85, icon: Code },
        { name: 'Express.js', level: 90, icon: Layers },
        { name: 'GraphQL', level: 82, icon: GitBranch },
        { name: 'REST APIs', level: 93, icon: Globe },
      ]
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      color: 'from-green-500 to-teal-500',
      skills: [
        { name: 'MongoDB', level: 87, icon: Database },
        { name: 'PostgreSQL', level: 85, icon: Database },
        { name: 'AWS', level: 80, icon: Cloud },
        { name: 'Firebase', level: 88, icon: Zap },
        { name: 'Docker', level: 75, icon: Package },
      ]
    },
    {
      title: 'Design & UI/UX',
      icon: Palette,
      color: 'from-yellow-500 to-orange-500',
      skills: [
        { name: 'Figma', level: 92, icon: Palette },
        { name: 'Adobe Creative Suite', level: 88, icon: Brush },
        { name: 'UI/UX Design', level: 90, icon: Monitor },
        { name: 'Prototyping', level: 85, icon: Layers },
        { name: 'User Research', level: 80, icon: Settings },
      ]
    }
  ];

  const tools = [
    { name: 'VS Code', icon: Code },
    { name: 'Git', icon: GitBranch },
    { name: 'GitHub', icon: GitBranch },
    { name: 'Postman', icon: Globe },
    { name: 'Figma', icon: Palette },
    { name: 'Adobe XD', icon: Brush },
    { name: 'Slack', icon: Settings },
    { name: 'Notion', icon: FileCode },
    { name: 'Jira', icon: Settings },
    { name: 'Webpack', icon: Package },
    { name: 'Vite', icon: Zap },
    { name: 'ESLint', icon: Shield }
  ];

  const certifications = [
    {
      title: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      year: '2023',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=300',
      icon: Cloud
    },
    {
      title: 'React Developer Certification',
      issuer: 'Meta',
      year: '2023',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
      icon: Code
    },
    {
      title: 'Google UX Design Certificate',
      issuer: 'Google',
      year: '2022',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=300',
      icon: Palette
    },
  ];

  const interests = [
    { name: 'Photography', icon: Camera, color: 'from-pink-500 to-rose-500' },
    { name: 'Music Production', icon: Music, color: 'from-purple-500 to-indigo-500' },
    { name: 'Coffee Brewing', icon: Coffee, color: 'from-yellow-500 to-orange-500' },
    { name: 'Open Source', icon: GitBranch, color: 'from-green-500 to-teal-500' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
            <span className="text-gradient">Skills & Expertise</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto animate-fade-in">
            A comprehensive overview of my technical skills, tools, and certifications
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover-lift animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mr-4 animate-float`}>
                    <CategoryIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                </div>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={skillIndex} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                              <SkillIcon className="w-4 h-4 text-gray-300 group-hover:text-white" />
                            </div>
                            <span className="text-gray-300 font-medium">{skill.name}</span>
                          </div>
                          <span className="text-blue-400 text-sm font-semibold">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                          <div 
                            className={`bg-gradient-to-r ${category.color} h-3 rounded-full transition-all duration-2000 animate-scale-pulse`}
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tools & Technologies */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12 animate-fade-in">
            <span className="text-gradient">Tools & Technologies</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {tools.map((tool, index) => {
              const ToolIcon = tool.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center hover-lift card-hover animate-zoom-in border border-gray-700/50"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3 animate-float-slow">
                    <ToolIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-gray-300 font-medium text-sm">{tool.name}</h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12 animate-fade-in">
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const CertIcon = cert.icon;
              return (
                <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover-lift card-hover animate-slide-up border border-gray-700/50" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative">
                    <img 
                      src={cert.image} 
                      alt={cert.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-gray-900/80 rounded-full flex items-center justify-center">
                      <CertIcon className="w-6 h-6 text-blue-400" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{cert.title}</h3>
                    <p className="text-blue-400 font-medium mb-1">{cert.issuer}</p>
                    <p className="text-gray-400 text-sm">{cert.year}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interests */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12 animate-fade-in">
            <span className="text-gradient">Interests & Hobbies</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {interests.map((interest, index) => {
              const InterestIcon = interest.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center hover-lift card-hover animate-zoom-in border border-gray-700/50"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${interest.color} rounded-full flex items-center justify-center mx-auto mb-4 animate-float`}>
                    <InterestIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold">{interest.name}</h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-700/50">
          <h2 className="text-3xl font-bold text-center text-white mb-12 animate-fade-in">
            <span className="text-gradient">Experience Timeline</span>
          </h2>
          <div className="space-y-8">
            <div className="flex items-start space-x-4 animate-slide-in-left">
              <div className="w-4 h-4 bg-blue-500 rounded-full mt-2 animate-pulse"></div>
              <div>
                <h3 className="text-xl font-semibold text-white">Senior Full-Stack Developer</h3>
                <p className="text-blue-400 font-medium">Tech Innovations Inc. • 2022 - Present</p>
                <p className="text-gray-400 mt-2">Leading development of scalable web applications using React, Node.js, and cloud technologies.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 animate-slide-in-right">
              <div className="w-4 h-4 bg-purple-500 rounded-full mt-2 animate-pulse"></div>
              <div>
                <h3 className="text-xl font-semibold text-white">Frontend Developer</h3>
                <p className="text-purple-400 font-medium">Digital Solutions Co. • 2020 - 2022</p>
                <p className="text-gray-400 mt-2">Developed responsive web applications and improved user experience across multiple projects.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 animate-slide-in-left">
              <div className="w-4 h-4 bg-green-500 rounded-full mt-2 animate-pulse"></div>
              <div>
                <h3 className="text-xl font-semibold text-white">Junior Developer</h3>
                <p className="text-green-400 font-medium">StartUp Hub • 2019 - 2020</p>
                <p className="text-gray-400 mt-2">Started my professional journey building web applications and learning industry best practices.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;