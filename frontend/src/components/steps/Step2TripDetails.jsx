import React, { useState } from 'react';

const Step2TripDetails = ({ onNext, onBack, formData, setFormData }) => {
    const [budget, setBudget] = useState(formData.budget || 2000);
    const [duration, setDuration] = useState(formData.duration || 7);
    const [month, setMonth] = useState(formData.travelMonth || 12);

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormData({ ...formData, budget, duration, travelMonth: month });
        onNext();
    };

    return (
        <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                    Plan Your Trip Details
                </h2>
                <p className="text-lg text-gray-600">
                    Help us create the perfect itinerary for your adventure
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Budget */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <label className="block text-xl font-bold text-gray-800 mb-4">
                        What's your budget? (USD)
                    </label>
                    <div className="flex items-center gap-6">
                        <input
                            type="range"
                            min="500"
                            max="5000"
                            step="100"
                            value={budget}
                            onChange={(e) => setBudget(parseInt(e.target.value))}
                            className="flex-1 h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            style={{
                                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${((budget - 500) / 4500) * 100}%, #e5e7eb ${((budget - 500) / 4500) * 100}%, #e5e7eb 100%)`
                            }}
                        />
                        <div className="text-3xl font-bold text-blue-600 min-w-[140px] text-right">
                            ${budget.toLocaleString()}
                        </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>$500</span>
                        <span>$5,000</span>
                    </div>
                </div>

                {/* Duration */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <label className="block text-xl font-bold text-gray-800 mb-4">
                        How many days will you travel?
                    </label>
                    <div className="flex items-center gap-6">
                        <input
                            type="range"
                            min="3"
                            max="21"
                            value={duration}
                            onChange={(e) => setDuration(parseInt(e.target.value))}
                            className="flex-1 h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            style={{
                                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${((duration - 3) / 18) * 100}%, #e5e7eb ${((duration - 3) / 18) * 100}%, #e5e7eb 100%)`
                            }}
                        />
                        <div className="text-3xl font-bold text-blue-600 min-w-[120px] text-right">
                            {duration} days
                        </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>3 days</span>
                        <span>21 days</span>
                    </div>
                </div>

                {/* Travel Month */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <label className="block text-xl font-bold text-gray-800 mb-4">
                        When are you planning to visit?
                    </label>
                    <select
                        value={month}
                        onChange={(e) => setMonth(parseInt(e.target.value))}
                        className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none"
                    >
                        {months.map((m, index) => (
                            <option key={m} value={index + 1}>
                                {m}
                            </option>
                        ))}
                    </select>
                    <p className="text-sm text-gray-500 mt-2">
                        {month >= 11 || month <= 4
                            ? '🌊 Best for West & South Coast beaches'
                            : '🌴 Best for East Coast beaches'}
                    </p>
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={onBack}
                        className="flex-1 px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-bold text-lg hover:bg-gray-50 transition-all"
                    >
                        ← Back
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-8 py-4 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 shadow-xl transition-all hover:scale-105"
                    >
                        Analyze My Preferences →
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Step2TripDetails;