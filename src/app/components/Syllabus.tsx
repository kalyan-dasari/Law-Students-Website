import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { BookOpen, ChevronRight } from 'lucide-react';
import { ScrollArea } from '@/app/components/ui/scroll-area';

interface Subject {
  name: string;
  units: string[];
}

interface Semester {
  semester: number;
  subjects: Subject[];
}

const syllabusData: Semester[] = [
  {
    semester: 1,
    subjects: [
      {
        name: 'English - I',
        units: ['Grammar & Composition', 'Writing Skills', 'Vocabulary Building', 'Comprehension & Analysis']
      },
      {
        name: 'Indian History',
        units: ['Ancient India', 'Medieval Period', 'British Colonial Rule', 'Freedom Struggle']
      },
      {
        name: 'Political Science - I',
        units: ['Theory of State', 'Government & Governance', 'Sovereignty & Authority', 'Political Ideologies']
      },
      {
        name: 'Legal Language & Legal Writing',
        units: ['Legal Terminology', 'Legal Writing Techniques', 'Pleadings & Drafting', 'Legal Citations']
      },
      {
        name: 'History of Courts & Legal Profession',
        units: ['Evolution of Judicial System', 'Court Hierarchy', 'Legal Profession in India', 'Bar Council & Ethics']
      }
    ]
  },
  {
    semester: 2,
    subjects: [
      {
        name: 'English - II',
        units: ['Advanced Writing', 'Literary Analysis', 'Communication Skills', 'Professional English']
      },
      {
        name: 'Political Science - II',
        units: ['Indian Constitution', 'Political Processes', 'Democracy & Rights', 'Contemporary Politics']
      },
      {
        name: 'Psychology',
        units: ['Introduction to Psychology', 'Cognitive Processes', 'Social Psychology', 'Applied Psychology']
      },
      {
        name: 'Law of Torts',
        units: ['General Principles', 'Specific Torts', 'Defenses', 'Remedies']
      },
      {
        name: 'Consumer Protection Law',
        units: ['Consumer Rights', 'Consumer Disputes', 'Redressal Mechanisms', 'E-commerce & Consumer Protection']
      }
    ]
  },
  {
    semester: 3,
    subjects: [
      {
        name: 'Sociology',
        units: ['Sociological Concepts', 'Social Structure', 'Social Change', 'Indian Society']
      },
      {
        name: 'Contract Law - I',
        units: ['Formation of Contract', 'Capacity & Consent', 'Consideration', 'Legality of Object']
      },
      {
        name: 'Family Law - I',
        units: ['Hindu Law - Marriage', 'Hindu Law - Succession', 'Muslim Law Basics', 'Special Marriage Act']
      },
      {
        name: 'Legal Methods',
        units: ['Legal Research', 'Case Analysis', 'Statutory Interpretation', 'Legal Reasoning']
      }
    ]
  },
  {
    semester: 4,
    subjects: [
      {
        name: 'Contract Law - II',
        units: ['Performance of Contract', 'Breach & Remedies', 'Quasi-Contracts', 'Sale of Goods Act']
      },
      {
        name: 'Family Law - II',
        units: ['Matrimonial Remedies', 'Maintenance & Alimony', 'Custody & Guardianship', 'Adoption Laws']
      },
      {
        name: 'Property Law',
        units: ['Transfer of Property', 'Easements', 'Mortgages', 'Leases & Licenses']
      },
      {
        name: 'Jurisprudence',
        units: ['Schools of Jurisprudence', 'Legal Concepts', 'Rights & Duties', 'Legal Personality']
      }
    ]
  },
  {
    semester: 5,
    subjects: [
      {
        name: 'Criminal Law - I (BNS 2023)',
        units: ['General Principles', 'Offenses Against Person', 'Offenses Against Property', 'General Exceptions']
      },
      {
        name: 'Constitutional Law - I',
        units: ['Fundamental Rights', 'Directive Principles', 'Fundamental Duties', 'Constitutional Remedies']
      },
      {
        name: 'Corporate Law - I',
        units: ['Company Formation', 'Share Capital', 'Directors & Meetings', 'Corporate Governance']
      },
      {
        name: 'Administrative Law',
        units: ['Principles of Administrative Law', 'Delegated Legislation', 'Administrative Tribunals', 'Judicial Review']
      }
    ]
  },
  {
    semester: 6,
    subjects: [
      {
        name: 'Criminal Law - II (BNS 2023)',
        units: ['Offenses Against State', 'Public Tranquility', 'Public Servants', 'Special Crimes']
      },
      {
        name: 'Constitutional Law - II',
        units: ['Parliament & Legislature', 'Executive Powers', 'Judiciary', 'Federal Structure']
      },
      {
        name: 'Corporate Law - II',
        units: ['Corporate Finance', 'Mergers & Acquisitions', 'Winding Up', 'Corporate Insolvency']
      },
      {
        name: 'Law of Evidence (BSA 2023)',
        units: ['Relevancy of Facts', 'Admissions & Confessions', 'Examination of Witnesses', 'Burden of Proof']
      }
    ]
  },
  {
    semester: 7,
    subjects: [
      {
        name: 'Labour & Industrial Law',
        units: ['Industrial Disputes', 'Trade Unions', 'Social Security', 'Working Conditions']
      },
      {
        name: 'Environmental Law',
        units: ['Environmental Jurisprudence', 'Pollution Control', 'Wildlife Protection', 'Sustainable Development']
      },
      {
        name: 'Intellectual Property Rights',
        units: ['Copyright Law', 'Trademark Law', 'Patent Law', 'Trade Secrets']
      },
      {
        name: 'Land Laws',
        units: ['Land Revenue', 'Land Acquisition', 'Land Reforms', 'Urban Land Ceiling']
      }
    ]
  },
  {
    semester: 8,
    subjects: [
      {
        name: 'Cyber Law',
        units: ['IT Act 2000', 'Cyber Crimes', 'E-commerce Regulations', 'Digital Evidence']
      },
      {
        name: 'Human Rights Law',
        units: ['Human Rights Framework', 'International Conventions', 'NHRC & SHRC', 'Enforcement Mechanisms']
      },
      {
        name: 'Banking & Insurance Law',
        units: ['Banking Regulation', 'Negotiable Instruments', 'Insurance Contracts', 'SARFAESI Act']
      },
      {
        name: 'Taxation Law',
        units: ['Direct Taxes', 'Indirect Taxes', 'GST Framework', 'Tax Procedures']
      }
    ]
  },
  {
    semester: 9,
    subjects: [
      {
        name: 'Alternative Dispute Resolution',
        units: ['Arbitration', 'Mediation', 'Conciliation', 'Lok Adalats']
      },
      {
        name: 'International Law',
        units: ['Public International Law', 'State Sovereignty', 'Treaties', 'International Organizations']
      },
      {
        name: 'Criminal Procedure Code (BNSS)',
        units: ['Investigation', 'Trial Procedures', 'Bail & Arrest', 'Appeals & Revision']
      },
      {
        name: 'Elective - I',
        units: ['Choose from specializations', 'Advanced topics', 'Practical applications', 'Research methodology']
      }
    ]
  },
  {
    semester: 10,
    subjects: [
      {
        name: 'Civil Procedure Code',
        units: ['Jurisdiction', 'Pleadings', 'Trial Procedures', 'Execution & Appeals']
      },
      {
        name: 'Professional Ethics',
        units: ['Advocacy Ethics', 'Bar Council Rules', 'Professional Conduct', 'Client Relations']
      },
      {
        name: 'Elective - II',
        units: ['Specialized law subjects', 'Contemporary legal issues', 'Practical training', 'Internship']
      },
      {
        name: 'Dissertation/Moot Court',
        units: ['Research Project', 'Moot Court Competition', 'Case Study', 'Final Presentation']
      }
    ]
  }
];

