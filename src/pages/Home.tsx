import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, Download, Play, Star, Code, Palette, Globe, 
  Zap, Award, Users, Coffee, Heart, ArrowRight, Github, 
  Linkedin, Mail, Calendar, MapPin, Briefcase, Target,
  TrendingUp, BookOpen, Smartphone, Database, Server, GraduationCap,
  Trophy, Clock, CheckCircle, ExternalLink
} from 'lucide-react';

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const [currentRole, setCurrentRole] = useState(0);
  
  const roles = [
    'Computer Science Student',
    'Full-Stack Developer',
    'Frontend Specialist', 
    'Problem Solver',
    'Tech Enthusiast'
  ];

  // Simple typing animation effect
  useEffect(() => {
    const role = roles[currentRole];
    let index = 0;
    const timer = setInterval(() => {
      if (index <= role.length) {
        setTypedText(role.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [currentRole]);

  const skills = [
    { name: 'React.js', icon: Code, level: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', icon: Code, level: 85, color: 'from-yellow-500 to-orange-500' },
    { name: 'Node.js', icon: Server, level: 80, color: 'from-green-500 to-teal-500' },
    { name: 'UI/UX Design', icon: Palette, level: 75, color: 'from-purple-500 to-pink-500' },
    { name: 'MongoDB', icon: Database, level: 70, color: 'from-emerald-500 to-green-500' },
    { name: 'Mobile Dev', icon: Smartphone, level: 65, color: 'from-indigo-500 to-purple-500' }
  ];

  const achievements = [
    { icon: GraduationCap, label: 'CGPA', value: '8.5/10', color: 'text-blue-500' },
    { icon: Trophy, label: 'Projects', value: '15+', color: 'text-yellow-500' },
    { icon: Award, label: 'Certifications', value: '8+', color: 'text-green-500' },
    { icon: Code, label: 'Tech Stack', value: '12+', color: 'text-purple-500' }
  ];

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Modern, responsive websites with latest technologies',
      features: ['React/Next.js', 'Full-Stack', 'API Integration'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications',
      features: ['React Native', 'Flutter', 'Native Performance'],
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs',
      features: ['Figma', 'Prototyping', 'User Research'],
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const education = [
    {
      degree: 'B.Tech Computer Science',
      college: 'XYZ University',
      year: '2021-2025',
      cgpa: '8.5/10',
      status: 'Final Year'
    }
  ];

  const certifications = [
    'Full Stack Web Development - FreeCodeCamp',
    'React Developer Certification - Meta',
    'JavaScript Algorithms - HackerRank',
    'AWS Cloud Practitioner'
  ];

  return (
    <div className="relative min-h-screen bg-primary">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 dark:bg-blue-900 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-purple-200 dark:bg-purple-900 rounded-full opacity-20 animate-float-slow"></div>
          <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-pink-200 dark:bg-pink-900 rounded-full opacity-20 animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-green-200 dark:bg-green-900 rounded-full opacity-20 animate-float"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          {/* Profile Section */}
          <div className="mb-8 animate-zoom-in">
            <div className="w-48 h-48 mx-auto mb-6 relative hover-cursor">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-20 animate-pulse-slow"></div>
              <div className="relative bg-card rounded-full p-2 shadow-lg hover-lift">
                <img 
                  src="https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400" 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover shadow-xl"
                />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full animate-pulse flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            
            <div className="flex justify-center space-x-1 mb-6 animate-fade-in">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current animate-glow" />
              ))}
            </div>
          </div>

          {/* Main Heading with Typing Effect */}
          <h1 className="text-4xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="block text-primary mb-2">Hi, I'm</span>
            <span className="text-gradient">Alex Johnson</span>
          </h1>
          
          <div className="text-xl md:text-3xl mb-6 text-secondary animate-slide-up-delay h-16 flex items-center justify-center">
            <span className="mr-2">I'm a</span>
            <span className="text-accent font-semibold min-w-[320px] text-left">
              {typedText}
              <span className="animate-pulse text-primary">|</span>
            </span>
          </div>
          
          <p className="text-lg md:text-xl text-secondary mb-8 max-w-4xl mx-auto animate-slide-up-delay leading-relaxed">
            Final year Computer Science student passionate about creating exceptional digital experiences. 
            Actively seeking internship and full-time opportunities to contribute to innovative projects.
          </p>

          {/* Status Badge */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-6 py-2 rounded-full flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-semibold">Available for Internships & Full-time Roles</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-slide-up-delay-2">
            <Link 
              to="/projects"
              className="group relative px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center space-x-3 hover-cursor"
            >
              <Play className="w-6 h-6" />
              <span>View My Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="group px-10 py-4 border-2 border-gray-300 dark:border-gray-600 rounded-full text-secondary font-semibold text-lg hover:border-blue-500 hover:text-accent transition-all duration-200 hover:scale-105 flex items-center space-x-3 hover-lift hover-cursor">
              <Download className="w-6 h-6" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="text-center animate-zoom-in card-hover bg-card rounded-xl p-6 shadow-lg hover-cursor" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`w-16 h-16 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center ${achievement.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold mb-2 ${achievement.color}`}>{achievement.value}</div>
                  <div className="text-secondary text-sm">{achievement.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover-cursor">
          <ChevronDown className="w-8 h-8 text-accent" />
        </div>
      </section>

      {/* Education Section */}
      <section className="relative py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient flex items-center justify-center">
              <GraduationCap className="w-10 h-10 mr-4" />
              Education
            </span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="bg-card rounded-2xl p-8 shadow-lg hover-lift animate-slide-up">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{edu.degree}</h3>
                    <p className="text-accent font-semibold text-lg">{edu.college}</p>
                  </div>
                  <div className="text-right mt-4 md:mt-0">
                    <div className="text-secondary mb-1">{edu.year}</div>
                    <div className="text-green-600 font-bold text-xl">CGPA: {edu.cgpa}</div>
                    <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm mt-2">
                      {edu.status}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section className="relative py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index} className="bg-card rounded-2xl p-6 hover-lift card-hover animate-slide-up shadow-lg hover-cursor" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${skill.color} rounded-lg flex items-center justify-center mr-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary">{skill.name}</h3>
                      <p className="text-accent text-sm">{skill.level}% Proficiency</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div 
                      className={`bg-gradient-to-r ${skill.color} h-3 rounded-full transition-all duration-1000 skill-progress`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="relative py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient flex items-center justify-center">
              <Award className="w-10 h-10 mr-4" />
              Certifications
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-lg hover-lift animate-slide-up hover-cursor" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-primary font-medium">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="relative py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient">What I Can Do</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-card rounded-2xl p-8 hover-lift card-hover animate-slide-up shadow-lg hover-cursor" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                  <p className="text-secondary mb-6">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-secondary">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    to="/services"
                    className="inline-flex items-center mt-6 text-accent hover:text-primary transition-colors group hover-cursor"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 animate-fade-in">
            <span className="text-gradient">Ready to Hire Me?</span>
          </h2>
          
          <p className="text-xl text-secondary mb-12 animate-slide-up">
            I'm actively looking for internship and full-time opportunities. Let's discuss how I can contribute to your team!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 animate-slide-up-delay">
            <Link 
              to="/contact"
              className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold text-lg hover:scale-105 transition-all duration-200 flex items-center space-x-3 shadow-lg hover-cursor"
            >
              <Mail className="w-6 h-6" />
              <span>Let's Connect</span>
            </Link>
            
            <div className="flex space-x-4">
              <a href="https://github.com" className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-110 transition-all duration-200 shadow-lg hover-cursor">
                <Github className="w-6 h-6 text-primary" />
              </a>
              <a href="https://linkedin.com" className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900 hover:scale-110 transition-all duration-200 shadow-lg hover-cursor">
                <Linkedin className="w-6 h-6 text-blue-600" />
              </a>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
            <div className="flex items-center justify-center space-x-3 text-secondary hover-cursor">
              <Mail className="w-5 h-5 text-blue-500" />
              <span>alex@example.com</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-secondary hover-cursor">
              <MapPin className="w-5 h-5 text-purple-500" />
              <span>Available Anywhere</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-secondary hover-cursor">
              <Clock className="w-5 h-5 text-green-500" />
              <span>Immediate Joiner</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;