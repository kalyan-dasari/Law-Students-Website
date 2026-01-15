import { Link } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import { BookOpen, Download, FileText, Scale } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              Osmania University Affiliated
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your Gateway to Legal Excellence
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              "Justice delayed is justice denied. But knowledge delayed is opportunity denied." 
              <span className="block mt-2 text-lg font-medium text-blue-600">
                Access comprehensive resources for BA LLB 5-Year Degree Course
              </span>
            </p>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Link to="/syllabus">
                  <Button size="lg" className="gap-2">
                    <BookOpen className="h-5 w-5" />
                    View Syllabus
                  </Button>
                </Link>
                <Link to="/notes">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Download className="h-5 w-5" />
                    Download Notes
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-bold text-blue-600">10</div>
                  <div className="text-sm text-gray-600">Semesters</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-bold text-blue-600">5</div>
                  <div className="text-sm text-gray-600">Years</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-bold text-blue-600">50+</div>
                  <div className="text-sm text-gray-600">Subjects</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-bold text-blue-600">100+</div>
                  <div className="text-sm text-gray-600">Resources</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1595327526301-b32cd89290d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXclMjBzdHVkZW50JTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3Njg0NTQwODB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Law Student"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg hidden lg:block">
              <div className="flex items-center gap-3">
                <Scale className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="font-bold text-gray-900">Osmania University</div>
                  <div className="text-sm text-gray-600">Affiliated Colleges</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/syllabus" className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <BookOpen className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">Syllabus</h3>
            <p className="text-sm text-gray-600 mt-1">Semester-wise breakdown</p>
          </Link>
          <Link to="/notes" className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <FileText className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">Notes</h3>
            <p className="text-sm text-gray-600 mt-1">Unit-wise study material</p>
          </Link>
          <Link to="/pyqs" className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <Download className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">PYQs</h3>
            <p className="text-sm text-gray-600 mt-1">Previous year papers</p>
          </Link>
          <Link to="/caselaws" className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <Scale className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">Case Laws</h3>
            <p className="text-sm text-gray-600 mt-1">Categorized briefs</p>
          </Link>
        </div>
      </div>
    </section>
  );
}