import React, { useState } from 'react';

const Step1Welcome = ({ onNext, formData, setFormData }) => {
    const colors = [
        { name: 'Ocean Blue', color: '#0ea5e9', emoji: '🌊' },
        { name: 'Sunset Orange', color: '#f97316', emoji: '🌅' },
        { name: 'Forest Green', color: '#22c55e', emoji: '🌲' },
        { name: 'Vibrant Red', color: '#ef4444', emoji: '❤️' },
        { name: 'Lavender Purple', color: '#a855f7', emoji: '💜' },
    ];

    const musicGenres = [
        { name: 'Jazz', emoji: '🎷' },
        { name: 'Rock', emoji: '🎸' },
        { name: 'Classical', emoji: '🎻' },
        { name: 'EDM', emoji: '🎧' },
        { name: 'Pop', emoji: '🎤' },
        { name: 'Indie', emoji: '🎵' },
    ];

    const [selectedColor, setSelectedColor] = useState(formData.color || '');
    const [selectedMusic, setSelectedMusic] = useState(formData.musicGenre || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedColor && selectedMusic) {
            setFormData({ ...formData, color: selectedColor, musicGenre: selectedMusic });
            onNext();
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold text-gray-800 mb-4">
                    🇱🇰 Discover Your Perfect Sri Lanka Journey
                </h1>
                <p className="text-xl text-gray-600">
                    Let's understand your travel personality through your preferences
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12">
                {/* Color Selection */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <label className="block text-2xl font-bold text-gray-800 mb-6">
                        Which color resonates with you? {selectedColor && '✓'}
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {colors.map((color) => (
                            <button
                                key={color.name}
                                type="button"
                                onClick={() => setSelectedColor(color.name)}
                                className={`p-6 rounded-xl border-4 transition-all hover:scale-105 ${
                                    selectedColor === color.name
                                        ? 'border-blue-600 shadow-2xl scale-105'
                                        : 'border-gray-200 hover:border-gray-300'
                                }`}
                            >
                                <div
                                    className="w-full h-24 rounded-lg mb-3"
                                    style={{ backgroundColor: color.color }}
                                />
                                <div className="text-3xl mb-2">{color.emoji}</div>
                                <div className="font-semibold text-gray-700">{color.name}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Music Selection */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <label className="block text-2xl font-bold text-gray-800 mb-6">
                        What's your favorite music genre? {selectedMusic && '✓'}
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {musicGenres.map((genre) => (
                            <button
                                key={genre.name}
                                type="button"
                                onClick={() => setSelectedMusic(genre.name)}
                                className={`p-6 rounded-xl border-4 transition-all hover:scale-105 ${
                                    selectedMusic === genre.name
                                        ? 'border-blue-600 shadow-2xl scale-105 bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                }`}
                            >
                                <div className="text-5xl mb-3">{genre.emoji}</div>
                                <div className="font-semibold text-gray-700 text-lg">
                                    {genre.name}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Next Button */}
                <div className="text-center">
                    <button
                        type="submit"
                        disabled={!selectedColor || !selectedMusic}
                        className={`px-12 py-4 rounded-full text-xl font-bold transition-all ${
                            selectedColor && selectedMusic
                                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl hover:scale-105'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                    >
                        Continue to Trip Details →
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Step1Welcome;