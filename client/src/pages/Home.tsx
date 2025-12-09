import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { HelpCircle } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

// 2025 Canadian Tax Brackets and Rates
const TAX_DATA: Record<string, {
  federal: Array<[number, number]>;
  provincial: Array<[number, number]>;
  basicPersonalAmount: number;
}> = {
  'AB': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[148269, 0.10], [177922, 0.12], [237230, 0.13], [355845, 0.14], [Infinity, 0.15]],
    basicPersonalAmount: 15705,
  },
  'BC': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[45654, 0.0506], [91310, 0.0770], [105957, 0.1050], [122522, 0.1229], [181232, 0.1453], [252752, 0.1653], [Infinity, 0.205]],
    basicPersonalAmount: 11981,
  },
  'MB': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[36842, 0.1080], [73684, 0.1275], [105957, 0.1700], [152839, 0.1900], [Infinity, 0.2040]],
    basicPersonalAmount: 15705,
  },
  'NB': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[47715, 0.0940], [95431, 0.1400], [110076, 0.1600], [176756, 0.1950], [Infinity, 0.2030]],
    basicPersonalAmount: 15705,
  },
  'NL': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[41457, 0.0870], [82913, 0.1290], [148027, 0.1630], [209645, 0.1980], [Infinity, 0.2080]],
    basicPersonalAmount: 15705,
  },
  'NT': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[48326, 0.0590], [96655, 0.0860], [140662, 0.1220], [240716, 0.1405], [Infinity, 0.1505]],
    basicPersonalAmount: 15705,
  },
  'NS': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[50197, 0.0615], [100393, 0.0975], [165430, 0.1667], [236883, 0.1792], [Infinity, 0.2068]],
    basicPersonalAmount: 15705,
  },
  'NU': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[51446, 0.0400], [102894, 0.0700], [148269, 0.0900], [177922, 0.1150], [Infinity, 0.1500]],
    basicPersonalAmount: 15705,
  },
  'ON': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[51446, 0.0505], [102894, 0.0915], [150000, 0.1116], [220708, 0.1216], [Infinity, 0.1316]],
    basicPersonalAmount: 11865,
  },
  'PE': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[31560, 0.0980], [63120, 0.1480], [100200, 0.1680], [176756, 0.1950], [Infinity, 0.2050]],
    basicPersonalAmount: 15705,
  },
  'QC': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[49275, 0.1500], [98540, 0.2000], [119910, 0.2400], [151978, 0.2575], [Infinity, 0.2575]],
    basicPersonalAmount: 15705,
  },
  'SK': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[49720, 0.1050], [99440, 0.1200], [142058, 0.1400], [165430, 0.1500], [Infinity, 0.1600]],
    basicPersonalAmount: 15705,
  },
  'YT': {
    federal: [[55867, 0.15], [111733, 0.205], [173205, 0.26], [246752, 0.29], [Infinity, 0.33]],
    provincial: [[53359, 0.0600], [106717, 0.0900], [165430, 0.1100], [235675, 0.1280], [Infinity, 0.1500]],
    basicPersonalAmount: 15705,
  },
};

const PROVINCES = [
  { code: 'AB', name: 'Alberta' },
  { code: 'BC', name: 'British Columbia' },
  { code: 'MB', name: 'Manitoba' },
  { code: 'NB', name: 'New Brunswick' },
  { code: 'NL', name: 'Newfoundland and Labrador' },
  { code: 'NT', name: 'Northwest Territories' },
  { code: 'NS', name: 'Nova Scotia' },
  { code: 'NU', name: 'Nunavut' },
  { code: 'ON', name: 'Ontario' },
  { code: 'PE', name: 'Prince Edward Island' },
  { code: 'QC', name: 'Quebec' },
  { code: 'SK', name: 'Saskatchewan' },
  { code: 'YT', name: 'Yukon' },
];

interface IncomeInputs {
  province: string;
  employmentIncome: number;
  selfEmploymentIncome: number;
  rrspDeductions: number;
  capitalGains: number;
  eligibleDividends: number;
  ineligibleDividends: number;
  otherIncome: number;
  incomesTaxPaid: number;
}

interface TaxResults {
  totalIncome: number;
  taxableIncome: number;
  federalTax: number;
  provincialTax: number;
  totalTax: number;
  afterTaxIncome: number;
  averageTaxRate: number;
  marginalTaxRate: number;
}

