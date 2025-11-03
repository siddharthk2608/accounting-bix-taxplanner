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
  const dropdownRef = React.useRef(null);
  
  const selectedLabel = React.useMemo(() => {
    if (!value) return placeholder;
    const selectedOption = options.find(opt => opt.value === value);
    return selectedOption ? selectedOption.label : placeholder;
  }, [value, options, placeholder]);

  useEffect(() => {
    const handleClickOutside = (event) => {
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
          ref={dropdownRef}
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
const Upload = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>;
const Loader = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="6"/><line x1="12" x2="12" y1="18" y2="22"/><line x1="4.93" x2="7.76" y1="4.93" y2="7.76"/><line x1="16.24" x2="19.07" y1="16.24" y2="19.07"/><line x1="2" x2="6" y1="12" y2="12"/><line x1="18" x2="22" y1="12" y2="12"/><line x1="4.93" x2="7.76" y1="19.07" y2="16.24"/><line x1="16.24" x2="19.07" y1="7.76" y2="4.93"/></svg>;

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

function MessageToast({ message, type, onClose }) {
  if (!message) return null;

  const color = type === 'error' ? 'bg-red-100 border-red-400 text-red-700' : 
                type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 
                'bg-blue-100 border-blue-400 text-blue-700';
  
  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={`${color} border px-4 py-3 rounded-lg shadow-lg max-w-md flex items-center gap-3`}>
        <span className="flex-1 text-sm">{message}</span>
        <button onClick={onClose} className="text-lg font-bold leading-none">&times;</button>
      </div>
    </div>
  );
}

function PDFUploadSection({ onUploadSuccess, setToast, isUploading, setIsUploading }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = React.useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
      setToast({ message: `Selected: ${file.name}`, type: 'success' });
    } else {
      setToast({ message: 'Please select a valid PDF file', type: 'error' });
      setSelectedFile(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setToast({ message: 'Please select a PDF file first', type: 'error' });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/process-tax-return', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.success && data.answers) {
        onUploadSuccess(data.answers);
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        throw new Error(data.message || 'Failed to extract data from PDF');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setToast({ 
        message: `Upload failed: ${error.message}`, 
        type: 'error' 
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="mb-4 bg-gradient-to-br from-blue-50 to-indigo-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Auto-Fill from PDF
        </CardTitle>
        <CardDescription>
          Upload your tax return PDF to automatically extract and fill the form
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="flex-1 text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-slate-900 file:text-white hover:file:bg-slate-800 cursor-pointer"
              disabled={isUploading}
            />
          </div>
          
          {selectedFile && (
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-slate-500" />
                <span className="text-sm font-medium">{selectedFile.name}</span>
                <span className="text-xs text-slate-500">
                  ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                </span>
              </div>
              <Button
                onClick={handleUpload}
                disabled={isUploading}
                className="ml-2"
              >
                {isUploading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload & Extract
                  </>
                )}
              </Button>
            </div>
          )}
          
          <p className="text-xs text-slate-500">
            💡 The form will be auto-filled with extracted data. You can modify any field afterwards.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function DependentInputRow({ dep, onUpdate, onRemove, index }) {
  return (
    <div className="p-4 border rounded-lg bg-slate-50 space-y-3">
      <div className="flex items-center justify-between">
        <label className="font-semibold text-sm text-slate-700">Dependent #{index + 1}</label>
        <button onClick={onRemove} className="text-red-600 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-600 mb-1">First Name</label>
          <Input value={dep.first_name || ""} onChange={(e) => onUpdate({ ...dep, first_name: e.target.value })} placeholder="First name" />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Last Name</label>
          <Input value={dep.last_name || ""} onChange={(e) => onUpdate({ ...dep, last_name: e.target.value })} placeholder="Last name" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Date of Birth</label>
          <Input type="date" value={dep.date_of_birth || ""} onChange={(e) => onUpdate({ ...dep, date_of_birth: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">SSN (Last 4)</label>
          <Input value={dep.ssn_last_four || ""} onChange={(e) => onUpdate({ ...dep, ssn_last_four: e.target.value })} placeholder="1234" maxLength="4" />
        </div>
      </div>
      <div>
        <label className="block text-xs text-slate-600 mb-1">Relationship</label>
        <Select
          value={dep.relationship || ""}
          onValueChange={(val) => onUpdate({ ...dep, relationship: val })}
          options={[
            { value: "child", label: "Child" },
            { value: "stepchild", label: "Stepchild" },
            { value: "sibling", label: "Sibling" },
            { value: "other", label: "Other" },
          ]}
          placeholder="Select relationship"
        />
      </div>
    </div>
  );
}

function DependentForm({ answers, setAnswers, setToast }) {
  const dependents = answers.dependents || [];

  const addDependent = () => {
    setAnswers((prev) => ({
      ...prev,
      dependents: [...(prev.dependents || []), { first_name: "", last_name: "", date_of_birth: "", ssn_last_four: "", relationship: "" }],
    }));
    setToast({ message: 'Added a new dependent row', type: 'info' });
  };

  const updateDependent = (idx, updated) => {
    const newDeps = [...dependents];
    newDeps[idx] = updated;
    setAnswers((prev) => ({ ...prev, dependents: newDeps }));
  };

  const removeDependent = (idx) => {
    const newDeps = dependents.filter((_, i) => i !== idx);
    setAnswers((prev) => ({ ...prev, dependents: newDeps }));
    setToast({ message: 'Removed dependent', type: 'success' });
  };

  return (
    <div className="space-y-4">
      {dependents.map((dep, i) => (
        <DependentInputRow key={i} dep={dep} index={i} onUpdate={(u) => updateDependent(i, u)} onRemove={() => removeDependent(i)} />
      ))}
      <Button variant="outline" onClick={addDependent} className="w-full">
        <Plus className="mr-2 h-4 w-4" /> Add Dependent
      </Button>
    </div>
  );
}

function QuestionInput({ q, answers, setAnswer, isSpouseField }) {
  const value = answers[q.id] ?? "";

  const renderInput = () => {
    if (q.type === "bool") {
      return (
        <div className="flex items-center space-x-3">
          <Switch checked={Boolean(value)} onCheckedChange={(c) => setAnswer(q.id, c)} />
          <span className="text-sm font-medium">{value ? "Yes" : "No"}</span>
        </div>
      );
    }
    if (q.type === "select") {
      return <Select value={value} onValueChange={(val) => setAnswer(q.id, val)} options={q.options || []} placeholder={q.placeholder || "Select..."} />;
    }
    if (q.type === "textarea") {
      return <Textarea value={value} onChange={(e) => setAnswer(q.id, e.target.value)} placeholder={q.placeholder || ""} />;
    }
    if (q.type === "date") {
      return <Input type="date" value={value} onChange={(e) => setAnswer(q.id, e.target.value)} placeholder={q.placeholder || ""} />;
    }
    if (q.type === "ssn") {
      const display = pseudoEncrypt(value);
      return (
        <div className="flex items-center gap-2">
          <Input type="text" value={value} onChange={(e) => setAnswer(q.id, e.target.value)} placeholder={q.placeholder || "XXX-XX-XXXX"} maxLength="11" />
          {display && <span className="text-xs text-slate-500 font-mono">{display}</span>}
        </div>
      );
    }
    return <Input type={q.type || "text"} value={value} onChange={(e) => setAnswer(q.id, e.target.value)} placeholder={q.placeholder || ""} />;
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        {q.label} {q.required && <span className="text-red-500">*</span>}
        {isSpouseField && <Badge variant="secondary" className="ml-2">Spouse</Badge>}
      </label>
      {q.help && <p className="text-xs text-slate-500">{q.help}</p>}
      {renderInput()}
    </div>
  );
}

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  // const [answers, setAnswersState] = useState(() => {
  //   try {
  //     const saved = localStorage.getItem(STORAGE_KEY);
  //     return saved ? JSON.parse(saved) : {};
  //   } catch {
  //     return {};
  //   }
  // });

  const [answers, setAnswersState] = useState(() => {
  // Remove localStorage loading - start with empty state
  return {};
  });

  const [step, setStep] = useState(0);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [isUploading, setIsUploading] = useState(false);

  const setAnswers = useCallback((updater) => {
    setAnswersState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      // localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setAnswer = useCallback((id, val) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  }, [setAnswers]);

  const handlePDFUploadSuccess = useCallback((extractedData) => {
    setAnswers((prev) => {
      const fieldMappings = {
        'are_you_married_': 'are_you_married',
        'wages_current_year_not_owned': 'wages_current_year',
        'wages_next_year_not_owned': 'wages_next_year',
        'do_you_have_any_children_': 'do_you_have_children',
        'plan_work_at_home': 'work_from_home',
      };

      const mappedData = {};
      let fieldsAutoFilled = 0;
      let totalFieldsProcessed = 0;
      
      Object.keys(extractedData).forEach(key => {
        const frontendKey = fieldMappings[key] || key;
        totalFieldsProcessed++;
        
        if (prev[frontendKey] === undefined || prev[frontendKey] === null || prev[frontendKey] === '') {
          mappedData[frontendKey] = extractedData[key];
          if (extractedData[key] !== null && extractedData[key] !== undefined && extractedData[key] !== '') {
            fieldsAutoFilled++;
          }
        }
      });

      console.log(`Auto-filled ${fieldsAutoFilled} fields from PDF (${totalFieldsProcessed} total fields processed)`);
      
      setTimeout(() => {
        setToast({ 
          message: ` Successfully auto-filled ${fieldsAutoFilled} fields from PDF. You can edit any field as needed.`, 
          type: 'success' 
        });
      }, 100);
      
      return { ...prev, ...mappedData };
    });
  }, [setAnswers]);

  const handleToastClose = useCallback(() => {
    setToast({ message: "", type: "" });
  }, []);

  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(() => setToast({ message: "", type: "" }), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const exportJSON = useCallback(() => {
    const payload = { meta: { brand: BRAND.name }, answers };
    const dataStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tax_return_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setToast({ message: 'JSON file downloaded successfully!', type: 'success' });
  }, [answers]);

  const goNext = useCallback(() => setStep((s) => Math.min(s + 1, template.length - 1)), []);
  const goPrev = useCallback(() => setStep((s) => Math.max(s - 1, 0)), []);
  const goToStep = useCallback((idx) => setStep(idx), []);

  const template = useMemo(() => [
    {
      title: "Personal Information",
      questions: [
        { id: "your_first_name", label: "Your First Name", type: "text", required: true, placeholder: "John" },
        { id: "your_last_name", label: "Your Last Name", type: "text", required: true, placeholder: "Doe" },
        { id: "your_date_of_birth", label: "Your Date of Birth", type: "date", required: true },
        { id: "your_social_security_number", label: "Your Social Security Number", type: "ssn", required: true, placeholder: "XXX-XX-XXXX", help: "Stored locally only. Will be masked for display." },
        { id: "your_occupation", label: "Your Occupation", type: "text", placeholder: "Software Engineer" },
      ],
    },
    {
      title: "Marital Status",
      questions: [
        { id: "are_you_married", label: "Are you married?", type: "bool", required: true },
        { id: "filing_status", label: "Filing Status", type: "select", options: FILING_STATUSES, show_if: () => answers.are_you_married, placeholder: "Select filing status" },
        { id: "spouse_first_name", label: "Spouse's First Name", type: "text", is_spouse: true, show_if: () => answers.are_you_married },
        { id: "spouse_last_name", label: "Spouse's Last Name", type: "text", is_spouse: true, show_if: () => answers.are_you_married },
        { id: "spouse_date_of_birth", label: "Spouse's Date of Birth", type: "date", is_spouse: true, show_if: () => answers.are_you_married },
        { id: "spouse_social_security_number", label: "Spouse's SSN", type: "ssn", is_spouse: true, show_if: () => answers.are_you_married, placeholder: "XXX-XX-XXXX" },
        { id: "spouse_occupation", label: "Spouse's Occupation", type: "text", is_spouse: true, show_if: () => answers.are_you_married },
      ],
    },
    {
      title: "Address",
      questions: [
        { id: "your_street_address", label: "Street Address", type: "text", required: true, placeholder: "123 Main St, Apt 4B" },
        { id: "your_city", label: "City", type: "text", required: true, placeholder: "New York" },
        { id: "your_state", label: "State", type: "select", options: STATES, required: true, placeholder: "Select state" },
        { id: "your_zip_code", label: "ZIP Code", type: "text", required: true, placeholder: "10001" },
      ],
    },
    {
      title: "Income (W-2 Wages)",
      questions: [
        { id: "wages_current_year", label: "Your W-2 Wages (Current Year)", type: "number", placeholder: "50000", help: "Enter total wages from your W-2 for the current year." },
        { id: "wages_next_year", label: "Your Expected W-2 Wages (Next Year)", type: "number", placeholder: "55000", help: "Optional: Estimate for planning purposes." },
        { id: "spouse_wages_current_year", label: "Spouse's W-2 Wages (Current Year)", type: "number", is_spouse: true, show_if: () => answers.are_you_married, placeholder: "45000" },
        { id: "spouse_wages_next_year", label: "Spouse's Expected W-2 Wages (Next Year)", type: "number", is_spouse: true, show_if: () => answers.are_you_married, placeholder: "47000" },
      ],
    },
    {
      title: "Dependents",
      questions: [
        { id: "do_you_have_children", label: "Do you have any children or dependents?", type: "bool" },
      ],
      special_component: "DependentForm",
    },
    {
      title: "Home Office",
      questions: [
        { id: "work_from_home", label: "Do you plan to work from home regularly?", type: "bool" },
        { id: "home_ownership", label: "Do you own or rent your home?", type: "select", options: OWNERSHIP_OPTIONS, show_if: () => answers.work_from_home, placeholder: "Select ownership" },
        { id: "home_square_footage", label: "Total Home Square Footage", type: "number", show_if: () => answers.work_from_home, placeholder: "2000" },
        { id: "home_office_square_footage", label: "Home Office Square Footage", type: "number", show_if: () => answers.work_from_home, placeholder: "200", help: "The area exclusively used for business." },
      ],
    },
    {
      title: "Business Income",
      questions: [
        { id: "export_net_profit", label: "Export Net Profit", type: "number", placeholder: "0", help: "Net profit from export activities" },
        { id: "export_gross_revenue", label: "Export Gross Revenue", type: "number", placeholder: "0", help: "Gross revenue from export activities" },
      ],
    },
    {
      title: "Work Opportunity Tax Credit (WOTC)",
      questions: [
        { id: "wotc_group1", label: "Total employees: Qualified Veteran (less than 1 year post-discharge)", type: "number", placeholder: "0" },
        { id: "wotc_group2", label: "Total employees: Qualified Veteran (unemployed 4-6 months)", type: "number", placeholder: "0" },
        { id: "wotc_group3", label: "Total employees: Qualified Veteran (unemployed 6+ months)", type: "number", placeholder: "0" },
        { id: "wotc_group4", label: "Total employees: Qualified Veteran with disability (unemployed 6+ months)", type: "number", placeholder: "0" },
        { id: "wotc_group5", label: "Total employees: Qualified Summer Youth Employee", type: "number", placeholder: "0" },
        { id: "wotc_group6", label: "Total employees: Long-Term Family Assistance recipients", type: "number", placeholder: "0" },
      ],
    },
    {
      title: "Additional Notes",
      questions: [
        { id: "other_income_notes", label: "Other Income Notes", type: "textarea", placeholder: "Describe any additional income sources (rental, freelance, investments, etc.)" },
        { id: "home_office_expenses_notes", label: "Home Office Expenses Notes", type: "textarea", placeholder: "Describe any home office expenses you want to discuss." },
        { id: "international_notes", label: "International Tax Notes", type: "textarea", placeholder: "Any foreign income, accounts, or residency matters?" },
        { id: "client_notes", label: "General Notes / Questions", type: "textarea", placeholder: "Anything else you'd like your tax advisor to know?" },
      ],
    },
  ], [answers]);

  const currentSection = template[step];

  const filteredQuestions = useMemo(() => {
    if (!currentSection?.questions) return [];
    return currentSection.questions.filter((q) => !q.show_if || q.show_if());
  }, [currentSection, answers]);

  const totalFields = useMemo(() => {
    let count = 0;
    template.forEach((sec) => {
      if (sec.questions) {
        sec.questions.forEach((q) => {
          if (!q.show_if || q.show_if()) {
            count++;
          }
        });
      }
      if (sec.special_component === "DependentForm" && answers.dependents && answers.dependents.length > 0) {
        count += answers.dependents.length * 5;
      }
    });
    return count;
  }, [template, answers]);

  const completedFields = useMemo(() => {
    let count = 0;
    Object.keys(answers).forEach(key => {
      const val = answers[key];
      if (val !== null && val !== undefined && (typeof val === 'boolean' ? val : (String(val).trim() !== ''))) {
        count++;
      }
    });
    if (answers.dependents && answers.dependents.length > 0) {
        count += answers.dependents.length;
    }
    return count;
  }, [answers]);

  const completionPercentage = Math.min(100, Math.round((completedFields / (totalFields || 1)) * 100));

  return (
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
          {step === 0 && (
            <PDFUploadSection 
              onUploadSuccess={handlePDFUploadSuccess}
              setToast={setToast}
              isUploading={isUploading}
              setIsUploading={setIsUploading}
            />
          )}

          <Card className="mb-4">
            <CardHeader>
              <CardTitle>{currentSection?.title}</CardTitle>
              <CardDescription>Step {step + 1} of {template.length}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {filteredQuestions.map((q) => (
                  <QuestionInput
                    key={q.id}
                    q={q}
                    answers={answers}
                    setAnswer={setAnswer}
                    isSpouseField={q.is_spouse}
                  />
                ))}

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