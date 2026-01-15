import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Bell, Calendar, ExternalLink, AlertCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface Notice {
  title: string;
  date: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  description: string;
}

const notices: Notice[] = [
  {
    title: 'Semester End Examination Timetable - January 2026',
    date: 'Jan 10, 2026',
    category: 'Examinations',
    priority: 'high',
    description: 'Final examination schedule for all semesters has been released. Check the detailed timetable.'
  },
  {
    title: 'Registration for Summer Internship Program',
    date: 'Jan 8, 2026',
    category: 'Internships',
    priority: 'high',
    description: 'Applications open for summer internship program with leading law firms and corporate legal departments.'
  },
  {
    title: 'Moot Court Competition 2026 - Registration Open',
    date: 'Jan 5, 2026',
    category: 'Moot Court',
    priority: 'medium',
    description: 'Inter-college moot court competition. Teams can register until January 20, 2026.'
  },
  {
    title: 'Court Visit - High Court of Telangana',
    date: 'Jan 3, 2026',
    category: 'Court Visit',
    priority: 'medium',
    description: 'Educational visit to observe court proceedings. Registration deadline: January 15, 2026.'
  },
  {
    title: 'Semester Results - Semester 5 & 6',
    date: 'Dec 28, 2025',
    category: 'Results',
    priority: 'high',
    description: 'Results for Semester 5 and 6 examinations have been declared. Check on university portal.'
  },
  {
    title: 'Guest Lecture on Corporate Law',
    date: 'Dec 20, 2025',
    category: 'Events',
    priority: 'low',
    description: 'Distinguished speaker from Supreme Court will deliver lecture on contemporary corporate law issues.'
  },
  {
    title: 'Library Extended Hours During Exams',
    date: 'Dec 15, 2025',
    category: 'Library',
    priority: 'medium',
    description: 'Library will remain open until 10 PM during examination period for student convenience.'
  },
  {
    title: 'Workshop on Legal Research & Writing',
    date: 'Dec 10, 2025',
    category: 'Workshop',
    priority: 'medium',
    description: 'Two-day workshop on advanced legal research methodologies and academic writing.'
  }
];

export function Notices() {
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    if (category === 'Examinations' || category === 'Results') return AlertCircle;
    return Bell;
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Notices & Announcements
          </h2>
          <p className="text-lg text-gray-600">
            Important updates and notifications from university and colleges
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {notices.map((notice, idx) => {
            const Icon = getCategoryIcon(notice.category);
            return (
              <Card key={idx} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg mb-2">{notice.title}</CardTitle>
                        <CardDescription className="flex flex-wrap items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{notice.date}</span>
                          </div>
                          <span>•</span>
                          <span>{notice.category}</span>
                        </CardDescription>
                      </div>
                    </div>
                    <Badge className={getPriorityColor(notice.priority)}>
                      {notice.priority.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 mb-4">{notice.description}</p>
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Read More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline">View All Notices</Button>
        </div>
      </div>
    </section>
  );
}