function calculateTax(inputs: IncomeInputs): TaxResults {
  if (!inputs.province || inputs.province === '') {
    return {
      totalIncome: 0,
      taxableIncome: 0,
      federalTax: 0,
      provincialTax: 0,
      totalTax: 0,
      afterTaxIncome: 0,
      averageTaxRate: 0,
      marginalTaxRate: 0,
    };
  }

  const taxData = TAX_DATA[inputs.province];

  // Calculate total income
  const totalIncome =
    inputs.employmentIncome +
    inputs.selfEmploymentIncome +
    inputs.capitalGains * 0.5 +
    inputs.eligibleDividends * 1.38 +
    inputs.ineligibleDividends * 1.68 +
    inputs.otherIncome;

  // Calculate taxable income
  const taxableIncome = Math.max(0, totalIncome - inputs.rrspDeductions);

  // Calculate federal tax
  let federalTax = 0;
  let previousLimit = 0;
  for (const [limit, rate] of taxData.federal) {
    if (taxableIncome > previousLimit) {
      const taxableInThisBracket = Math.min(taxableIncome, limit) - previousLimit;
      federalTax += taxableInThisBracket * rate;
      previousLimit = limit;
    }
  }

  // Apply basic personal amount credit
  const basicPersonalCredit = taxData.basicPersonalAmount * 0.15;
  federalTax = Math.max(0, federalTax - basicPersonalCredit);

  // Calculate provincial tax
  let provincialTax = 0;
  previousLimit = 0;
  for (const [limit, rate] of taxData.provincial) {
    if (taxableIncome > previousLimit) {
      const taxableInThisBracket = Math.min(taxableIncome, limit) - previousLimit;
      provincialTax += taxableInThisBracket * rate;
      previousLimit = limit;
    }
  }

  // Apply provincial basic personal amount credit
  const provincialBasicCredit = taxData.basicPersonalAmount * 0.0505;
  provincialTax = Math.max(0, provincialTax - provincialBasicCredit);

  // Calculate total tax
  const totalTax = Math.max(0, federalTax + provincialTax - inputs.incomesTaxPaid);

  // Calculate after-tax income
  const afterTaxIncome = totalIncome - federalTax - provincialTax;

  // Calculate rates
  const averageTaxRate = totalIncome > 0 ? (federalTax + provincialTax) / totalIncome : 0;
  const marginalTaxRate = taxableIncome > 0 ? getMarginalRate(taxableIncome, taxData) : 0;

  return {
    totalIncome,
    taxableIncome,
    federalTax,
    provincialTax,
    totalTax,
    afterTaxIncome,
    averageTaxRate,
    marginalTaxRate,
  };
}

function getMarginalRate(income: number, taxData: typeof TAX_DATA['AB']): number {
  for (const [limit, rate] of taxData.federal) {
    if (income < limit) {
      // Find provincial rate at same income level
      for (const [pLimit, pRate] of taxData.provincial) {
        if (income < pLimit) {
          return rate + pRate;
        }
      }
    }
  }
  return 0;
}

