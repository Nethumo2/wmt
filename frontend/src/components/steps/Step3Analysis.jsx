import React, { useEffect, useState } from 'react';
import { vectorizeInputs, predictArchetype } from '../../services/api';

const Step3Analysis = ({ onNext, formData, setFormData }) => {
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState('Vectorizing your preferences...');

    const archetypeInfo = {
        'Explorer': {
            emoji: '🧭',
            color: 'bg-orange-500',
            description: 'You thrive on adventure and discovering the unknown',
            traits: ['Adventurous', 'Spontaneous', 'Nature-loving', 'Energetic']
        },
        'Architect': {
            emoji: '🏛️',
            color: 'bg-blue-500',
            description: 'You appreciate structure, culture, and history',
            traits: ['Organized', 'Cultural', 'Thoughtful', 'Detail-oriented']
        },
        'Mediator': {
            emoji: '⚖️',
            color: 'bg-green-500',
            description: 'You seek balance between relaxation and exploration',
            traits: ['Balanced', 'Peaceful', 'Flexible', 'Harmonious']
        },
        'Enthusiast': {
            emoji: '🎉',
            color: 'bg-pink-500',
            description: 'You love vibrant experiences and social connections',
            traits: ['Social', 'Energetic', 'Fun-loving', 'Outgoing']
        },
        'Contemplator': {
            emoji: '🧘',
            color: 'bg-purple-500',
            description: 'You prefer peaceful, mindful experiences in nature',
            traits: ['Calm', 'Reflective', 'Nature-focused', 'Serene']
        }
    };

    useEffect(() => {
        const analyzePersonality = async () => {
            // Step 1: Vectorize
            setAnalyzing('🔢 Converting your preferences to data vectors...');
            await new Promise(resolve => setTimeout(resolve, 1000));

            const userVector = await vectorizeInputs(formData.color, formData.musicGenre);

            // Step 2: Cluster
            setAnalyzing('🤖 Running AI clustering algorithm...');
            await new Promise(resolve => setTimeout(resolve, 1000));

            const archetype = predictArchetype(userVector);

            // Step 3: Complete
            setAnalyzing('✨ Analyzing your travel personality...');
            await new Promise(resolve => setTimeout(resolve, 1000));

            setFormData({
                ...formData,
                userVector,
                archetype
            });

            setLoading(false);
        };

        analyzePersonality();
    }, []);

    if (loading) {
        return (
            <div className="max-w-2xl mx-auto text-center px-4">
                <div className="bg-white rounded-2xl shadow-xl p-12">
                    <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                        {analyzing}
                    </h3>
                    <p className="text-gray-600">
                        Our AI is analyzing your unique travel personality...
                    </p>
                </div>
            </div>
        );
    }

    const info = archetypeInfo[formData.archetype];

    return (
        <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-8">
                <div className="text-8xl mb-4 animate-bounce">{info.emoji}</div>
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                    You are {formData.archetype === 'Architect' ? 'an' : 'a'}{' '}
                    <span className="text-blue-600">{formData.archetype}</span>!
                </h2>
                <p className="text-xl text-gray-600">
                    {info.description}
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    Your Travel Traits:
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    {info.traits.map((trait, index) => (
                        <div
                            key={trait}
                            className={`p-4 rounded-xl ${info.color} bg-opacity-10 border-2 border-current text-center font-semibold animate-fadeIn`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            ✨ {trait}
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 mb-8">
                <h4 className="font-bold text-gray-800 mb-2">🎯 What This Means:</h4>
                <p className="text-gray-700">
                    Based on your personality, we'll recommend destinations that match your style—
                    from {formData.archetype === 'Explorer' ? 'adventurous hikes and wildlife safaris' :
                    formData.archetype === 'Architect' ? 'cultural sites and historic temples' :
                        formData.archetype === 'Enthusiast' ? 'vibrant beaches and social experiences' :
                            formData.archetype === 'Contemplator' ? 'peaceful nature and mindful retreats' :
                                'balanced experiences combining relaxation and exploration'}.
                </p>
            </div>

            <div className="text-center">
                <button
                    onClick={onNext}
                    className="px-12 py-4 rounded-full bg-blue-600 text-white font-bold text-xl hover:bg-blue-700 shadow-xl transition-all hover:scale-105"
                >
                    See My Recommended Locations →
                </button>
            </div>
        </div>
    );
};

export default Step3Analysis;