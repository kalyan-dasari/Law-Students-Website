import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Scale, ExternalLink } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface CaseLaw {
  name: string;
  citation: string;
  category: string;
  year: string;
  description: string;
  importance: 'landmark' | 'important' | 'reference';
}

const caseLaws: CaseLaw[] = [
  {
    name: 'Kesavananda Bharati v. State of Kerala',
    citation: 'AIR 1973 SC 1461',
    category: 'Constitutional Law',
    year: '1973',
    description: 'Established the Basic Structure Doctrine - Parliament cannot alter the basic structure of the Constitution',
    importance: 'landmark'
  },
  {
    name: 'Maneka Gandhi v. Union of India',
    citation: 'AIR 1978 SC 597',
    category: 'Constitutional Law',
    year: '1978',
    description: 'Expanded the scope of Article 21 - Right to Life and Personal Liberty',
    importance: 'landmark'
  },
  {
    name: 'Donoghue v. Stevenson',
    citation: '[1932] AC 562',
    category: 'Law of Torts',
    year: '1932',
    description: 'Established the modern concept of negligence and the neighbor principle',
    importance: 'landmark'
  },
  {
    name: 'Rylands v. Fletcher',
    citation: '(1868) LR 3 HL 330',
    category: 'Law of Torts',
    year: '1868',
    description: 'Strict liability for escape of dangerous things from one\'s land',
    importance: 'important'
  },
  {
    name: 'Carlill v. Carbolic Smoke Ball Co.',
    citation: '[1893] 1 QB 256',
    category: 'Contract Law',
    year: '1893',
    description: 'Unilateral contracts and consideration - offer to the world at large',
    importance: 'landmark'
  },
  {
    name: 'Balfour v. Balfour',
    citation: '[1919] 2 KB 571',
    category: 'Contract Law',
    year: '1919',
    description: 'Domestic agreements and intention to create legal relations',
    importance: 'important'
  },
  {
    name: 'State of Rajasthan v. Union of India',
    citation: 'AIR 1977 SC 1361',
    category: 'Criminal Law',
    year: '1977',
    description: 'Principles of criminal liability and mens rea',
    importance: 'important'
  },
  {
    name: 'Vishaka v. State of Rajasthan',
    citation: 'AIR 1997 SC 3011',
    category: 'Constitutional Law',
    year: '1997',
    description: 'Sexual harassment at workplace - Vishaka Guidelines',
    importance: 'landmark'
  },
  {
    name: 'MC Mehta v. Union of India',
    citation: 'AIR 1987 SC 1086',
    category: 'Environmental Law',
    year: '1987',
    description: 'Absolute liability for hazardous industries - Oleum Gas Leak Case',
    importance: 'landmark'
  },
  {
    name: 'Salomon v. Salomon & Co.',
    citation: '[1897] AC 22',
    category: 'Corporate Law',
    year: '1897',
    description: 'Separate legal personality of a company',
    importance: 'landmark'
  },
  {
    name: 'Shah Bano Begum v. Mohammed Ahmed Khan',
    citation: 'AIR 1985 SC 945',
    category: 'Family Law',
    year: '1985',
    description: 'Maintenance rights of divorced Muslim women',
    importance: 'landmark'
  },
  {
    name: 'K.M. Nanavati v. State of Maharashtra',
    citation: 'AIR 1962 SC 605',
    category: 'Criminal Law',
    year: '1962',
    description: 'Murder case involving grave and sudden provocation',
    importance: 'important'
  }
];

const categories = ['All', 'Constitutional Law', 'Law of Torts', 'Contract Law', 'Criminal Law', 'Family Law', 'Corporate Law', 'Environmental Law'];

export function CaseLaws() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCases = selectedCategory === 'All' 
    ? caseLaws 
    : caseLaws.filter(c => c.category === selectedCategory);

  const getImportanceBadgeColor = (importance: string) => {
    switch(importance) {
      case 'landmark': return 'bg-red-100 text-red-700 border-red-200';
      case 'important': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <section id="caselaws" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Case Laws Library
          </h2>
          <p className="text-lg text-gray-600">
            Important landmark and reference cases for law subjects
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(cat)}
                size="sm"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Case Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCases.map((caseLaw, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{caseLaw.name}</CardTitle>
                      <CardDescription className="font-mono text-xs">{caseLaw.citation}</CardDescription>
                    </div>
                    <Scale className="h-6 w-6 text-blue-600 flex-shrink-0" />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="outline">{caseLaw.category}</Badge>
                    <Badge variant="outline">{caseLaw.year}</Badge>
                    <Badge className={getImportanceBadgeColor(caseLaw.importance)}>
                      {caseLaw.importance.charAt(0).toUpperCase() + caseLaw.importance.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 mb-4">{caseLaw.description}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Read Full Case
                    </Button>
                    <Button size="sm" variant="ghost">
                      View Brief
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <Scale className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No cases found in this category</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}