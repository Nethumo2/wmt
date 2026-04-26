import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Simulate Member 01: Vectorization
export const vectorizeInputs = (color, musicGenre) => {
    const colorMap = {
        'Ocean Blue': [0.4, 0.9, 0.5, 0.6, 0.7, 0.5],
        'Sunset Orange': [0.9, 0.3, 0.8, 0.8, 0.9, 0.9],
        'Forest Green': [0.5, 0.8, 0.7, 0.5, 0.6, 0.5],
        'Vibrant Red': [1.0, 0.2, 0.9, 0.9, 0.9, 1.0],
        'Lavender Purple': [0.6, 0.8, 0.5, 0.6, 0.7, 0.6],
    };

    return Promise.resolve(colorMap[color] || [0.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
};

// Simulate Member 02: Clustering
export const predictArchetype = (userVector) => {
    const avgEnergy = (userVector[0] + userVector[5]) / 2;
    const avgAdventure = userVector[2];

    if (avgEnergy > 0.7 && avgAdventure > 0.7) return 'Explorer';
    if (avgEnergy < 0.4 && userVector[1] > 0.7) return 'Contemplator';
    if (avgAdventure > 0.6) return 'Enthusiast';
    if (userVector[1] > 0.6) return 'Mediator';
    return 'Architect';
};

// Simulate Member 03: NLP Tagging
export const getTaggedLocations = () => {
    return Promise.resolve({
        'Ella': ['adventurous', 'nature', 'hiking', 'scenic'],
        'Yala National Park': ['wildlife', 'adventure', 'safari', 'nature'],
        'Mirissa': ['vibrant', 'beach', 'social', 'relaxing'],
        'Sigiriya': ['peaceful', 'cultural', 'historic', 'calm'],
        'Kandy': ['cultural', 'temples', 'historic', 'peaceful'],
        'Arugam Bay': ['vibrant', 'beach', 'surfing', 'adventurous'],
        'Galle': ['cultural', 'historic', 'beach', 'peaceful'],
        'Nuwara Eliya': ['peaceful', 'nature', 'scenic', 'cool'],
        'Trincomalee': ['beach', 'peaceful', 'historic', 'relaxing'],
        'Horton Plains': ['nature', 'hiking', 'scenic', 'adventurous'],
    });
};

// Simulate Member 04: Similarity Scoring
export const scoreLocations = (archetype, taggedLocations, userVector) => {
    const scores = Object.keys(taggedLocations).map(location => {
        const score = 0.75 + Math.random() * 0.25;
        return [location, score];
    });

    scores.sort((a, b) => b[1] - a[1]);
    return Promise.resolve(scores);
};

// YOUR API: Generate Itinerary
export const generateItinerary = async (data) => {
    try {
        const response = await api.post('/api/generate-itinerary', data);
        return response.data;
    } catch (error) {
        console.error('Error generating itinerary:', error);
        throw error;
    }
};

export default api;