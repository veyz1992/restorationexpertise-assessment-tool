
import React, { useState, useMemo, useCallback } from 'react';
import { Answers, ScoreBreakdown } from '../types';
import { ASSESSMENT_STEPS, MAX_SCORES, INITIAL_ANSWERS } from '../constants';

const calculateScore = (answers: Answers): ScoreBreakdown => {
    const scores = {
      operational: 0,
      licensing: 0,
      feedback: 0,
      certifications: 0,
      digital: 0,
    };
  
    // Operational & Professional Standards
    if (answers.hasLicense) scores.operational += 10;
    if (answers.hasLiabilityInsurance) scores.operational += 5;
    if (answers.hasWorkersComp) scores.operational += 5;
  
    // Licensing & Compliance
    scores.licensing = Math.min(MAX_SCORES.licensing, answers.yearsLicensed);
  
    // Customer Feedback & Online Authority
    const ratingPoints = (answers.googleRating - 4.0) * 10 * (15 / 10); // Scale 4.0-5.0 to 0-15
    let reviewPoints = 0;
    if (answers.googleReviews > 50) reviewPoints = 15;
    else if (answers.googleReviews > 25) reviewPoints = 10;
    else if (answers.googleReviews > 10) reviewPoints = 5;
    else if (answers.googleReviews > 0) reviewPoints = 2;
    scores.feedback = Math.min(MAX_SCORES.feedback, Math.round(ratingPoints + reviewPoints));
    
    // Industry Certifications & Training
    if (answers.certifications.water) scores.certifications += 5;
    if (answers.certifications.fire) scores.certifications += 5;
    if (answers.certifications.mold) scores.certifications += 5;
    if (answers.certifications.other) scores.certifications += 5; // Bonus
    scores.certifications = Math.min(MAX_SCORES.certifications, scores.certifications);

    // Digital & Brand Maturity
    if (answers.hasWebsite) scores.digital += 5;
    if (answers.activeSocialMedia) scores.digital += 3;
    if (answers.brandedVehicles) scores.digital += 4;
    if (answers.emergencyLine) scores.digital += 3;
  
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
  
    return { ...scores, total };
};

const ScoreWidget: React.FC<{ score: number }> = ({ score }) => {
    const getScoreColor = (s: number) => {
        if (s < 45) return 'bg-error';
        if (s < 60) return 'bg-warning';
        if (s < 75) return 'bg-gold';
        return 'bg-success';
    };

    return (
        <div className="sticky top-0 md:top-8 md:w-64 md:ml-8 lg:ml-16 z-10 p-4 bg-white rounded-xl shadow-lg border border-gray-border">
            <h3 className="font-sora text-charcoal text-lg font-bold text-center mb-2">Your Score</h3>
            <div className="flex justify-center items-center mb-4">
                <span className="font-sora text-6xl font-bold text-charcoal">{score}</span>
                <span className="text-2xl text-gray-500 mt-4">/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                    className={`h-4 rounded-full transition-all duration-500 ${getScoreColor(score)}`} 
                    style={{ width: `${score}%` }}
                ></div>
            </div>
            <p className="text-center text-sm text-gray mt-2">Updating in real-time...</p>
        </div>
    );
};

interface CheckboxProps {
    label: string;
    points: number;
    checked: boolean;
    onChange: (checked: boolean) => void;
}

const PointCheckbox: React.FC<CheckboxProps> = ({ label, points, checked, onChange }) => (
    <label className="flex items-center justify-between w-full p-4 border border-gray-border rounded-lg cursor-pointer hover:border-gold-dark transition-colors duration-200">
        <span className="font-semibold text-charcoal">{label}</span>
        <div className="flex items-center space-x-4">
            <span className="font-sora font-bold text-gold text-lg">+{points} pts</span>
            <div className="relative">
                <input 
                    type="checkbox" 
                    checked={checked} 
                    onChange={e => onChange(e.target.checked)} 
                    className="sr-only" 
                />
                <div className={`w-12 h-6 rounded-full transition-colors duration-200 ${checked ? 'bg-gold' : 'bg-gray-200'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`} style={{top: '2px', position: 'relative'}}></div>
                </div>
            </div>
        </div>
    </label>
);


