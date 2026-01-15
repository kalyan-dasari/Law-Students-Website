import { Scale, Facebook, Instagram, Mail, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '#home' },
      { name: 'Syllabus', href: '#syllabus' },
      { name: 'Notes', href: '#notes' },
      { name: 'PYQs', href: '#pyqs' }
    ],
    'Resources': [
      { name: 'Case Laws', href: '#caselaws' },
      { name: 'Bare Acts', href: '#resources' },
      { name: 'Forum', href: '#forum' },
      { name: 'Contact', href: '#contact' }
    ],
    'Legal': [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Use', href: '#' },
      { name: 'Disclaimer', href: '#' },
      { name: 'Cookie Policy', href: '#' }
    ]
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-blue-400" />
              <div>
                <span className="text-xl font-bold text-white">OU Law Hub</span>
                <p className="text-sm text-gray-400">BA LLB 5YDC</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Comprehensive resource platform for BA LLB students affiliated with Osmania University.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="bg-gray-800 rounded-lg p-6">
            <h4 className="text-white font-semibold mb-3">📚 Important Disclaimer</h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              The content provided on this website is for <strong className="text-white">reference and educational purposes only</strong>. 
              While we strive for accuracy, we cannot guarantee that all information is 100% correct or up-to-date.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              <strong className="text-white">Students are advised to:</strong>
            </p>
            <ul className="text-sm text-gray-400 space-y-1 ml-4">
              <li>• Cross-verify all content with prescribed textbooks and official university material</li>
              <li>• Consult your faculty members for clarifications and guidance</li>
              <li>• Use these resources as supplementary study material, not as sole reference</li>
              <li>• Attend regular classes and follow your college curriculum</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-gray-700">
              <p className="text-center text-blue-400 font-semibold italic">
                "Just refer. Explore. Learn. Together, let's build a just society through knowledge and dedication."
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} OU Law Hub. All rights reserved.
            </p>
            <p className="text-sm text-gray-400">
              Made with ⚖️ for Law Students | Osmania University Affiliated Colleges
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
