import { useState } from 'react';
import ProgressBar from './components/ProgressBar';
import Step1Welcome from './components/steps/Step1Welcome';
import Step2TripDetails from './components/steps/Step2TripDetails';
import Step3Analysis from './components/steps/Step3Analysis';
import Step4Recommendations from './components/steps/Step4Recommendations';
import Step6Itinerary from './components/steps/Step6Itinerary';

function App() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        color: '',
        musicGenre: '',
        budget: 2000,
        duration: 7,
        travelMonth: 12,
        userVector: null,
        archetype: '',
        scoredLocations: [],
        taggedLocations: {}
    });

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 6));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 pb-12">
            <ProgressBar currentStep={currentStep} />

            <div className="container mx-auto py-8">
                {currentStep === 1 && (
                    <Step1Welcome
                        onNext={nextStep}
                        formData={formData}
                        setFormData={setFormData}
                    />
                )}

                {currentStep === 2 && (
                    <Step2TripDetails
                        onNext={nextStep}
                        onBack={prevStep}
                        formData={formData}
                        setFormData={setFormData}
                    />
                )}

                {currentStep === 3 && (
                    <Step3Analysis
                        onNext={nextStep}
                        formData={formData}
                        setFormData={setFormData}
                    />
                )}

                {currentStep === 4 && (
                    <Step4Recommendations
                        onNext={() => setCurrentStep(6)}
                        onBack={prevStep}
                        formData={formData}
                        setFormData={setFormData}
                    />
                )}

                {currentStep === 6 && (
                    <Step6Itinerary
                        onBack={prevStep}
                        formData={formData}
                    />
                )}
            </div>
        </div>
    );
}

export default App;