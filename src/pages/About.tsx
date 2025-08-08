import React from 'react';
import { User, Code, Palette, Coffee, Music, Camera, MapPin, Calendar, Award, GraduationCap, Target, BookOpen } from 'lucide-react';

const About = () => {
  const interests = [
    { icon: Code, label: 'Coding', color: 'from-blue-500 to-cyan-500' },
    { icon: Palette, label: 'Design', color: 'from-purple-500 to-pink-500' },
    { icon: Coffee, label: 'Coffee', color: 'from-yellow-500 to-orange-500' },
    { icon: Music, label: 'Music', color: 'from-green-500 to-teal-500' },
    { icon: Camera, label: 'Photography', color: 'from-red-500 to-pink-500' },
    { icon: BookOpen, label: 'Learning', color: 'from-indigo-500 to-purple-500' },
  ];

  const careerGoals = [
    {
      title: 'Immediate Goal',
      description: 'Secure a software development internship or entry-level position',
      timeline: 'Next 6 months'
    },
    {
      title: 'Short-term Goal',
      description: 'Become a proficient full-stack developer and contribute to impactful projects',
      timeline: '1-2 years'
    },
    {
      title: 'Long-term Vision',
      description: 'Lead innovative tech projects and mentor upcoming developers',
      timeline: '5+ years'
    }
  ];
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Computer Science student passionate about technology and ready to make an impact in the industry.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Profile Section */}
          <div className="relative">
            <div className="w-full max-w-lg mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl opacity-20 animate-pulse-slow"></div>
              <div className="relative bg-card rounded-2xl p-8 shadow-lg">
                <img 
                  src="https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Profile" 
                  className="w-full h-96 object-cover rounded-xl mb-6 shadow-2xl hover-lift"
                />
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-blue-400" />
                    <span className="text-secondary">San Francisco, CA</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-purple-400" />
                    <span className="text-secondary">Available for Projects</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-green-400" />
                    <span className="text-secondary">5+ Years Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6 animate-slide-in-left">My Story</h2>
              <div className="space-y-4 text-lg text-secondary leading-relaxed animate-fade-in">
                <p>
                  I'm a final year Computer Science student at <span className="text-blue-400 font-semibold">XYZ University</span> 
                  with a CGPA of 8.5/10. My passion for technology began in high school, and I've been 
                  continuously learning and building projects to strengthen my skills.
                </p>
                
                <p>
                  I specialize in <span className="text-purple-400 font-semibold">React.js, JavaScript, Node.js, and MongoDB</span>. 
                  I've completed 15+ projects including web applications, mobile apps, and have earned 8+ certifications 
                  from platforms like FreeCodeCamp, Meta, and AWS.
                </p>
                
                <p>
                  I'm actively seeking internship and full-time opportunities where I can contribute to innovative 
                  projects and grow as a developer. I'm particularly interested in full-stack development, 
                  UI/UX design, and emerging technologies.
                </p>
              </div>
            </div>

            {/* Interests */}
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4 animate-slide-in-right">Interests & Hobbies</h3>
              <div className="flex flex-wrap gap-4">
                {interests.map((interest, index) => {
                  const Icon = interest.icon;
                  return (
                    <div
                      key={index}
                      className={`flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${interest.color} rounded-full text-white font-medium hover-lift animate-zoom-in`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{interest.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Career Goals */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-primary mb-12 animate-fade-in">
            <span className="text-gradient flex items-center justify-center">
              <Target className="w-8 h-8 mr-3" />
              Career Goals
            </span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {careerGoals.map((goal, index) => (
              <div key={index} className="bg-card rounded-2xl p-6 hover-lift animate-slide-up shadow-lg" style={{ animationDelay: `${index * 0.2}s` }}>
                <h3 className="text-xl font-bold text-primary mb-3">{goal.title}</h3>
                <p className="text-secondary mb-4">{goal.description}</p>
                <div className="text-accent font-semibold text-sm">{goal.timeline}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Personal Gallery */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-primary mb-12 animate-fade-in">Personal Gallery</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-xl">
              <img 
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Workspace" 
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold">My Workspace</h3>
                <p className="text-sm text-gray-200">Where the magic happens</p>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <img 
                src="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Travel" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold">Travel Adventures</h3>
                <p className="text-sm text-gray-300">Exploring new places</p>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Hobbies" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold">Creative Time</h3>
                <p className="text-sm text-gray-300">Photography & Design</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg animate-fade-in">
          <h2 className="text-3xl font-bold text-center text-primary mb-8">My Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-zoom-in hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Continuous Learning</h3>
              <p className="text-secondary">Always eager to learn new technologies and improve my skills through practice and study.</p>
            </div>
            
            <div className="text-center animate-zoom-in hover-lift" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Quality Code</h3>
              <p className="text-secondary">Writing clean, maintainable code following best practices and industry standards.</p>
            </div>
            
            <div className="text-center animate-zoom-in hover-lift" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Team Player</h3>
              <p className="text-secondary">Collaborative mindset with strong communication skills and willingness to help others.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;