const AssessmentTool: React.FC<{ onComplete: (result: { score: number, answers: Answers }) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS);

  const scoreData = useMemo(() => calculateScore(answers), [answers]);
  const totalScore = scoreData.total;

  const handleNext = () => {
    if (step < ASSESSMENT_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onComplete({ score: totalScore, answers });
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const updateAnswer = <K extends keyof Answers,>(key: K, value: Answers[K]) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const updateNestedAnswer = <K extends keyof Answers, NK extends keyof Answers[K], >(key: K, nestedKey: NK, value: Answers[K][NK]) => {
      setAnswers(prev => ({
          ...prev,
          [key]: {
              ...prev[key],
              [nestedKey]: value
          }
      }));
  };

  const renderStep = () => {
    switch (step) {
        case 0: // Business Basics
            return (
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray">Business Name</label>
                        <input type="text" value={answers.businessName} onChange={e => updateAnswer('businessName', e.target.value)} className="mt-1 block w-full p-3 border border-gray-border rounded-lg shadow-sm focus:ring-gold focus:border-gold"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray">What city do you primarily serve?</label>
                        <input type="text" value={answers.city} onChange={e => updateAnswer('city', e.target.value)} className="mt-1 block w-full p-3 border border-gray-border rounded-lg shadow-sm focus:ring-gold focus:border-gold"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray">How long have you been in business?</label>
                        <select value={answers.yearsInBusiness} onChange={e => updateAnswer('yearsInBusiness', parseInt(e.target.value))} className="mt-1 block w-full p-3 border border-gray-border rounded-lg shadow-sm focus:ring-gold focus:border-gold">
                            {[1,2,3,4,5,10,15,20].map(y => <option key={y} value={y}>{y}{y === 20 ? '+' : ''} years</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray">Briefly describe your business (optional)</label>
                        <textarea 
                            value={answers.businessDescription} 
                            onChange={e => updateAnswer('businessDescription', e.target.value)} 
                            rows={3}
                            className="mt-1 block w-full p-3 border border-gray-border rounded-lg shadow-sm focus:ring-gold focus:border-gold"
                            placeholder="E.g., We are a family-owned restoration company specializing in 24/7 water and fire damage cleanup..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray">What services do you offer?</label>
                        <div className="mt-2 grid grid-cols-2 gap-4">
                            {/* FIX: Cast Object.keys to correctly type the 'service' variable, preventing a TypeScript error. */}
                            {(Object.keys(answers.services) as Array<keyof Answers['services']>).map(service => (
                                <label key={service} className="flex items-center space-x-2">
                                    <input type="checkbox" checked={answers.services[service]} onChange={e => updateNestedAnswer('services', service, e.target.checked)} className="h-5 w-5 rounded border-gray-300 text-gold focus:ring-gold"/>
                                    <span className="capitalize">{service}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            );
        case 1: // Operational & Professional Standards
            return (
                <div className="space-y-4">
                    <PointCheckbox label="Active contractor license?" points={10} checked={answers.hasLicense} onChange={c => updateAnswer('hasLicense', c)} />
                    <PointCheckbox label="General liability insurance $1M+?" points={5} checked={answers.hasLiabilityInsurance} onChange={c => updateAnswer('hasLiabilityInsurance', c)} />
                    <PointCheckbox label="Workers' comp insurance?" points={5} checked={answers.hasWorkersComp} onChange={c => updateAnswer('hasWorkersComp', c)} />
                </div>
            );
        case 2: // Licensing & Compliance
            return (
                <div>
                    <label className="block text-sm font-medium text-gray mb-2">How many years have you been licensed?</label>
                    <input type="range" min="0" max="20" value={answers.yearsLicensed} onChange={e => updateAnswer('yearsLicensed', parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold"/>
                    <div className="text-center font-sora font-bold text-2xl text-charcoal mt-2">{answers.yearsLicensed} years</div>
                </div>
            );
        case 3: // Customer Feedback & Online Authority
            return (
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray">What's your Google Business Profile rating?</label>
                        <select value={answers.googleRating} onChange={e => updateAnswer('googleRating', parseFloat(e.target.value))} className="mt-1 block w-full p-3 border border-gray-border rounded-lg shadow-sm focus:ring-gold focus:border-gold">
                            {Array.from({length: 11}, (_, i) => 4.0 + i * 0.1).map(r => <option key={r} value={r.toFixed(1)}>{r.toFixed(1)} stars</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray">How many Google reviews do you have?</label>
                        <input type="number" value={answers.googleReviews} onChange={e => updateAnswer('googleReviews', parseInt(e.target.value) || 0)} className="mt-1 block w-full p-3 border border-gray-border rounded-lg shadow-sm focus:ring-gold focus:border-gold"/>
                    </div>
                </div>
            );
        case 4: // Industry Certifications & Training
            return (
                <div className="space-y-4">
                    <PointCheckbox label="IICRC: Water Damage Restoration" points={5} checked={answers.certifications.water} onChange={c => updateNestedAnswer('certifications', 'water', c)} />
                    <PointCheckbox label="IICRC: Fire & Smoke Restoration" points={5} checked={answers.certifications.fire} onChange={c => updateNestedAnswer('certifications', 'fire', c)} />
                    <PointCheckbox label="IICRC: Mold Remediation" points={5} checked={answers.certifications.mold} onChange={c => updateNestedAnswer('certifications', 'mold', c)} />
                    <PointCheckbox label="Other industry certifications" points={5} checked={answers.certifications.other} onChange={c => updateNestedAnswer('certifications', 'other', c)} />
                </div>
            );
        case 5: // Digital & Brand Maturity
            return (
                <div className="space-y-4">
                    <PointCheckbox label="Professional website with your own domain?" points={5} checked={answers.hasWebsite} onChange={c => updateAnswer('hasWebsite', c)} />
                    <PointCheckbox label="Active on social media?" points={3} checked={answers.activeSocialMedia} onChange={c => updateAnswer('activeSocialMedia', c)} />
                    <PointCheckbox label="Branded vehicles/uniforms?" points={4} checked={answers.brandedVehicles} onChange={c => updateAnswer('brandedVehicles', c)} />
                    <PointCheckbox label="24/7 emergency phone line?" points={3} checked={answers.emergencyLine} onChange={c => updateAnswer('emergencyLine', c)} />
                </div>
            );
        default:
            return null;
    }
  };

  return (
    <div className="font-inter bg-gray-light min-h-screen p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
            <div className="mb-8 text-center">
                 <h1 className="font-sora text-3xl md:text-4xl font-bold text-charcoal">Credibility Assessment</h1>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between mb-2">
                    {ASSESSMENT_STEPS.map((s, i) => (
                        <div key={s} className="text-center w-1/6">
                             <div className={`text-xs md:text-sm font-semibold ${step >= i ? 'text-gold-dark' : 'text-gray-400'}`}>{s}</div>
                        </div>
                    ))}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-gold h-2.5 rounded-full transition-all duration-300" style={{ width: `${((step + 1) / ASSESSMENT_STEPS.length) * 100}%` }}></div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row">
                <div className="w-full md:flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-border">
                    <h2 className="font-sora text-2xl font-bold text-charcoal mb-1">Step {step + 1}: {ASSESSMENT_STEPS[step]}</h2>
                    <p className="text-gray mb-6">Complete this section to see your score update.</p>
                    <div className="mt-8">
                        {renderStep()}
                    </div>
                </div>
                <div className="mt-6 md:mt-0 md:w-64">
                    <ScoreWidget score={totalScore} />
                </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex justify-between items-center">
                 <button 
                    onClick={handleBack} 
                    disabled={step === 0}
                    className="py-3 px-6 bg-white text-charcoal font-semibold rounded-lg shadow-md border border-gray-border hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Back
                </button>
                <button 
                    onClick={handleNext}
                    className="py-3 px-8 bg-gold text-charcoal font-bold text-lg rounded-lg shadow-lg hover:bg-gold-light transition-transform transform hover:scale-105"
                >
                    {step === ASSESSMENT_STEPS.length - 1 ? 'Finish & See Results' : 'Continue'}
                </button>
            </div>
        </div>
    </div>
  );
};

export default AssessmentTool;