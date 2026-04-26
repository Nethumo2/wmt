import React from 'react';

const ProgressBar = ({ currentStep }) => {
    const steps = [
        { number: 1, title: 'Preferences' },
        { number: 2, title: 'Trip Details' },
        { number: 3, title: 'Analysis' },
        { number: 4, title: 'Locations' },
        { number: 5, title: 'Refine' },
        { number: 6, title: 'Itinerary' },
    ];

    return (
        <div className="w-full py-6 bg-white shadow-sm">
            <div className="flex items-center justify-between max-w-5xl mx-auto px-4">
                {steps.map((step, index) => (
                    <React.Fragment key={step.number}>
                        <div className="flex flex-col items-center">
                            <div
                                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                                    currentStep >= step.number
                                        ? 'bg-blue-600 text-white shadow-lg scale-110'
                                        : 'bg-gray-200 text-gray-500'
                                }`}
                            >
                                {currentStep > step.number ? '✓' : step.number}
                            </div>
                            <span
                                className={`text-xs mt-2 font-medium ${
                                    currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'
                                }`}
                            >
                {step.title}
              </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`flex-1 h-1 mx-2 transition-all ${
                                    currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200'
                                }`}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default ProgressBar;