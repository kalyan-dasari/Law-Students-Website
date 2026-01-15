import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/components/ui/accordion';
import { Button } from '@/app/components/ui/button';
import { FileText, Download, Book } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface Note {
  unit: string;
  size: string;
  lastUpdated: string;
}

interface Subject {
  name: string;
  notes: Note[];
}

interface SemesterNotes {
  semester: number;
  subjects: Subject[];
}

const notesData: SemesterNotes[] = [
  {
    semester: 1,
    subjects: [
      {
        name: 'English - I',
        notes: [
          { unit: 'Unit 1: Grammar & Composition', size: '2.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Writing Skills', size: '1.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Vocabulary Building', size: '1.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Comprehension', size: '2.1 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Indian History',
        notes: [
          { unit: 'Unit 1: Ancient India', size: '3.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Medieval Period', size: '2.9 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: British Rule', size: '3.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Freedom Struggle', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Political Science - I',
        notes: [
          { unit: 'Unit 1: Theory of State', size: '2.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Government Systems', size: '2.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Sovereignty', size: '1.9 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Legal Language & Legal Writing',
        notes: [
          { unit: 'Unit 1: Legal Terminology', size: '1.7 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Legal Writing', size: '2.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Pleadings & Drafting', size: '2.8 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'History of Courts & Legal Profession',
        notes: [
          { unit: 'Unit 1: Judicial Evolution', size: '2.6 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Court Hierarchy', size: '2.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Legal Profession', size: '1.8 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 2,
    subjects: [
      {
        name: 'Law of Torts',
        notes: [
          { unit: 'Unit 1: General Principles', size: '3.1 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Specific Torts', size: '3.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Defenses', size: '2.4 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Remedies', size: '2.2 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Consumer Protection Law',
        notes: [
          { unit: 'Unit 1: Consumer Rights', size: '2.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Dispute Resolution', size: '2.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Redressal Mechanisms', size: '2.1 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 3,
    subjects: [
      {
        name: 'Contract Law - I',
        notes: [
          { unit: 'Unit 1: Formation of Contract', size: '3.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Capacity & Consent', size: '2.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Consideration', size: '2.6 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Family Law - I',
        notes: [
          { unit: 'Unit 1: Hindu Marriage Law', size: '3.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Hindu Succession', size: '3.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Muslim Law Basics', size: '2.9 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 5,
    subjects: [
      {
        name: 'Criminal Law - I (BNS 2023)',
        notes: [
          { unit: 'Unit 1: General Principles (BNS)', size: '4.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Offenses Against Person', size: '3.9 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Property Offenses', size: '3.6 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: General Exceptions', size: '3.1 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Constitutional Law - I',
        notes: [
          { unit: 'Unit 1: Fundamental Rights', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Directive Principles', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Constitutional Remedies', size: '3.8 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 6,
    subjects: [
      {
        name: 'Law of Evidence (BSA 2023)',
        notes: [
          { unit: 'Unit 1: Relevancy of Facts', size: '3.7 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Admissions & Confessions', size: '3.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Examination of Witnesses', size: '3.2 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Burden of Proof', size: '2.9 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  }
];

export function Notes() {
  const [selectedSemester, setSelectedSemester] = useState<number>(1);

  const currentSemester = notesData.find(s => s.semester === selectedSemester);

  return (
    <section id="notes" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Notes & Study Material
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive unit-wise notes for all subjects
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Semester Selector */}
          <div className="mb-8 flex flex-wrap gap-2 justify-center">
            {notesData.map((sem) => (
              <Button
                key={sem.semester}
                variant={selectedSemester === sem.semester ? 'default' : 'outline'}
                onClick={() => setSelectedSemester(sem.semester)}
                className="min-w-[100px]"
              >
                Sem {sem.semester}
              </Button>
            ))}
          </div>

          {/* Notes Content */}
          {currentSemester && (
            <div className="grid gap-6">
              {currentSemester.subjects.map((subject, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Book className="h-5 w-5 text-blue-600" />
                      {subject.name}
                    </CardTitle>
                    <CardDescription>
                      {subject.notes.length} units available
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {subject.notes.map((note, noteIdx) => (
                        <AccordionItem key={noteIdx} value={`item-${noteIdx}`}>
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center justify-between w-full pr-4">
                              <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-blue-600" />
                                <span className="text-left">{note.unit}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary">{note.size}</Badge>
                                <Badge variant="outline">{note.lastUpdated}</Badge>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="pt-4 px-4 space-y-3">
                              <p className="text-sm text-gray-600">
                                Comprehensive notes covering all topics in this unit. Includes theory, case laws, and important points for exams.
                              </p>
                              <div className="flex gap-2">
                                <Button size="sm" className="gap-2">
                                  <Download className="h-4 w-4" />
                                  Download PDF
                                </Button>
                                <Button size="sm" variant="outline">
                                  View Online
                                </Button>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <FileText className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Note for Students</h4>
                <p className="text-sm text-gray-700">
                  These notes are prepared for reference purposes. Please cross-verify with your prescribed textbooks 
                  and consult your faculty for complete understanding. Use these as supplementary material to enhance your learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