export function Syllabus() {
  const [selectedSemester, setSelectedSemester] = useState<Semester | null>(null);

  return (
    <section id="syllabus" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Semester-wise Syllabus
          </h2>
          <p className="text-lg text-gray-600">
            Complete syllabus breakdown for BA LLB 5YDC (2024-2025)
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {syllabusData.map((semester) => (
            <Dialog key={semester.semester}>
              <DialogTrigger asChild>
                <Card className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Semester {semester.semester}
                      <ChevronRight className="h-5 w-5 text-blue-600" />
                    </CardTitle>
                    <CardDescription>
                      {semester.subjects.length} Subjects
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {semester.subjects.slice(0, 3).map((subject, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <BookOpen className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600 line-clamp-1">{subject.name}</span>
                        </div>
                      ))}
                      {semester.subjects.length > 3 && (
                        <div className="text-sm text-blue-600 font-medium">
                          +{semester.subjects.length - 3} more
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle>Semester {semester.semester} - Detailed Syllabus</DialogTitle>
                  <DialogDescription>
                    Complete breakdown of subjects and units
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-[60vh] pr-4">
                  <div className="space-y-6">
                    {semester.subjects.map((subject, idx) => (
                      <div key={idx} className="border-b pb-4 last:border-b-0">
                        <h4 className="font-semibold text-gray-900 mb-3">{subject.name}</h4>
                        <div className="grid gap-2">
                          {subject.units.map((unit, unitIdx) => (
                            <div key={unitIdx} className="flex items-start gap-2">
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <span className="text-xs font-medium text-blue-600">{unitIdx + 1}</span>
                              </div>
                              <span className="text-sm text-gray-700">{unit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600 italic">
            * Syllabus is based on Osmania University BA LLB 5YDC curriculum 2024-2025
          </p>
        </div>
      </div>
    </section>
  );
}
