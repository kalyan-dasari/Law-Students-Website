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
        units: ['Grammar I', 'Grammar II', 'Writing', 'Vocabulary','Listening & Reading']
      },
      {
        name: 'Indian History',
        units: ['Indian Cultural', 'Legal Systems', 'advent of Islam', 'European Liberal','Economic History']
      },
      {
        name: 'Political Science - I',
        units: ['Political Theory', 'Indian Political', 'Political and Legal Sovereignty', 'Organization of Government','Legislature, Executive and Judiciary']
      },
      {
        name: 'Legal Language & Legal Writing',
        units: ['Courts and hierarchy ', 'Civil laws', 'Criminal laws', 'Legal Writing','Search of Legal Material']
      },
      {
        name: 'History of Courts & Legal Profession',
        units: ['Evolution Courts', 'Indian High Courts Act', 'Legislature', 'Indian Council Act','Legal Profession']
      }
    ]
  },
  {
    semester: 2,
    subjects: [
      {
        name: 'English - II',
        units: ['Writing Writing', 'Argumentation', 'Presentation', 'Vocabulary','Phonetics']
      },
      {
        name: 'Political Science - II',
        units: ['Concept of Power', 'Legitimacy of power', 'Utilitarianism', 'obedience to unjust laws','The problem of punishment']
      },
      {
        name: 'Psychology',
        units: ['Introduction to Psychology', 'Developmental Psychology', 'Social Psychology', 'Communication','Counselling']
      },
      {
        name: 'Law of Torts',
        units: ['Nature of Law of Torts', 'Parties to proceedings', 'Specific Torts', 'Defamation','Extinction of liability']
      },
      {
        name: 'Consumer Protection Law',
        units: ['Protection Movement', 'U.N. Guidelines', 'The Consumer Protection Act', 'Mechanism under the C.P. Act','Remedies under the C.P. Act']
      }
    ]
  },
  {
    semester: 3,
    subjects: [
      {
        name: 'Sociology - I',
        units: ['Introduction to Sociological', 'Basic Concepts', 'Methods', 'Social Institutions','Social Stratification And Mobility']
      },
      {
        name: 'Political Science - III',
        units: ['World Community', 'National Power', 'Conflicts', 'Avoidance of War and Facilitation','Inter-governmental organisations and their constituent instruments']
      },
      {
        name: 'Economics - I',
        units: ['Economics as a Science', 'General Principles of Economics', 'Markets', 'Control of Monopolies','Banking and Fiscal Policy']
      },
      {
        name: 'Law of Contract - I',
        units: ['valid Contract', 'Capacity of the parties', 'Discharge of Contracts', 'Quasi Contract','Specific Relief Act including 2018 Amendment']
      },
      {
        name: 'Family Law - I',
        units: ['Sources of Hindu Law', 'Marriage', 'Matrimonial Remedies', 'Concept of Adoption','Succession']
      }
    ]
  },
  {
    semester: 4,
    subjects: [
      {
        name: 'Sociology - II',
        units: ['Indian Cultural Tradition', 'Diversities in Indian Society', 'Major Institutions of Indian Society', 'Problems of Indian Society','Changing Trends in Indian Society']
      },
      {
        name: 'Economics - II',
        units: ['Indian economy', 'Planning', 'Agriculture', 'Industry','Trade policy and foreign investment']
      },
      {
        name: 'Environmental Studies',
        units: ['Environmental Studies', 'Environmental and Natural Resources', 'Environmental Pollution', 'Regional and Sectoral Issues','Social Issues and the Environment']
      },
      {
        name: 'Law fo Contract - II',
        units: ['Indemnity and Guarantee', 'Contract of Agency', 'Contract of Sale of Goods', 'Property','Contract of Partnership']
      },
      {
        name: 'Family Law - II',
        units: ['Muslim Law', 'Divorce', 'Parentage', 'Waqf','Special Marriage Act, 1954']
      }
    ]
  },
  {
    semester: 5,
    subjects: [
      {
        name: 'Criminal Law - I',
        units: ['Crime', 'General Explanations', 'Offences against Woman and Child', 'Offences affecting Human Life','Offences affecting Human Body']
      },
      {
        name: 'Constitutional Law - I',
        units: ['Constitution', 'Nature and Salient Features', 'Right to Equality ', 'Rights against Exploitation','Directive Principles of State Policy']
      },
      {
        name: 'Corporate Law - I',
        units: ['Corporate Personality', 'Promoters', 'Shares & Stock', 'Directors','Accounts and Audit']
      },
      {
        name: 'Environmental Law',
        units: ['meaning and definition of environment', 'Common Law remedies against pollution', 'law relating to the preservation', 'Art. 48A and Art. 51A(g)','International Environmental Regime']
      },{
        name: 'Law of Evidence',
        units: ['Bharatiya Sakshya Adhiniyam', 'Admissions & Confessions', 'Relevancy of Judgments', 'Rules relating to Burden','Competency to testify']
      }
    ]
  },
  {
    semester: 6,
    subjects: [
      {
        name: 'Criminal Law - II (BNS 2023)',
        units: ['Offences against State', 'Offences Relating to Currency', 'Contempt of the Lawful Authority', 'Offences relating to Religion','Offences relating to Documents and Property Marks']
      },
      {
        name: 'Constitutional Law - II',
        units: ['Legislature under Indian Constitution', 'Judiciary under Constitution', 'Centre State Relations', 'Liability of State in Torts and Contracts','Emergency']
      },
      {
        name: 'Corporate Law - II',
        units: ['Securities Contracts', 'Securities and Exchange Board of India Act', 'Depositories Act, 1996', 'Competition Act, 2002','Foreign Exchange Management Act,']
      },
      {
        name: 'Jurisprudence',
        units: ['Jurisprudence', 'Sources of Law', 'Persons', 'Obligation','Ownership']
      },
      {
        name: 'Law of Property',
        units: ['concept of property', 'Doctrine of Election', 'Sale', 'Lease','Easements']
      }
    ]
  },
  {
    semester: 7,
    subjects: [
      {
        name: 'Labour Law - I',
        units: ['Concept of Labour', 'Prevention and Settlement', 'Authorities under the ID Code', 'Standing Orders','Disciplinary proceedings in Industries']
      },
      {
        name: 'Public International Law',
        units: ['introduction', 'State Recognition', 'Position of Individual', 'The Legal Regime of the Seas','International Organizations']
      },
      {
        name: 'Administrative Law',
        units: ['Nature and scope of Administrative Law', 'Basic concepts of Administrative Law', 'Classification of Administrative functions', 'Judicial Control of Administrative Action','Remedies available against the State']
      },
      {
        name: 'Laws of Insurance',
        units: ['Growth of Insurance Business in India', 'Kinds of Insurance', 'Scope of Marine Insurance', 'Nature of Fire Insurance Contract','Social Control on Insurance Business']
      },
      {
        name: 'Intellectual Property Law',
        units: ['Introduction', 'Evolution of IPRs', 'Copyright', 'Trademarks','Patents']
      }
    ]
  },
  {
    semester: 8,
    subjects: [
      {
        name: 'Labour Law - II',
        units: ['The Remunerative Aspects', 'Bonus', 'Employees Security and Welfare aspect', 'Employees Provident Fund','The Factories Act 1948']
      },
      {
        name: 'Interpretation Of Statutes',
        units: ['Statutes', 'Rule of Interpretation', 'Penal Statutes', 'External Aids to Interpretation','Effect of Repeal']
      },
      {
        name: 'Private International Law',
        units: ['Material validity', 'Foreign Law', 'Concept of marriage', 'Legitimacy','Commercial contracts']
      },
      {
        name: 'Land Law',
        units: ['Classification of lands', 'Law Reforms before and after independence', 'Laws relating to acquisition of property', 'Laws relating to Ceiling on Land Holdings','Laws relating to alienation']
      },
      {
        name: 'Citizenship And Emigration Law',
        units: ['citizenship', 'Historical Evolution of Citizenship', 'Theories of Citizenship', 'commencement of the Constitution','Nature of Emigration']
      }
    ]
  },
  {
    semester: 9,
    subjects: [
      {
        name: 'Civil Procedure Code And Law Of Limitation',
        units: ['Civil Procedure', 'Pleadings', 'Appearance and Examination of parties', 'Suits in Particular Cases','Law of Limitation']
      },
      {
        name: 'Criminal Procedure Code (BNSS)',
        units: ['BNSS', 'Maintenance, policy', 'Trial, Charge, Inquiries and Bail', 'Administration of Criminal Justice','The Juvenile Justice']
      },
      {
        name: 'Law Of Banking And Negotiable Instruments',
        units: ['History', 'Banker and Customer', 'Cheques', 'The Paying Banker','Bankers lien and set off']
      },
      {
        name: 'Alternate Dispute Resolution',
        units: ['ADR', 'The Arbitration and Conciliation Act, 1996', 'Other ADR Systems', 'EXERCISE','VIVA COCE']
      },
      {
        name: 'Professional Ethics And Professional Accounting System',
        units: ['Legal Profession in India', 'Seven lamps of advocacy', 'Disciplinary proceedings', 'RECORD','VIVA VOCE']
      }
    ]
  },
  {
    semester: 10,
    subjects: [
      {
        name: 'Law of Taxation',
        units: ['power of taxation', 'Heads of Income and Computation', 'Law and Procedure', 'GST ACT, 2017 – intro','GST ACT, 2017 Registration']
      },
      {
        name: 'Information Technology Law',
        units: ['Information Technology and Cyber Space', 'Information Technology Act, 2000', 'E-Commerce', 'Cyber Law and IPRs','Cyber Crimes']
      },
      {
        name: 'Elective - I',
        units: ['(A) LAW RELATING TO WOMEN', '(B) HUMAN RIGHTS LAW']
      },
      {
        name: 'Drafting, Pleading And Conveyancing',
        units: ['Drafting', 'Drafting', 'Conveyancing', 'PRACTICAL EXERCISES']
      },
      {
        name: 'Observation Of Trial, Pre-Trial Preparations And Internship',
        units: ['Moot Court', 'Observance of Trial in two case', 'Interviewing, Pre-Trial prep & Internship', 'Viva-voce']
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
