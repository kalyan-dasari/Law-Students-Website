import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Scale, Briefcase, FileText, Building2, Download } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

interface Internship {
  organization: string;
  location: string;
  duration: string;
  type: string;
  stipend: string;
}

const internships: Internship[] = [
  {
    organization: 'High Court of Telangana',
    location: 'Hyderabad',
    duration: '2-3 months',
    type: 'Judicial',
    stipend: 'Certificate'
  },
  {
    organization: 'District Courts, Hyderabad',
    location: 'Hyderabad',
    duration: '1-2 months',
    type: 'Judicial',
    stipend: 'Certificate'
  },
  {
    organization: 'Senior Advocate Chambers',
    location: 'Hyderabad',
    duration: 'Flexible',
    type: 'Litigation',
    stipend: 'Varies'
  },
  {
    organization: 'Legal Aid Society',
    location: 'Multiple Locations',
    duration: '1-2 months',
    type: 'Public Interest',
    stipend: 'Certificate'
  },
  {
    organization: 'Corporate Law Firms',
    location: 'Hyderabad',
    duration: '6-8 weeks',
    type: 'Corporate',
    stipend: '₹5,000-15,000/month'
  },
  {
    organization: 'NGOs - Human Rights',
    location: 'Various',
    duration: 'Flexible',
    type: 'Human Rights',
    stipend: 'Certificate'
  }
];

export function MootCourt() {
  return (
    <section id="moot" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Moot Court & Internships
          </h2>
          <p className="text-lg text-gray-600">
            Practical training opportunities and resources
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="moot" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="moot" className="gap-2">
                <Scale className="h-4 w-4" />
                Moot Court
              </TabsTrigger>
              <TabsTrigger value="internships" className="gap-2">
                <Briefcase className="h-4 w-4" />
                Internships
              </TabsTrigger>
            </TabsList>

            {/* Moot Court Tab */}
            <TabsContent value="moot" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">Memorial Templates</CardTitle>
                    <CardDescription>
                      Standard formats for moot court memorials
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-700 mb-4">
                      <li>• Petitioner's Memorial</li>
                      <li>• Respondent's Memorial</li>
                      <li>• Citation Guide</li>
                      <li>• Formatting Guidelines</li>
                    </ul>
                    <Button size="sm" className="w-full gap-2">
                      <Download className="h-4 w-4" />
                      Download Templates
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                      <Scale className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-lg">Research Resources</CardTitle>
                    <CardDescription>
                      Legal research guides and databases
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-700 mb-4">
                      <li>• Case Law Research</li>
                      <li>• Statutory Research</li>
                      <li>• International Law Sources</li>
                      <li>• Legal Databases Access</li>
                    </ul>
                    <Button size="sm" variant="outline" className="w-full">
                      View Resources
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
                      <Briefcase className="h-6 w-6 text-purple-600" />
                    </div>
                    <CardTitle className="text-lg">Oral Advocacy Tips</CardTitle>
                    <CardDescription>
                      Guidelines for effective presentation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-700 mb-4">
                      <li>• Presentation Techniques</li>
                      <li>• Court Etiquette</li>
                      <li>• Handling Questions</li>
                      <li>• Time Management</li>
                    </ul>
                    <Button size="sm" variant="outline" className="w-full">
                      Read Guide
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Upcoming Competitions */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Moot Court Competitions</CardTitle>
                  <CardDescription>Register for national and international competitions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-gray-900">National Moot Court Competition 2026</h4>
                        <p className="text-sm text-gray-600 mt-1">Constitutional Law • April 15-17, 2026 • New Delhi</p>
                      </div>
                      <Button size="sm">Register</Button>
                    </div>
                    <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-gray-900">Inter-College Moot Court - Osmania University</h4>
                        <p className="text-sm text-gray-600 mt-1">Criminal Law • March 5-6, 2026 • Hyderabad</p>
                      </div>
                      <Button size="sm">Register</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Internships Tab */}
            <TabsContent value="internships" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {internships.map((internship, idx) => (
                  <Card key={idx} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-1">{internship.organization}</CardTitle>
                          <CardDescription className="flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {internship.location}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Type:</span>
                            <p className="font-medium text-gray-900">{internship.type}</p>
                          </div>
                          <div>
                            <span className="text-gray-600">Duration:</span>
                            <p className="font-medium text-gray-900">{internship.duration}</p>
                          </div>
                          <div className="col-span-2">
                            <span className="text-gray-600">Stipend:</span>
                            <p className="font-medium text-gray-900">{internship.stipend}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">Apply Now</Button>
                          <Button size="sm" variant="outline">View Details</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* How to Apply Section */}
              <Card>
                <CardHeader>
                  <CardTitle>How to Apply for Internships</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-blue-600">1</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">Prepare Documents</h4>
                      <p className="text-sm text-gray-600">Resume, cover letter, college ID, and recommendation letter</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-blue-600">2</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">Submit Application</h4>
                      <p className="text-sm text-gray-600">Email or apply through organization's portal</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-blue-600">3</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">Follow Up</h4>
                      <p className="text-sm text-gray-600">Track application status and attend interviews</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