export default function Home() {
  const [inputs, setInputs] = useState<IncomeInputs>({
    province: '',
    employmentIncome: 0,
    selfEmploymentIncome: 0,
    rrspDeductions: 0,
    capitalGains: 0,
    eligibleDividends: 0,
    ineligibleDividends: 0,
    otherIncome: 0,
    incomesTaxPaid: 0,
  });

  const results = useMemo(() => calculateTax(inputs), [inputs]);

  const handleInputChange = (field: keyof IncomeInputs, value: string | number) => {
    if (typeof value === 'string' && field !== 'province') {
      const numValue = parseFloat(value) || 0;
      setInputs((prev) => ({ ...prev, [field]: numValue }));
    } else {
      setInputs((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleReset = () => {
    setInputs({
      province: '',
      employmentIncome: 0,
      selfEmploymentIncome: 0,
      rrspDeductions: 0,
      capitalGains: 0,
      eligibleDividends: 0,
      ineligibleDividends: 0,
      otherIncome: 0,
      incomesTaxPaid: 0,
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return (value * 100).toFixed(2) + '%';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            2025 Canada Income Tax Calculator
          </h1>
          <p className="text-lg text-slate-600">
            Plug in a few numbers and we'll give you visibility into your tax bracket, marginal tax rate, average tax rate, and an estimate of your tax refunds and taxes owed in 2025.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2">
            <Card className="p-8 shadow-lg">
              <div className="space-y-6">
                {/* Province Selection */}
                <div>
                  <Label htmlFor="province" className="text-base font-semibold mb-2 block">
                    Choose province or territory
                  </Label>
                  <Select value={inputs.province} onValueChange={(value) => handleInputChange('province', value)}>
                    <SelectTrigger id="province" className="w-full">
                      <SelectValue placeholder="Select a province or territory" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROVINCES.map((prov) => (
                        <SelectItem key={prov.code} value={prov.code}>
                          {prov.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Income Inputs */}
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="employment" className="text-base font-semibold">
                        Employment income
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          Employment income and taxable benefits.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="employment"
                      type="number"
                      placeholder="$0"
                      value={inputs.employmentIncome || ''}
                      onChange={(e) => handleInputChange('employmentIncome', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="selfEmployment" className="text-base font-semibold">
                        Self-employment income
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          Business, professional, commission, partnership, fishing, and farming income.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="selfEmployment"
                      type="number"
                      placeholder="$0"
                      value={inputs.selfEmploymentIncome || ''}
                      onChange={(e) => handleInputChange('selfEmploymentIncome', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="rrsp" className="text-base font-semibold">
                        RRSP and FHSA deductions
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          Keep in mind RRSP and FHSA contributions are subject to annual contribution and deduction limits.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="rrsp"
                      type="number"
                      placeholder="$0"
                      value={inputs.rrspDeductions || ''}
                      onChange={(e) => handleInputChange('rrspDeductions', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="capitalGains" className="text-base font-semibold">
                        Capital gains
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          Half of this amount is included in income.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="capitalGains"
                      type="number"
                      placeholder="$0"
                      value={inputs.capitalGains || ''}
                      onChange={(e) => handleInputChange('capitalGains', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="eligibleDividends" className="text-base font-semibold">
                        Eligible dividends
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          In general, these are dividends received from public Canadian companies. Enter the actual amount of dividends received.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="eligibleDividends"
                      type="number"
                      placeholder="$0"
                      value={inputs.eligibleDividends || ''}
                      onChange={(e) => handleInputChange('eligibleDividends', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="ineligibleDividends" className="text-base font-semibold">
                        Ineligible dividends
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          In general, these are dividends received from private Canadian companies. Enter the actual amount of dividends received.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="ineligibleDividends"
                      type="number"
                      placeholder="$0"
                      value={inputs.ineligibleDividends || ''}
                      onChange={(e) => handleInputChange('ineligibleDividends', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="otherIncome" className="text-base font-semibold">
                        Other income
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          All other income (like rental income, interest, tips, EI, CPP, and OAS).
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="otherIncome"
                      type="number"
                      placeholder="$0"
                      value={inputs.otherIncome || ''}
                      onChange={(e) => handleInputChange('otherIncome', e.target.value)}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="incomesTaxPaid" className="text-base font-semibold">
                        Income taxes paid
                      </Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          For example, taxes deducted from your paycheque. Don't include CPP/EI contributions.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="incomesTaxPaid"
                      type="number"
                      placeholder="$0"
                      value={inputs.incomesTaxPaid || ''}
                      onChange={(e) => handleInputChange('incomesTaxPaid', e.target.value)}
                      className="text-lg"
                    />
                  </div>
                </div>

                {/* Reset Button */}
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full"
                >
                  Reset
                </Button>
              </div>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-1">
            <Card className="p-8 shadow-lg sticky top-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Results</h2>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total income</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {formatCurrency(results.totalIncome)}
                  </p>
                </div>

                <div className="border-t pt-6">
                  <p className="text-sm text-slate-600 mb-3">Total tax</p>
                  <p className="text-2xl font-bold text-slate-900 mb-4">
                    {formatCurrency(results.federalTax + results.provincialTax)}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Federal Tax</span>
                      <span className="font-semibold text-slate-900">
                        {formatCurrency(results.federalTax)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Provincial/Territorial Tax</span>
                      <span className="font-semibold text-slate-900">
                        {formatCurrency(results.provincialTax)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <p className="text-sm text-slate-600 mb-1">After-tax income</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {formatCurrency(results.afterTaxIncome)}
                  </p>
                </div>

                <div className="border-t pt-6 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Average tax rate</p>
                    <p className="text-xl font-bold text-slate-900">
                      {formatPercent(results.averageTaxRate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Marginal tax rate</p>
                    <p className="text-xl font-bold text-slate-900">
                      {formatPercent(results.marginalTaxRate)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-slate-600">
                  <strong>Note:</strong> These calculations are approximate and include the following non-refundable tax credits: the basic personal tax amount, CPP/QPP, QPIP, and EI premiums, and the Canada employment amount. Rates are current as of 2025.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
