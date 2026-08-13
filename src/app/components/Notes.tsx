import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/components/ui/accordion';
import { Button } from '@/app/components/ui/button';
import { DownloadButton } from '@/app/components/ui/download-button';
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
          { unit: 'Unit 1: Grammar I', size: '2.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Grammar II', size: '1.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Writing', size: '1.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Vocabulary', size: '2.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Listening & Reading', size: '2.1 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Indian History',
        notes: [
          { unit: 'Unit 1: Indian Cultural', size: '3.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Legal Systems', size: '2.9 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Advent of Islam', size: '3.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: European Liberal', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Economic History', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Political Science - I',
        notes: [
          { unit: 'Unit 1: Political Theory', size: '2.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Indian Political', size: '2.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Political and Legal Sovereignty', size: '1.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Organization of Government', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Legislature, Executive and Judiciary', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Legal Language & Legal Writing',
        notes: [
          { unit: 'Unit 1: Courts and Hierarchy ', size: '1.7 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Civil Laws', size: '2.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Criminal Laws', size: '2.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Legal Writing', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Search of Legal Material', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'History of Courts & Legal Profession',
        notes: [
          { unit: 'Unit 1: Courts', size: '2.6 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Indian High Courts Act', size: '2.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Legislature', size: '1.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Indian Council Act', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Legal Profession', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 2,
    subjects: [
      {
        name: 'English – II',
        notes: [
          { unit: 'Unit 1: Writing', size: '3.1 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Argumentation', size: '3.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Presentation', size: '2.4 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Vocabulary', size: '2.2 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Phonetics', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Political Science – II',
        notes: [
          { unit: 'Unit 1: Concept of Power', size: '2.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Legitimacy of Power', size: '2.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Utilitarianism', size: '2.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Obedience to Unjust Laws', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: The Problem of Punishment', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Psychology',
        notes: [
          { unit: 'Unit 1: Introduction', size: '3.1 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Developmental Psychology', size: '3.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Social Psychology', size: '2.4 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Communication', size: '2.2 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Counselling', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Law Of Torts',
        notes: [
          { unit: 'Unit 1: Nature of Law of Torts', size: '3.1 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Parties to Proceedings', size: '3.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Specific Torts', size: '2.4 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Defamation', size: '2.2 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Extinction of liability', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Consumer Protection Law',
        notes: [
          { unit: 'Unit 1: Protection Movement', size: '3.1 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: U.N. Guidelines', size: '3.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: The Consumer Protection Act', size: '2.4 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Mechanism under the C.P. Act', size: '2.2 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Remedies under the C.P. Act', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 3,
    subjects: [
      {
        name: 'Sociology - I',
        notes: [
          { unit: 'Unit 1: Introduction', size: '3.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Basic Concepts', size: '2.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Methods', size: '2.6 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Social Institutions', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Social Stratification And Mobility', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Political Science  - III',
        notes: [
          { unit: 'Unit 1: World Community', size: '3.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: National Power', size: '3.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Conflicts', size: '2.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Avoidance of War and Facilitation', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Inter-governmental organisations and their constituent instruments', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Economics  - I',
        notes: [
          { unit: 'Unit 1: Economics as a Science', size: '3.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: General Principles of Economics', size: '2.8 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Markets', size: '2.6 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Control of Monopolies', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Banking and Fiscal Policy', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Law Of Contract–I',
        notes: [
          { unit: 'Unit 1: Valid Contract', size: '3.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Capacity of the Parties', size: '3.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Discharge of Contracts', size: '2.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Quasi Contract', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Specific Relief Act including 2018 Amendment', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Family Law - I',
        notes: [
          { unit: 'Unit 1: Sources of Hindu Law', size: '3.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Marriage', size: '3.5 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 3: Matrimonial Remedies', size: '2.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Concept of Adoption', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Succession', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 4,
    subjects: [
      {
        name: 'Sociology - II',
        notes: [
          { unit: 'Unit 1: Indian Cultural Tradition', size: '4.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Diversities in Indian Society', size: '3.9 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Major Institutions of Indian Society', size: '3.6 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Problems of Indian Society', size: '3.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Changing Trends in Indian Society', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Economics  - II',
        notes: [
          { unit: 'Unit 1: Indian Economy', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Planning', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Agriculture', size: '3.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Industry', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Trade Policy and Foreign Investment', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Environmental Studies',
        notes: [
          { unit: 'Unit 1: Environmental Studies', size: '4.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Environmental and Natural Resources', size: '3.9 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Environmental Pollution', size: '3.6 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Regional and Sectoral Issues', size: '3.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Social Issues and the Environment', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Law Of Contract–II',
        notes: [
          { unit: 'Unit 1: Indemnity and Guarantee', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Contract of Agency', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Contract of Sale of Goods', size: '3.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Property', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Contract of Partnership', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Family Law-II',
        notes: [
          { unit: 'Unit 1: Muslim Law', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Divorce', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Parentage', size: '3.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Waqf', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Special Marriage Act, 1954', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      }
    ]
  },
  {
    semester: 5,
    subjects: [
      {
        name: 'Criminal Law-I',
        notes: [
          { unit: 'Unit 1: Crime', size: '3.7 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: General Explanations', size: '3.4 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Offences against Woman and Child', size: '3.2 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Offences affecting Human Life', size: '2.9 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Offences affecting Human Body', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Constitutional Law - I',
        notes: [
          { unit: 'Unit 1: Constitution', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Nature and Salient Features', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Right to Equality', size: '3.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Rights against Exploitation', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Directive Principles of State Policy', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Corporate Law-I',
        notes: [
          { unit: 'Unit 1: Corporate Personality', size: '4.2 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Promoters', size: '3.9 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Shares & Stock', size: '3.6 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: GDirectors', size: '3.1 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Accounts and Audit', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Environmental  Law - I',
        notes: [
          { unit: 'Unit 1: Meaning and definition of Environment', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Common Law remedies against pollution', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Law relating to the preservation', size: '3.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Art. 48A and Art. 51A(g)', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: International Environmental Regime', size: '2.7 MB', lastUpdated: 'Dec 2025' }
        ]
      },
      {
        name: 'Law Of Evidence',
        notes: [
          { unit: 'Unit 1: Bharatiya Sakshya Adhiniyam', size: '4.5 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 2: Admissions & Confessions', size: '3.3 MB', lastUpdated: 'Jan 2026' },
          { unit: 'Unit 3: Relevancy of Judgments', size: '3.8 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 4: Rules relating to Burden', size: '2.7 MB', lastUpdated: 'Dec 2025' },
          { unit: 'Unit 5: Competency to testifyl', size: '2.7 MB', lastUpdated: 'Dec 2025' }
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
                                <DownloadButton
                                  size="sm"
                                  fileName={`${subject.name}-${note.unit}.pdf`}
                                  filePath={`/pdfs/notes/${subject.name.toLowerCase().replace(/\s+/g, '-')}/${note.unit.toLowerCase().replace(/\s+/g, '-')}.pdf`}
                                  label="Download PDF"
                                />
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
