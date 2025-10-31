import React, { useEffect, useState, useCallback, useMemo } from "react";
// --- MOCKED COMPONENTS (Simplified Select for robustness) ---
const Card = ({ children, className = "" }) => <div className={`rounded-xl border bg-white shadow-lg ${className}`}>{children}</div>;
const CardHeader = ({ children, className = "" }) => <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>;
const CardTitle = ({ children, className = "" }) => <h3 className={`text-xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const CardDescription = ({ children, className = "" }) => <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>;
const CardContent = ({ children, className = "" }) => <div className={`p-6 pt-0 ${className}`}>{children}</div>;
const Button = ({ children, onClick, disabled, variant = "default", className = "" }) => {
  let classes = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-colors h-10 px-4 py-2 ";
  if (variant === "default") classes += "bg-slate-900 text-white hover:bg-slate-800";
  if (variant === "outline") classes += "border border-slate-200 bg-white hover:bg-slate-900 text-slate-900 hover:bg-slate-50 hover:text-white";
  if (variant === "secondary") classes += "bg-slate-100 text-slate-900 hover:bg-slate-200";
  if (variant === "ghost") classes += "bg-slate-900 text-white hover:bg-slate-800";
  if (variant === "destructive") classes += "bg-red-600 text-white hover:bg-red-500";
  return <button className={`${classes} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`} onClick={onClick} disabled={disabled}>{children}</button>;
};
const Input = ({ type = "text", value, onChange, placeholder = "", className = "" }) => <input type={type} value={value} onChange={onChange} placeholder={placeholder} className={`flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`} />;
const Textarea = ({ value, onChange, placeholder = "", className = "" }) => <textarea value={value} onChange={onChange} placeholder={placeholder} className={`flex min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`} />;
const Switch = ({ checked, onCheckedChange, className = "" }) => (
  <button
    role="switch"
    aria-checked={checked}
    onClick={() => onCheckedChange(!checked)}
    className={`peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'bg-slate-900' : 'bg-slate-200'} ${className}`}
  >
    <span className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
  </button>
);
const Badge = ({ children, variant = "default", className = "" }) => {
  let classes = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 ";
  if (variant === "secondary") classes += "border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200";
  return <div className={`${classes} ${className}`}>{children}</div>;
};

const Select = ({ value, onValueChange, options, placeholder = "Select..." }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = React.useRef(null);
  const dropdownRef = React.useRef(null); // Add ref for dropdown
  
  const selectedLabel = React.useMemo(() => {
    if (!value) return placeholder;
    const selectedOption = options.find(opt => opt.value === value);
    return selectedOption ? selectedOption.label : placeholder;
  }, [value, options, placeholder]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is outside BOTH trigger AND dropdown
      if (
        triggerRef.current && 
        !triggerRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full">
      <div ref={triggerRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-slate-950"
        >
          <span>{selectedLabel}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
        </button>
      </div>
      {isOpen && (
        <div 
          ref={dropdownRef} // Add ref here
          className="absolute z-10 mt-1 w-full rounded-md border border-slate-200 bg-white shadow-lg max-h-60 overflow-y-auto"
        >
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => {
                onValueChange(option.value);
                setIsOpen(false);
              }}
              className="relative flex w-full cursor-pointer select-none items-center py-1.5 pl-3 pr-2 text-sm outline-none focus:bg-slate-100 hover:bg-slate-100"
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Lucide icons (as inline SVGs for single file)
const LogIn = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>;
const Lock = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const FileText = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>;
const CheckCircle2 = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>;
const ChevronDown = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
const Plus = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
const Trash2 = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>;

// --- Constants and Utility Functions ---
const BRAND = { name: "Accountingbiz", portal: "Accountingbiz Tax Planning Portal", year: "2024" };
const STORAGE_KEY = "accountingbiz_tax_answers_v2";

const STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", 
  "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", 
  "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
].map(s => ({ value: s, label: s }));

const FILING_STATUSES = [
  { value: "single", label: "Single" },
  { value: "married_joint", label: "Married filing jointly" },
  { value: "married_separate", label: "Married filing separately" },
  { value: "hoh", label: "Head of household" }
];

const OWNERSHIP_OPTIONS = [
  { value: "own", label: "Own" },
  { value: "rent", label: "Rent" }
];

function pseudoEncrypt(str = "") {
  if (!str || typeof str !== 'string' || str.length < 4) return "";
  const s = str.replace(/[^\d]/g, ''); 
  if (s.length < 4) return "";
  const last4 = s.slice(-4);
  return `***-**-${last4}`;
}

// --- Custom Components ---

/** Renders a temporary notification message (replacement for alert()) */
function MessageToast({ message, type, onClose }) {
  if (!message) return null;

  let bgColor = "bg-slate-900";
  let Icon = CheckCircle2;
  if (type === 'error') {
    bgColor = "bg-red-600";
    Icon = Lock;
  }
  if (type === 'info') {
    bgColor = "bg-blue-600";
    Icon = LogIn;
  }

  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className={`fixed bottom-4 right-4 z-50 p-4 rounded-lg text-white shadow-xl flex items-center gap-3 ${bgColor}`}>
      <Icon className="h-5 w-5" />
      <span className="text-sm">{message}</span>
      <button onClick={onClose} className="ml-4 opacity-70 hover:opacity-100">&times;</button>
    </div>
  );
}

/** Renders a single input field based on its type */
function QuestionInput({ q, answers, setAnswer, isSpouseField = false }) {
  const answer = answers[q.id] ?? '';
  const isMarried = answers.are_you_married_;

  // Conditional rendering for spouse fields
  if (isSpouseField && !isMarried && q.id !== 'are_you_married_') {
    return null;
  }
  
  // Select options handling
  let selectOptions = [];
  if (q.type === 'select-state') selectOptions = STATES;
  if (q.type === 'select-filing') selectOptions = FILING_STATUSES;
  if (q.type === 'select-own-rent') selectOptions = OWNERSHIP_OPTIONS;

  return (
    <div key={q.id} className="space-y-1">
      <label className="block text-sm font-medium text-slate-700">{q.label}</label>
      {q.type === 'text' && <Input value={answer} onChange={(e) => setAnswer(q.id, e.target.value)} />}
      {q.type === 'textarea' && <Textarea value={answer} onChange={(e) => setAnswer(q.id, e.target.value)} />}
      {q.type === 'number' && <Input type="number" value={answer} onChange={(e) => setAnswer(q.id, e.target.value)} />}
      {q.type === 'date' && <Input type="date" value={answer} onChange={(e) => setAnswer(q.id, e.target.value)} />}
      {q.type === 'ssn' && (
        <div className="flex gap-2 items-center">
          <Input value={answer} placeholder="Enter SSN" onChange={(e) => setAnswer(q.id, e.target.value)} maxLength={11} />
          {/* <div className="text-sm text-muted-foreground">{answer ? pseudoEncrypt(answer) : 'Masked Preview'}</div> */}
        </div>
      )}
      {q.type === 'boolean' && (
        <div className="flex items-center gap-3">
          <Switch checked={!!answer} onCheckedChange={(v) => setAnswer(q.id, v)} />
          <div className="text-sm text-slate-900">{answer ? 'Yes' : 'No'}</div>
        </div>
      )}
      {(q.type === 'select-state' || q.type === 'select-filing' || q.type === 'select-own-rent') && (
        <Select 
          value={answer} 
          onValueChange={(v) => setAnswer(q.id, v)} 
          options={selectOptions}
          placeholder={`Select ${q.label.toLowerCase()}`}
        />
      )}
    </div>
  );
}

/** Component for managing a list of dependent children */
function DependentForm({ answers, setAnswers, setToast }) {
  const children = answers.dependents || [];
  const hasChildren = answers.do_you_have_any_children_;

  const DEPENDENT_FIELDS = [
    { id: "name", label: "Dependent's Name", type: "text" },
    { id: "dob", label: "Date of Birth", type: "date" },
    { id: "earning_capacity", label: `Earning Capacity (in ${BRAND.year})`, type: "number" },
    { id: "projected_income", label: "Projected Income (not from your business)", type: "number" },
    { id: "live_with_you", label: "Does this dependent live with you?", type: "boolean" },
    { id: "is_student", label: "Is this dependent child a college student?", type: "boolean" },
    { id: "tuition_paid", label: "Tuition paid annually", type: "number" },
  ];

  const updateChild = (index, field, value) => {
    setAnswers(s => {
      const newDependents = [...(s.dependents || [])];
      newDependents[index] = { ...newDependents[index], [field]: value };
      return { ...s, dependents: newDependents };
    });
  };

  const addChild = () => {
    const newId = `dep-${Date.now()}`;
    setAnswers(s => ({
      ...s,
      dependents: [...(s.dependents || []), { id: newId, name: `New Dependent ${children.length + 1}` }]
    }));
    setToast({ message: "New dependent added. Fill out their details.", type: 'info' });
  };

  const removeChild = (id) => {
    setAnswers(s => ({
      ...s,
      dependents: s.dependents.filter(d => d.id !== id)
    }));
    setToast({ message: "Dependent removed successfully.", type: 'info' });
  };

  if (!hasChildren) {
    return (
      <CardContent>
        <p className="text-sm text-muted-foreground">Please switch the "Do you have any children?" field to **Yes** above to enable this section.</p>
      </CardContent>
    );
  }

  return (
    <CardContent className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={addChild}><Plus className="h-4 w-4 mr-2" /> Add Dependent</Button>
      </div>

      {children.length === 0 ? (
        <div className="text-center py-6 border-2 border-dashed rounded-lg text-slate-500">
          <p>No dependents added yet. Click "Add Dependent" to begin.</p>
        </div>
      ) : (
        children.map((child, index) => (
          <Card key={child.id} className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between p-4 bg-slate-50 rounded-t-xl">
              <CardTitle className="text-base">{child.name || `Dependent #${index + 1}`}</CardTitle>
              <Button variant="destructive" size="sm" onClick={() => removeChild(child.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="p-4 pt-4 space-y-3">
              {DEPENDENT_FIELDS.map(field => (
                <div key={field.id} className="space-y-1">
                  <label className="block text-sm font-medium text-slate-700">{field.label}</label>
                  {field.type === 'text' && <Input value={child[field.id] || ''} onChange={(e) => updateChild(index, field.id, e.target.value)} />}
                  {field.type === 'date' && <Input type="date" value={child[field.id] || ''} onChange={(e) => updateChild(index, field.id, e.target.value)} />}
                  {field.type === 'number' && <Input type="number" value={child[field.id] || ''} onChange={(e) => updateChild(index, field.id, e.target.value)} />}
                  {field.type === 'boolean' && (
                    <div className="flex items-center gap-3">
                      <Switch checked={!!child[field.id]} onCheckedChange={(v) => updateChild(index, field.id, v)} />
                      <div className="text-sm text-slate-900">{child[field.id] ? 'Yes' : 'No'}</div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        ))
      )}
    </CardContent>
  );
}

// --- Full Template Data Structure (Updated from CSV snippet) ---

const TEMPLATE = [
  {
    "title": "PERSONAL & FILING STATUS",
    "questions": [
      // Primary Taxpayer
      { "id": "your_first_name", "label": "Your first name", "type": "text" },
      { "id": "your_last_name", "label": "Your last name", "type": "text" },
      { "id": "your_date_of_birth", "label": "Your date of birth", "type": "date" },
      { "id": "your_social_security_number", "label": "Your Social Security number", "type": "ssn" },
      { "id": "your_occupation", "label": "Your occupation", "type": "text" },
      { "id": "are_you_married_", "label": "Are you married?", "type": "boolean" },
      { "id": "what_is_your_current_filing_status_", "label": "What is your current filing status?", "type": "select-filing" },
      // Spouse (Conditional)
      { "id": "spouse_s_first_name", "label": "Spouse's first name", "type": "text", "is_spouse": true },
      { "id": "spouse_s_last_name", "label": "Spouse's last name", "type": "text", "is_spouse": true },
      { "id": "spouse_s_date_of_birth", "label": "Spouse's date of birth", "type": "date", "is_spouse": true },
      { "id": "spouse_s_social_security_number", "label": "Spouse's Social Security number", "type": "ssn", "is_spouse": true },
      { "id": "spouse_s_occupation", "label": "Spouse's occupation", "type": "text", "is_spouse": true },
    ]
  },
  {
    "title": "WAGES & INCOME ESTIMATES",
    "questions": [
      { "id": "wages_current_year_not_owned", "label": `Your total annual wages from businesses you do NOT directly own (Estimate ${BRAND.year})`, "type": "number" },
      { "id": "wages_next_year_not_owned", "label": `Your total annual wages from businesses you do NOT directly own (Projection ${parseInt(BRAND.year) + 1})`, "type": "number" },
      { "id": "spouse_wages_current_year_not_owned", "label": `Spouse's total annual wages from businesses you do NOT directly own (Estimate ${BRAND.year})`, "type": "number", "is_spouse": true },
      { "id": "spouse_wages_next_year_not_owned", "label": `Spouse's total annual wages from businesses you do NOT directly own (Projection ${parseInt(BRAND.year) + 1})`, "type": "number", "is_spouse": true },
      { "id": "other_income_notes", "label": "Notes on other income (Investments, Rental Income, etc.)", "type": "textarea" },
    ]
  },
  {
    "title": "DEPENDENT CHILDREN",
    "questions": [
      { "id": "do_you_have_any_children_", "label": "Do you have any children you plan to claim as dependents?", "type": "boolean" },
    ],
    "special_component": "DependentForm"
  },
  {
    "title": "PRIMARY RESIDENCE & EXPENSES",
    "questions": [
      { "id": "your_street_address", "label": "Your street address", "type": "text" },
      { "id": "your_city", "label": "Your city", "type": "text" },
      { "id": "your_state", "label": "Your state", "type": "select-state" },
      { "id": "your_zip_code", "label": "Your zip code", "type": "text" },
      { "id": "do_you_rent_or_own", "label": "Do you rent or own your home?", "type": "select-own-rent" },
      { "id": "annual_rent_cost", "label": "Annual rent cost (if renting)", "type": "number", "conditional": (a) => a.do_you_rent_or_own === 'rent' },
      { "id": "annual_mortgage_interest", "label": "Annual mortgage interest (if owning)", "type": "number", "conditional": (a) => a.do_you_rent_or_own === 'own' },
    ]
  },
  {
    "title": "HOME OFFICE DEDUCTIONS",
    "questions": [
      { "id": "plan_work_at_home", "label": "Do you plan to perform work-related tasks at home?", "type": "boolean" },
      { "id": "home_square_footage", "label": "Total home square footage", "type": "number", "conditional": (a) => !!a.plan_work_at_home },
      { "id": "home_office_square_footage", "label": "Dedicated home office square footage", "type": "number", "conditional": (a) => !!a.plan_work_at_home },
      { "id": "home_office_expenses_notes", "label": "Notes on utility/insurance expenses for home office", "type": "textarea" },
    ]
  },
  {
    "title": "BUSINESS CREDITS (WOTC)",
    "questions": [
      { "id": "wotc_group1", "label": "Total employees: Qualified Veteran (less than 1 year post-discharge)", "type": "number" },
      { "id": "wotc_group2", "label": "Total employees: Qualified Veteran (unemployed 4-6 months)", "type": "number" },
      { "id": "wotc_group3", "label": "Total employees: Qualified Veteran (unemployed 6+ months)", "type": "number" },
      { "id": "wotc_group4", "label": "Total employees: Qualified Veteran with disability (unemployed 6+ months)", "type": "number" },
      { "id": "wotc_group5", "label": "Total employees: Qualified Summer Youth Employee", "type": "number" },
      { "id": "wotc_group6", "label": "Total employees: Long-Term Family Assistance recipients", "type": "number" },
    ]
  },
  {
    "title": "INTERNATIONAL BUSINESS",
    "questions": [
      { "id": "export_net_profit", "label": `Expected net profit/loss in ${BRAND.year} from export property exclusively`, "type": "number" },
      { "id": "export_gross_revenue", "label": `Expected gross revenue in ${BRAND.year} from export property exclusively`, "type": "number" },
      { "id": "international_notes", "label": "Notes on international income/activities", "type": "textarea" },
    ]
  },
  {
    "title": "PLANNING NOTES & REVIEW",
    "questions": [
      { "id": "client_notes", "label": "Please provide any additional notes or questions for your tax preparer.", "type": "textarea" }
    ]
  }
];

// --- Main Application Component ---

export default function App() {
  const template = TEMPLATE;
  const [step, setStep] = useState(0);
  // const [answers, setAnswers] = useState(() => {
  //   try { 
  //     const stored = localStorage.getItem(STORAGE_KEY);
  //     return stored ? JSON.parse(stored) : {};
  //   } catch (e) { 
  //     console.error("Failed to load state from localStorage:", e);
  //     return {}; 
  //   }
  // });
  // Clear localStorage on every page load
  const [answers, setAnswers] = useState(() => {
  localStorage.removeItem(STORAGE_KEY);
  return {};
  });
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const currentSection = template[step];

  // Auto-save effect
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);

  // Toast management
  const handleToastClose = useCallback(() => setToast({ message: '', type: 'success' }), []);
  
  // Update state function
  const setAnswer = useCallback((id, value) => {
    // Convert empty string/null from number inputs back to 0 or null if appropriate, 
    // but for booleans, allow setting to true/false.
    let cleanValue = value;
    if (typeof value === 'string' && value.trim() === '') {
        const question = TEMPLATE.flatMap(t => t.questions).find(q => q.id === id);
        if (question && question.type === 'number') {
            cleanValue = 0;
        } else {
            cleanValue = '';
        }
    }

    setAnswers(s => ({ ...s, [id]: cleanValue }));
  }, []);
  
  // Update state function for complex structures (used by DependentForm)
  const setAnswersState = useCallback((setter) => {
      setAnswers(setter);
  }, []);

  // Navigation
  function goNext() {
    if (step < template.length - 1) setStep(s => s + 1);
    else setToast({ message: 'You reached the final section. Use the Review & Export card.', type: 'info' });
  }
  function goPrev() {
    if (step > 0) setStep(s => s - 1);
  }
  function goToStep(i) {
    if (i >= 0 && i < template.length) setStep(i);
  }

  function exportJSON() {
    const payload = {
      meta: { brand: BRAND.name, year: BRAND.year, createdAt: new Date().toISOString() },
      answers: answers
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `accountingbiz_tax_answers_${BRAND.year}_${new Date().toISOString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToast({ message: 'Tax plan exported successfully!', type: 'success' });
  }

  const filteredQuestions = useMemo(() => {
    return currentSection?.questions?.filter(q => {
      if (q.conditional) {
        return q.conditional(answers);
      }
      return true;
    }) || [];
  }, [currentSection, answers]);


  // Calculate completion percentage based on fields with values
  const totalFields = template.reduce((acc, s) => acc + (s.questions?.length || 0) + (s.special_component === 'DependentForm' ? 1 : 0), 0);

  const completedFields = useMemo(() => {
    let count = 0;
    // Count simple fields
    Object.keys(answers).forEach(key => {
      const val = answers[key];
      // Check if value is meaningful (not null/undefined/empty string, or is boolean true)
      if (val !== null && val !== undefined && (typeof val === 'boolean' ? val : (String(val).trim() !== ''))) {
        count++;
      }
    });
    // Add dynamic dependent count (if any are present)
    if (answers.dependents && answers.dependents.length > 0) {
        count += answers.dependents.length;
    }
    return count;
  }, [answers]);

  const completionPercentage = Math.min(100, Math.round((completedFields / (totalFields || 1)) * 100));


  return (
    // Explicitly adding text-slate-900 here to ensure all text is dark grey, even if other classes fail.
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <header className="flex items-center justify-between mb-6 border-b pb-4">
        <div className="flex items-center gap-4">
          <div className="text-3xl">💼</div>
          <div>
            <div className="font-bold text-2xl text-slate-900">{BRAND.portal}</div>
            <div className="text-sm text-slate-500">for {BRAND.name} — {BRAND.year}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary"><Lock className="mr-2 h-4 w-4" /> PII Safe (Demo)</Badge>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700 font-semibold">
            {completionPercentage}% Complete
          </Badge>
        </div>
      </header>

      {/* Progress Stepper */}
      <div className="mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b">
          {template.map((sec, i) => (
            <button key={i} onClick={() => goToStep(i)} className={`shrink-0 px-4 py-2 text-sm rounded-full transition-all duration-300 ${i === step ? 'bg-slate-900 text-white shadow-md font-semibold' : 'bg-white text-slate-700 hover:bg-slate-100 border'}`}>
              {i + 1}. {sec.title}
            </button>
          ))}
        </div>
      </div>

      <main className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2">
          <Card className="mb-4">
            <CardHeader>
              <CardTitle>{currentSection?.title}</CardTitle>
              <CardDescription>Step {step + 1} of {template.length}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Regular Questions */}
                {filteredQuestions.map((q) => (
                  <QuestionInput
                    key={q.id}
                    q={q}
                    answers={answers}
                    setAnswer={setAnswer}
                    isSpouseField={q.is_spouse}
                  />
                ))}

                {/* Special Components (e.g., Dependents) */}
                {currentSection?.special_component === "DependentForm" && (
                  <DependentForm
                    answers={answers}
                    setAnswers={setAnswersState}
                    setToast={setToast}
                  />
                )}

                <div className="flex justify-between pt-4 border-t mt-4">
                  <div><Button variant="ghost" onClick={goPrev} disabled={step === 0}>Previous Section</Button></div>
                  <div className="flex gap-2">
                    {step < template.length - 1 ? (
                      <Button onClick={goNext}>Next Section</Button>
                    ) : (
                      <Button onClick={() => setToast({ message: 'Ready to finalize! Use the Review & Export card.', type: 'info' })}>
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Finish Review
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <aside className="lg:col-span-1">
          <Card className="mb-4">
            <CardHeader><CardTitle>Review & Export</CardTitle></CardHeader>
            <CardContent>
              <div className="text-sm space-y-3">
                <div className="font-medium">Status: <span className="text-green-600 font-bold">{completionPercentage}% Complete</span></div>
                <p className="text-xs text-slate-500">All answers are saved locally in your browser. Export to JSON when you are ready to submit to your preparer.</p>
                <Button variant="default" onClick={exportJSON} className="w-full mt-3">
                  <FileText className="mr-2 h-4 w-4" /> Export Final JSON Data
                </Button>
                <Button variant="outline" onClick={() => {
                  const payload = { meta: { brand: BRAND.name }, answers };
                  // Note: document.execCommand('copy') is more reliable in iframes than navigator.clipboard.writeText
                  const el = document.createElement('textarea');
                  el.value = JSON.stringify(payload, null, 2);
                  document.body.appendChild(el);
                  el.select();
                  document.execCommand('copy');
                  document.body.removeChild(el);
                  setToast({ message: 'Copied JSON payload to clipboard.', type: 'success' });
                }} className="w-full">
                  Copy JSON to Clipboard
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>What's Next?</CardTitle></CardHeader>
            <CardContent>
              <ul className="text-sm list-disc pl-5 space-y-1 text-slate-700">
                <li>Once exported, share the **JSON file** with your Accountingbiz advisor.</li>
                <li>The data will be imported into our tax projection software.</li>
                <li>Reach out to us using the contact details provided in your welcome email if you have any questions about specific fields.</li>
              </ul>
            </CardContent>
          </Card>
        </aside>
      </main>

      <footer className="mt-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} {BRAND.name} — Client-Side Demo (v2)</footer>
      <MessageToast message={toast.message} type={toast.type} onClose={handleToastClose} />
    </div>
  );
}
