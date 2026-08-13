import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { DownloadButton } from '@/app/components/ui/download-button';
import { Book, FileText, Lightbulb, Download } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

interface Resource {
  title: string;
  description: string;
  type: string;
}

const bareActs: Resource[] = [
  { title: 'Bharatiya Nyaya Sanhita (BNS) 2023', description: 'Replaces Indian Penal Code - Criminal offenses and punishments', type: 'Act' },
  { title: 'Bharatiya Nagarik Suraksha Sanhita (BNSS) 2023', description: 'Replaces CrPC - Criminal procedure', type: 'Act' },
  { title: 'Bharatiya Sakshya Adhiniyam (BSA) 2023', description: 'Replaces Indian Evidence Act - Law of evidence', type: 'Act' },
  { title: 'Indian Contract Act, 1872', description: 'Contracts, agreements, and obligations', type: 'Act' },
  { title: 'Constitution of India', description: 'Supreme law of India', type: 'Constitution' },
  { title: 'Transfer of Property Act, 1882', description: 'Transfer of immovable property', type: 'Act' },
  { title: 'Companies Act, 2013', description: 'Corporate law and governance', type: 'Act' },
  { title: 'Hindu Marriage Act, 1955', description: 'Hindu marriage and matrimonial law', type: 'Act' },
  { title: 'Muslim Personal Law (Shariat) Application Act, 1937', description: 'Muslim family law', type: 'Act' },
  { title: 'Negotiable Instruments Act, 1881', description: 'Cheques, bills of exchange, promissory notes', type: 'Act' }
];

const legalMaxims: Resource[] = [
  { title: 'Actus non facit reum nisi mens sit rea', description: 'An act does not make one guilty unless the mind is guilty', type: 'Maxim' },
  { title: 'Audi alteram partem', description: 'Hear the other side - principles of natural justice', type: 'Maxim' },
  { title: 'Caveat emptor', description: 'Let the buyer beware', type: 'Maxim' },
  { title: 'Consensus ad idem', description: 'Meeting of minds - agreement on same thing', type: 'Maxim' },
  { title: 'Doli incapax', description: 'Incapable of crime - applicable to minors', type: 'Maxim' },
  { title: 'Ex turpi causa non oritur actio', description: 'No action arises from an immoral cause', type: 'Maxim' },
  { title: 'Ignorantia juris non excusat', description: 'Ignorance of law is no excuse', type: 'Maxim' },
  { title: 'In pari delicto potior est conditio defendentis', description: 'In equal fault, better is the condition of defendant', type: 'Maxim' },
  { title: 'Nemo dat quod non habet', description: 'No one can give what they do not have', type: 'Maxim' },
  { title: 'Res ipsa loquitur', description: 'The thing speaks for itself - doctrine in negligence', type: 'Maxim' }
];

const draftingTemplates: Resource[] = [
  { title: 'Legal Notice Template', description: 'Standard format for issuing legal notices', type: 'Template' },
  { title: 'Plaint Format', description: 'Civil suit plaint drafting template', type: 'Template' },
  { title: 'Written Statement', description: 'Defendant\'s reply in civil suit', type: 'Template' },
  { title: 'Vakalatnama', description: 'Authority letter for advocate', type: 'Template' },
  { title: 'Affidavit Format', description: 'Standard affidavit template', type: 'Template' },
  { title: 'Bail Application', description: 'Format for bail petition', type: 'Template' },
  { title: 'Appeal Memorandum', description: 'Template for filing appeals', type: 'Template' },
  { title: 'Complaint Format (CrPC)', description: 'Criminal complaint drafting', type: 'Template' }
];

export function Resources() {
  return (
    <section id="resources" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Bare Acts & Legal Resources
          </h2>
          <p className="text-lg text-gray-600">
            Essential legal tools and references for law students
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="acts" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="acts" className="gap-2">
                <Book className="h-4 w-4" />
                <span className="hidden sm:inline">Bare Acts</span>
                <span className="sm:hidden">Acts</span>
              </TabsTrigger>
              <TabsTrigger value="maxims" className="gap-2">
                <Lightbulb className="h-4 w-4" />
                <span className="hidden sm:inline">Legal Maxims</span>
                <span className="sm:hidden">Maxims</span>
              </TabsTrigger>
              <TabsTrigger value="drafting" className="gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Drafting Templates</span>
                <span className="sm:hidden">Drafts</span>
              </TabsTrigger>
            </TabsList>

            {/* Bare Acts Tab */}
            <TabsContent value="acts" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {bareActs.map((act, idx) => (
                  <Card key={idx} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-base flex items-start gap-2">
                        <Book className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{act.title}</span>
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {act.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <DownloadButton
                          size="sm"
                          fileName={`${act.title}.pdf`}
                          filePath={`/pdfs/resources/bare-acts/${act.title.toLowerCase().replace(/\s+/g, '-')}.pdf`}
                          label="Download"
                        />
                        <Button size="sm" variant="outline">
                          Read Online
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Legal Maxims Tab */}
            <TabsContent value="maxims" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {legalMaxims.map((maxim, idx) => (
                  <Card key={idx} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-base flex items-start gap-2">
                        <Lightbulb className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="italic">{maxim.title}</span>
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {maxim.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
              <div className="mt-6 text-center">
                <DownloadButton
                  variant="outline"
                  fileName="Legal-Maxims-Dictionary.pdf"
                  filePath="/pdfs/resources/legal-maxims-dictionary.pdf"
                  label="Download Complete Legal Maxims Dictionary"
                />
              </div>
            </TabsContent>

            {/* Drafting Templates Tab */}
            <TabsContent value="drafting" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {draftingTemplates.map((template, idx) => (
                  <Card key={idx} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-base flex items-start gap-2">
                        <FileText className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{template.title}</span>
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <DownloadButton
                          size="sm"
                          fileName={`${template.title}.pdf`}
                          filePath={`/pdfs/resources/templates/${template.title.toLowerCase().replace(/\s+/g, '-')}.pdf`}
                          label="Download"
                        />
                        <Button size="sm" variant="outline">
                          Preview
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Legal Dictionary Section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-6 w-6 text-blue-600" />
                Legal Dictionary
              </CardTitle>
              <CardDescription>
                Comprehensive glossary of legal terms and definitions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 mb-4">
                Access our complete legal dictionary containing definitions of commonly used legal terms, 
                Latin phrases, and technical vocabulary essential for law students.
              </p>
              <DownloadButton
                fileName="Legal-Dictionary.pdf"
                filePath="/pdfs/resources/legal-dictionary.pdf"
                label="Download Legal Dictionary"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
