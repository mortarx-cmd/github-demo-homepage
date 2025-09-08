import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, Github, Code, Rocket, Users, Star, GitBranch } from 'lucide-react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const features = [
    {
      icon: <Code className="w-8 h-8 text-blue-500" />,
      title: "Modern Development",
      description: "Built with React, Tailwind CSS, and modern web technologies for optimal performance."
    },
    {
      icon: <Rocket className="w-8 h-8 text-green-500" />,
      title: "Fast Deployment",
      description: "Automated deployment to GitHub Pages with continuous integration and delivery."
    },
    {
      icon: <Users className="w-8 h-8 text-purple-500" />,
      title: "Collaborative",
      description: "Team-friendly workflows with version control and collaborative development features."
    }
  ]

  const stats = [
    { number: "100+", label: "Projects Deployed" },
    { number: "50+", label: "Happy Clients" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Github className="w-8 h-8 text-gray-900" />
              <span className="text-xl font-bold text-gray-900">GitHub Demo</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <GitBranch className="w-4 h-4 mr-2" />
                View on GitHub
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors px-4">Home</a>
                <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors px-4">Features</a>
                <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors px-4">About</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors px-4">Contact</a>
                <div className="px-4">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <GitBranch className="w-4 h-4 mr-2" />
                    View on GitHub
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Modern Web Development
              <span className="block text-blue-600">Made Simple</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Demonstrating automated GitHub workflows, modern React development, and responsive design principles. 
              Built with cutting-edge technologies and deployed automatically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                <Rocket className="w-5 h-5 mr-2" />
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                <Star className="w-5 h-5 mr-2" />
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to build, deploy, and maintain modern web applications with GitHub integration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                About This Demo
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                This homepage demonstrates the power of automated GitHub workflows and modern web development practices. 
                Built with React, styled with Tailwind CSS, and featuring responsive design with mobile-first approach.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                The project showcases automatic repository creation, code deployment, and continuous integration 
                using GitHub's powerful developer tools and APIs.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Github className="w-4 h-4 mr-2" />
                Explore the Code
              </Button>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Key Technologies</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  React 18 with Hooks
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Tailwind CSS for styling
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Vite for fast development
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  GitHub API integration
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Responsive design
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Experience the power of automated GitHub workflows and modern web development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Github className="w-5 h-5 mr-2" />
              Fork This Project
            </Button>
            <Button size="lg" variant="outline">
              <Star className="w-5 h-5 mr-2" />
              Star on GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Github className="w-6 h-6" />
            <span className="text-lg font-semibold">GitHub Demo Homepage</span>
          </div>
          <p className="text-gray-400 mb-4">
            Demonstrating modern web development and automated GitHub workflows.
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 GitHub Demo Project. Built with React and deployed automatically.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

