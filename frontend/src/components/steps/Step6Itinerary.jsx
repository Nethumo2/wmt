import React, { useEffect, useState } from 'react';
import { generateItinerary } from '../../services/api';

const Step6Itinerary = ({ onBack, formData }) => {
    const [loading, setLoading] = useState(true);
    const [itinerary, setItinerary] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchItinerary = async () => {
            try {
                const result = await generateItinerary({
                    archetype: formData.archetype,
                    user_vector: formData.userVector,
                    scored_locations: formData.scoredLocations,
                    budget: formData.budget,
                    duration: formData.duration,
                    travel_month: formData.travelMonth
                });

                setItinerary(result);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchItinerary();
    }, []);

    if (loading) {
        return (
            <div className="max-w-2xl mx-auto text-center px-4">
                <div className="bg-white rounded-2xl shadow-xl p-12">
                    <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                        Creating your perfect itinerary...
                    </h3>
                    <p className="text-gray-600">
                        Our AI is optimizing routes and planning your journey
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto px-4">
                <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-8 text-center">
                    <h3 className="text-2xl font-bold text-red-800 mb-4">
                        Oops! Something went wrong
                    </h3>
                    <p className="text-red-700 mb-6">{error}</p>
                    <p className="text-sm text-red-600 mb-6">
                        Make sure your backend API is running on http://localhost:8000
                    </p>
                    <button
                        onClick={onBack}
                        className="px-8 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700"
                    >
                        ← Go Back
                    </button>
                </div>
            </div>
        );
    }

    const regionColors = {
        'Cultural Triangle': 'bg-red-100 text-red-800 border-red-300',
        'Hill Country': 'bg-green-100 text-green-800 border-green-300',
        'South Coast': 'bg-blue-100 text-blue-800 border-blue-300',
        'East Coast': 'bg-purple-100 text-purple-800 border-purple-300',
        'Southeast': 'bg-orange-100 text-orange-800 border-orange-300',
        'Western Province': 'bg-gray-100 text-gray-800 border-gray-300'
    };

    const tierIcons = {
        'luxury': '⭐⭐⭐',
        'mid-range': '⭐⭐',
        'budget': '⭐'
    };

    return (
        <div className="max-w-6xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-5xl font-bold text-gray-800 mb-4">
                    🇱🇰 Your Sri Lanka Adventure
                </h1>
                <p className="text-xl text-gray-600">
                    Personalized {formData.duration}-day itinerary for the {formData.archetype}
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-3xl font-bold text-green-600">
                        ${itinerary.total_cost.toFixed(0)}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Total Cost</div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600">
                        {itinerary.budget_utilization}%
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Budget Used</div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-3xl font-bold text-purple-600">
                        {itinerary.total_distance_km} km
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Total Travel</div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-3xl font-bold text-orange-600">
                        {itinerary.itinerary.length}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Days Planned</div>
                </div>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                    📅 Day-by-Day Itinerary
                </h2>

                <div className="space-y-6">
                    {itinerary.itinerary.map((day) => (
                        <div
                            key={day.day}
                            className="border-l-4 border-blue-500 pl-6 py-4 hover:bg-gray-50 transition-all rounded-r-lg"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-2xl font-bold text-gray-800">
                                            Day {day.day}: {day.location}
                                        </h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${regionColors[day.region] || 'bg-gray-100'}`}>
                      {day.region}
                    </span>
                                    </div>

                                    <p className="text-gray-600 mb-3">
                                        {day.description}
                                    </p>

                                    <div className="flex flex-wrap gap-4 text-sm mb-3">
                    <span className="flex items-center gap-1 text-gray-700">
                      🏨 <strong>{day.accommodation_tier}</strong> {tierIcons[day.accommodation_tier]}
                    </span>
                                        <span className="flex items-center gap-1 text-gray-700">
                      🎯 Match: <strong>{(day.match_score * 100).toFixed(0)}%</strong>
                    </span>
                                        <span className="flex items-center gap-1 text-gray-700">
                      📍 {day.coordinates.lat.toFixed(2)}°, {day.coordinates.lng.toFixed(2)}°
                    </span>
                                    </div>

                                    <div className="mb-2">
                                        <p className="text-sm font-semibold text-gray-700 mb-1">Activities:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {day.activities.map((activity, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                                                >
                          {activity}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right ml-4">
                                    <div className="text-3xl font-bold text-green-600">
                                        ${day.estimated_cost.toFixed(0)}
                                    </div>
                                    <div className="text-xs text-gray-500">per day</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={onBack}
                    className="flex-1 px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-bold text-lg hover:bg-gray-50 transition-all"
                >
                    ← Modify Plan
                </button>
                <button
                    onClick={() => window.print()}
                    className="flex-1 px-8 py-4 rounded-full bg-green-600 text-white font-bold text-lg hover:bg-green-700 shadow-xl transition-all hover:scale-105"
                >
                    🖨️ Print Itinerary
                </button>
                <button
                    onClick={() => alert('Download feature coming soon!')}
                    className="flex-1 px-8 py-4 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 shadow-xl transition-all hover:scale-105"
                >
                    📥 Download PDF
                </button>
            </div>

            {/* Footer Note */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 text-center">
                <p className="text-gray-700">
                    ✨ This itinerary was AI-generated based on your unique {formData.archetype} personality.
                    Enjoy your Sri Lankan adventure!
                </p>
            </div>
        </div>
    );
};

export default Step6Itinerary;