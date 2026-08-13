import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { DownloadButton } from '@/app/components/ui/download-button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { FileText, Download, Calendar } from 'lucide-react';

interface Paper {
  subject: string;
  year: string;
  type: string;
  semester: number;
}

const pyqData: Paper[] = [
  { subject: 'English - I', year: '2025', type: 'Mid Exam', semester: 1 },
  { subject: 'English - I', year: '2025', type: 'End Exam', semester: 1 },
  { subject: 'Indian History', year: '2025', type: 'Mid Exam', semester: 1 },
  { subject: 'Indian History', year: '2025', type: 'End Exam', semester: 1 },
  { subject: 'Political Science - I', year: '2025', type: 'Mid Exam', semester: 1 },
  { subject: 'Legal Language & Legal Writing', year: '2025', type: 'End Exam', semester: 1 },
  { subject: 'Law of Torts', year: '2025', type: 'Mid Exam', semester: 2 },
  { subject: 'Law of Torts', year: '2025', type: 'End Exam', semester: 2 },
  { subject: 'Consumer Protection Law', year: '2025', type: 'Mid Exam', semester: 2 },
  { subject: 'Psychology', year: '2025', type: 'End Exam', semester: 2 },
  { subject: 'Contract Law - I', year: '2024', type: 'Mid Exam', semester: 3 },
  { subject: 'Contract Law - I', year: '2024', type: 'End Exam', semester: 3 },
  { subject: 'Family Law - I', year: '2024', type: 'Mid Exam', semester: 3 },
  { subject: 'Family Law - I', year: '2024', type: 'End Exam', semester: 3 },
  { subject: 'Criminal Law - I (BNS)', year: '2024', type: 'Mid Exam', semester: 5 },
  { subject: 'Criminal Law - I (BNS)', year: '2024', type: 'End Exam', semester: 5 },
  { subject: 'Constitutional Law - I', year: '2024', type: 'Mid Exam', semester: 5 },
  { subject: 'Constitutional Law - I', year: '2024', type: 'End Exam', semester: 5 },
  { subject: 'Law of Evidence (BSA)', year: '2024', type: 'Mid Exam', semester: 6 },
  { subject: 'Law of Evidence (BSA)', year: '2024', type: 'End Exam', semester: 6 },
];

export function PYQs() {
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <section id="pyqs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Previous Year Question Papers
          </h2>
          <p className="text-lg text-gray-600">
            Access mid-term and semester-end examination papers
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="sem1" className="w-full">
            <TabsList className="grid grid-cols-5 lg:grid-cols-10 w-full mb-8">
              {semesters.map((sem) => (
                <TabsTrigger key={sem} value={`sem${sem}`} className="text-xs sm:text-sm">
                  Sem {sem}
                </TabsTrigger>
              ))}
            </TabsList>

            {semesters.map((sem) => {
              const semesterPapers = pyqData.filter(p => p.semester === sem);
              const midPapers = semesterPapers.filter(p => p.type === 'Mid Exam');
              const endPapers = semesterPapers.filter(p => p.type === 'End Exam');

              return (
                <TabsContent key={sem} value={`sem${sem}`} className="space-y-6">
                  {semesterPapers.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Mid Exams */}
                      {midPapers.length > 0 && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Mid-Term Examinations</CardTitle>
                            <CardDescription>{midPapers.length} papers available</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {midPapers.map((paper, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                  <div className="flex items-center gap-3 flex-1">
                                    <FileText className="h-5 w-5 text-blue-600 flex-shrink-0" />
                                    <div className="min-w-0 flex-1">
                                      <p className="font-medium text-gray-900 text-sm truncate">{paper.subject}</p>
                                      <div className="flex items-center gap-2 mt-1">
                                        <Calendar className="h-3 w-3 text-gray-500" />
                                        <span className="text-xs text-gray-600">{paper.year}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <DownloadButton
                                    size="sm"
                                    variant="ghost"
                                    fileName={`${paper.subject}-${paper.type}-${paper.year}.pdf`}
                                    filePath={`/pdfs/pyqs/${paper.year}/${paper.subject.toLowerCase().replace(/\s+/g, '-')}-${paper.type.toLowerCase().replace(/\s+/g, '-')}.pdf`}
                                    label=""
                                    showIcon={true}
                                    className="flex-shrink-0 ml-2"
                                  />
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* End Exams */}
                      {endPapers.length > 0 && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Semester-End Examinations</CardTitle>
                            <CardDescription>{endPapers.length} papers available</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {endPapers.map((paper, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                  <div className="flex items-center gap-3 flex-1">
                                    <FileText className="h-5 w-5 text-blue-600 flex-shrink-0" />
                                    <div className="min-w-0 flex-1">
                                      <p className="font-medium text-gray-900 text-sm truncate">{paper.subject}</p>
                                      <div className="flex items-center gap-2 mt-1">
                                        <Calendar className="h-3 w-3 text-gray-500" />
                                        <span className="text-xs text-gray-600">{paper.year}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <DownloadButton
                                    size="sm"
                                    variant="ghost"
                                    fileName={`${paper.subject}-${paper.type}-${paper.year}.pdf`}
                                    filePath={`/pdfs/pyqs/${paper.year}/${paper.subject.toLowerCase().replace(/\s+/g, '-')}-${paper.type.toLowerCase().replace(/\s+/g, '-')}.pdf`}
                                    label=""
                                    showIcon={true}
                                    className="flex-shrink-0 ml-2"
                                  />
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="flex flex-col items-center justify-center py-12">
                        <FileText className="h-12 w-12 text-gray-400 mb-4" />
                        <p className="text-gray-600">No question papers available for Semester {sem} yet</p>
                        <p className="text-sm text-gray-500 mt-2">Papers will be uploaded soon</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
