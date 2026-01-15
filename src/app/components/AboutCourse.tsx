import { GraduationCap, BookOpen, Briefcase, Scale } from 'lucide-react';
import { Card, CardContent } from '@/app/components/ui/card';

export function AboutCourse() {
  const coreSubjects = [
    { category: 'Arts Subjects', subjects: ['English', 'Political Science', 'History', 'Sociology', 'Psychology'] },
    { category: 'Core Law Subjects', subjects: ['Contract Law', 'Law of Torts', 'Constitutional Law', 'Criminal Law', 'Evidence Law', 'Family Law', 'Corporate Law', 'Property Law'] },
  ];

  const careers = [
    { icon: Scale, title: 'Advocate', description: 'Practice in courts and tribunals' },
    { icon: GraduationCap, title: 'Judiciary', description: 'Civil Judge, Magistrate positions' },
    { icon: Briefcase, title: 'Corporate Legal', description: 'In-house counsel, compliance' },
    { icon: BookOpen, title: 'Legal Academia', description: 'Teaching and research' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About B.A., LL.B. (5-Year Degree Course)
          </h2>
          <p className="text-lg text-gray-600">
            An integrated five-year program combining Arts and Law education
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Course Nature */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Course Overview</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Integrated Approach</h4>
                  <p className="text-gray-600">
                    Combines liberal arts education with comprehensive legal training, providing a holistic understanding of law in societal context.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Duration & Structure</h4>
                  <p className="text-gray-600">
                    5 Years (10 Semesters) affiliated with Osmania University. Progressive curriculum from foundational arts subjects to specialized law domains.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Scale className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Updated Curriculum</h4>
                  <p className="text-gray-600">
                    Includes latest legal frameworks like Bharatiya Nyaya Sanhita (BNS 2023) and Bharatiya Sakshya Adhiniyam (2023).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Subjects Covered */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Subjects Covered</h3>
            <div className="space-y-6">
              {coreSubjects.map((category, idx) => (
                <Card key={idx}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">{category.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.subjects.map((subject, subIdx) => (
                        <span
                          key={subIdx}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Career Outcomes */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Career Opportunities</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careers.map((career, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <career.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{career.title}</h4>
                  <p className="text-sm text-gray-600">{career.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
