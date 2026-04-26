import React, { useEffect, useState } from 'react';
import { getTaggedLocations, scoreLocations } from '../../services/api';

const Step4Recommendations = ({ onNext, onBack, formData, setFormData }) => {
    const [loading, setLoading] = useState(true);
    const [scoredLocations, setScoredLocations] = useState([]);

    useEffect(() => {
        const fetchRecommendations = async () => {
            const taggedLocations = await getTaggedLocations();
            const scores = await scoreLocations(
                formData.archetype,
                taggedLocations,
                formData.userVector
            );

            setScoredLocations(scores);
            setFormData({ ...formData, scoredLocations: scores, taggedLocations });
            setLoading(false);
        };

        fetchRecommendations();
    }, []);

    if (loading) {
        return (
            <div className="max-w-2xl mx-auto text-center px-4">
                <div className="bg-white rounded-2xl shadow-xl p-12">
                    <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-800">
                        Finding perfect locations for you...
                    </h3>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                    Your Perfect Destinations
                </h2>
                <p className="text-lg text-gray-600">
                    AI-selected locations based on your {formData.archetype} personality
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {scoredLocations.slice(0, 8).map(([location, score], index) => (
                    <div
                        key={location}
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all hover:scale-105"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-bold text-gray-800">{location}</h3>
                            <div className="bg-blue-100 px-3 py-1 rounded-full">
                <span className="text-blue-800 font-semibold text-sm">
                  {(score * 100).toFixed(0)}% match
                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                            {formData.taggedLocations[location]?.map(tag => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                                >
                  {tag}
                </span>
                            ))}
                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all"
                                style={{ width: `${score * 100}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                <p className="text-center text-gray-700">
                    💡 <strong>Top {scoredLocations.length} destinations</strong> matched to your preferences.
                    We'll select the best ones for your {formData.duration}-day trip!
                </p>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onBack}
                    className="flex-1 px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-bold text-lg hover:bg-gray-50 transition-all"
                >
                    ← Back
                </button>
                <button
                    onClick={onNext}
                    className="flex-1 px-8 py-4 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 shadow-xl transition-all hover:scale-105"
                >
                    Continue to Final Itinerary →
                </button>
            </div>
        </div>
    );
};

export default Step4Recommendations;