
import React, { useState, useEffect } from 'react';
import PricingCard from './PricingCard';
import FoundingMemberModal from './FoundingMemberModal';
import { FOUNDING_MEMBER_SPOTS_REMAINING } from '../constants';
import { Answers } from '../types';

const AnimatedScore: React.FC<{ score: number }> = ({ score }) => {
    const [displayScore, setDisplayScore] = useState(0);

    useEffect(() => {
        let animationFrameId: number;
        const duration = 1500; // Animation duration in ms
        const startTimestamp = performance.now();

        const step = (timestamp: number) => {
            const elapsedTime = timestamp - startTimestamp;
            const progress = Math.min(elapsedTime / duration, 1); // Value from 0 to 1
            
            setDisplayScore(Math.round(progress * score));

            // Continue the animation if not finished
            if (progress < 1) {
                animationFrameId = requestAnimationFrame(step);
            }
        };

        // Start the animation
        animationFrameId = requestAnimationFrame(step);

        // Cleanup function to cancel the animation frame
        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [score]);

    const getScoreColor = (s: number) => {
        if (s < 45) return 'text-error';
        if (s < 60) return 'text-warning';
        return 'text-success';
    };
    
    const circumference = 2 * Math.PI * 55; // 2 * pi * radius
    const strokeDashoffset = circumference - (displayScore / 100) * circumference;

    return (
        <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 120 120">
                <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r="55" cx="60" cy="60" />
                <circle
                    className={getScoreColor(score)}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="55"
                    cx="60"
                    cy="60"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.1s linear' }}
                />
            </svg>
            <div className={`absolute inset-0 flex flex-col items-center justify-center font-sora font-bold ${getScoreColor(score)}`}>
                 <span className="text-5xl">{displayScore}</span>
                 <span className="text-lg -mt-1">/ 100</span>
            </div>
        </div>
    );
};

interface ResultsPageProps {
    result: { score: number; answers: Answers };
    onRetake: () => void;
    onJoin: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ result, onRetake, onJoin }) => {
    const { score, answers } = result;
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (score >= 60) {
            const timer = setTimeout(() => {
                setIsModalOpen(true);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [score]);

    const handleClaimAndJoin = () => {
        console.log("User wants to join as Founding Member. Proceeding to account creation/login.");
        setIsModalOpen(false);
        onJoin();
    };
    
    const handleSelectAndJoin = (tier: string) => {
         console.log(`User selected ${tier}. Proceeding to account creation/login.`);
         onJoin();
    }

    if (score >= 60) {
        // SCENARIO A: ELIGIBLE
        const rating = score >= 90 ? 'A+ Rated' : score >= 75 ? 'A-Rated' : 'B-Rated';
        const title = score >= 75 ? 'Premier Restoration Professional' : 'Certified Restoration Professional';
        
        return (
            <div className="min-h-screen bg-gray-light font-inter p-4 md:p-8">
                <FoundingMemberModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onClaim={handleClaimAndJoin} />
                <div className="bg-gradient-to-br from-success to-green-700 text-white text-center py-12 px-4 rounded-t-2xl">
                    <div className="text-5xl mb-4">🎉</div>
                    <h1 className="font-sora text-4xl font-bold">Congratulations! You're Eligible for Certification</h1>
                    <p className="text-lg mt-2">Your Professional Credibility Index Score Qualifies You as a <span className="font-bold">{rating} {title}</span></p>
                </div>
                <div className="max-w-7xl mx-auto -mt-8">
                     <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-gray-border flex flex-col items-center">
                        <AnimatedScore score={score} />
                        <h2 className="font-sora text-2xl font-bold text-charcoal mt-6">Your Score Breakdown</h2>
                        <div className="w-full max-w-md mt-4 text-center">
                            {/* You would pass the actual breakdown here */}
                            <p className="text-gray">This score reflects your commitment to professional standards, customer satisfaction, and industry excellence.</p>
                        </div>
                    </div>
                </div>
                
                {/* Founding Member Banner */}
                <div className="max-w-5xl mx-auto my-12 p-8 bg-gradient-to-r from-gold-dark to-founding-gold rounded-2xl text-white shadow-2xl border-2 border-founding-gold">
                    <div className="text-center">
                        <h2 className="font-sora text-3xl font-bold mb-2">🚨 FOUNDING PARTNER OPPORTUNITY</h2>
                        <p className="text-lg text-gold-light mb-4">25 LIFETIME SPOTS ONLY</p>
                        <p className="mb-6">Lock in a lifetime rate of $199/mo. Get an exclusive Founding Partner seal, priority placement, and all Gold-tier features.</p>
                        <div className="flex items-center justify-center space-x-4 mb-6 text-xl font-bold">
                            <span>⏰ Offer Expires: December 31, 2025</span>
                            <span className="w-px h-6 bg-white/50"></span>
                            <span>🔒 Only {FOUNDING_MEMBER_SPOTS_REMAINING} spots remaining</span>
                        </div>
                        <button onClick={handleClaimAndJoin} 
                                className="bg-white text-charcoal font-bold text-lg py-3 px-10 rounded-lg shadow-lg hover:bg-gray-200 transition-transform transform hover:scale-105">
                            CLAIM YOUR FOUNDING PARTNER SPOT →
                        </button>
                    </div>
                </div>

                <h2 className="font-sora text-3xl font-bold text-charcoal text-center mb-8">Choose Your Membership Tier</h2>
                 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
                    <PricingCard 
                        tier="Bronze" 
                        price="$159" 
                        pricePeriod="/mo" 
                        features={['Verified Badge & Profile', 'SEO Backlink', 'Basic Directory Listing', 'Community Access']} 
                        onSelect={() => handleSelectAndJoin('Bronze')} 
                    />
                    <PricingCard 
                        tier="Silver" 
                        price="$229" 
                        pricePeriod="/mo" 
                        features={['Everything in Bronze', 'Featured Directory Placement', 'Enhanced Profile w/ Gallery', 'Yearly SEO Blog Post']} 
                        popular 
                        onSelect={() => handleSelectAndJoin('Silver')} 
                    />
                    <PricingCard 
                        tier="Gold" 
                        price="$497" 
                        pricePeriod="/mo" 
                        features={['Everything in Silver', 'Top Verified Experts Feature', 'Priority SEO Placement', 'Bi-annual Spotlight Article', '99-Steps Blueprint']} 
                        onSelect={() => handleSelectAndJoin('Gold')} 
                    />
                    <PricingCard 
                        tier="Founding Member" 
                        price="$229" 
                        pricePeriod="/mo" 
                        features={['Exclusive Founding Member Seal', 'Lifetime Price Lock ($199/mo)', 'All Gold Features +', 'Priority Support & SEO', '99-Steps Blueprint Included']} 
                        onSelect={handleClaimAndJoin} 
                        spotsRemaining={FOUNDING_MEMBER_SPOTS_REMAINING} 
                    />
                </div>
                 <div className="text-center mt-12">
                    <button onClick={onRetake} className="text-gray font-semibold hover:underline">Or, retake the assessment</button>
                </div>
            </div>
        );
    } else if (score >= 45) {
        // SCENARIO B: SO CLOSE
        return (
            <div className="min-h-screen bg-gray-light font-inter p-4 md:p-8">
                 <div className="bg-gradient-to-br from-warning to-amber-600 text-white text-center py-12 px-4 rounded-t-2xl">
                    <h1 className="font-sora text-4xl font-bold">You're Almost There!</h1>
                    <p className="text-lg mt-2">Your Current Score: <span className="font-bold">{score}/100</span>. You need {60 - score} more points to qualify.</p>
                </div>
                 <div className="max-w-4xl mx-auto -mt-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-border">
                    <h2 className="font-sora text-2xl font-bold text-charcoal mb-4">Your Fast-Track Plan</h2>
                    <p className="text-gray mb-6 text-lg">You're on the verge of qualifying. Here are the quickest ways to boost your score and become eligible for certification.</p>
                    
                    <div className="prose prose-lg max-w-none bg-gray-light p-6 rounded-xl border border-gray-border text-charcoal">
                        <h3>1. Boost Your Google Reviews (+5-10 pts)</h3>
                        <p>You currently have {answers.googleReviews} reviews. Reaching the next tier (e.g., 25+ or 50+ reviews) is a high-impact way to increase your score. Reach out to recent satisfied customers and ask for a review.</p>
                        
                        <h3>2. Get IICRC Certified (+5-15 pts)</h3>
                        <p>Industry certifications like those from IICRC for water, fire, or mold are highly valued. Each one you add significantly boosts your credibility and score.</p>
                        
                        <h3>3. Enhance Your Digital Presence (+3-5 pts)</h3>
                        <p>If you don't have one, creating a professional website or becoming active on social media can provide a quick point increase and improve your brand's maturity.</p>
                    </div>

                     <div className="mt-8 text-center">
                        <button onClick={onRetake} className="py-3 px-8 bg-gold text-charcoal font-bold text-lg rounded-lg shadow-lg hover:bg-gold-light transition-transform transform hover:scale-105">
                            I've made improvements, let me retake
                        </button>
                    </div>
                 </div>
            </div>
        );
    } else {
        // SCENARIO C: NOT READY
        return (
             <div className="min-h-screen bg-gray-light font-inter p-4 md:p-8">
                 <div className="bg-gradient-to-br from-gray-500 to-gray-700 text-white text-center py-12 px-4 rounded-t-2xl">
                    <h1 className="font-sora text-4xl font-bold">Let's Build Your Foundation First</h1>
                    <p className="text-lg mt-2">Current Score: <span className="font-bold">{score}/100</span>. Gap to eligibility: {60 - score} points.</p>
                </div>
                <div className="max-w-4xl mx-auto -mt-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-border">
                    <p className="text-center text-lg text-charcoal mb-6">We want you to succeed, but you'll need to strengthen a few core areas first.</p>
                    <h2 className="font-sora text-2xl font-bold text-charcoal mb-4">Priority Fixes (Required):</h2>
                    <div className="space-y-4">
                        <div className="bg-red-50 border-l-4 border-error p-4 rounded-r-lg">
                            <h3 className="font-bold text-error">Contractor License</h3>
                            <p className="text-charcoal">You must be actively licensed in your state.</p>
                        </div>
                        <div className="bg-red-50 border-l-4 border-error p-4 rounded-r-lg">
                            <h3 className="font-bold text-error">Insurance Coverage</h3>
                            <p className="text-charcoal">General liability insurance is required for certification.</p>
                        </div>
                        <div className="bg-red-50 border-l-4 border-error p-4 rounded-r-lg">
                            <h3 className="font-bold text-error">Customer Reviews</h3>
                            <p className="text-charcoal">Build your reputation with verified reviews to establish trust.</p>
                        </div>
                    </div>
                     <div className="mt-8 text-center bg-gray-light p-6 rounded-xl border border-gray-border">
                        <h3 className="font-sora text-xl font-bold text-charcoal">Your 90-Day Action Plan</h3>
                        <p className="text-gray mt-2 mb-4">We'll check back with you in 90 days to reassess for free. Enter your email to save your progress and get a detailed roadmap.</p>
                        <div className="flex justify-center">
                             <input type="email" placeholder="your@email.com" className="p-3 border border-gray-border rounded-l-lg w-full max-w-sm focus:ring-gold focus:border-gold"/>
                             <button className="bg-gold text-charcoal font-bold p-3 rounded-r-lg" 
                                     onClick={onJoin}>
                                Save My Progress
                              </button>
                        </div>
                    </div>
                     <div className="text-center mt-8">
                        <button onClick={onRetake} className="text-gray font-semibold hover:underline">Retake the assessment</button>
                    </div>
                </div>
            </div>
        );
    }
};

export default ResultsPage;
