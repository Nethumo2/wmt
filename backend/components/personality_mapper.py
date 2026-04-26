# Cell 3: Personality to Preference Mapper

import numpy as np

class PersonalityToPreferenceMapper:
    """
    Maps personality archetype to travel preferences
    """

    def __init__(self):
        self.archetype_profiles = {
            'Architect': {
                'temples': 0.9,
                'beaches': 0.3,
                'wildlife': 0.5,
                'hiking': 0.4,
                'adventure': 0.4
            },
            'Explorer': {
                'temples': 0.6,
                'beaches': 0.5,
                'wildlife': 0.9,
                'hiking': 0.9,
                'adventure': 1.0
            },
            'Mediator': {
                'temples': 0.6,
                'beaches': 0.7,
                'wildlife': 0.5,
                'hiking': 0.5,
                'adventure': 0.5
            },
            'Enthusiast': {
                'temples': 0.5,
                'beaches': 0.9,
                'wildlife': 0.6,
                'hiking': 0.6,
                'adventure': 0.8
            },
            'Contemplator': {
                'temples': 0.7,
                'beaches': 0.6,
                'wildlife': 0.7,
                'hiking': 0.8,
                'adventure': 0.5
            }
        }

    def map_to_preferences(self, archetype, user_vector):
        """
        Combine archetype with user vector

        user_vector format: [energy, calmness, adventure, tempo, mood, energy2]
        """
        base_profile = self.archetype_profiles[archetype]

        # Extract characteristics from user vector
        user_energy = (user_vector[0] + user_vector[5]) / 2
        user_calmness = user_vector[1]
        user_adventure = user_vector[2]

        # Combine (70% archetype, 30% individual)
        preferences = {
            'temples': base_profile['temples'] * 0.7 + user_calmness * 0.3,
            'beaches': base_profile['beaches'] * 0.7 + user_energy * 0.3,
            'wildlife': base_profile['wildlife'] * 0.7 + user_adventure * 0.3,
            'hiking': base_profile['hiking'] * 0.7 + user_adventure * 0.3,
            'adventure': base_profile['adventure'] * 0.7 + user_adventure * 0.3
        }

        return preferences

# Test it
mapper = PersonalityToPreferenceMapper()

# Simulate user vector from Member 01
test_vector = np.array([0.7, 0.8, 0.5, 0.6, 0.7, 0.6])  # Sample vector

# Test with different archetypes
for archetype in ['Architect', 'Explorer', 'Mediator']:
    prefs = mapper.map_to_preferences(archetype, test_vector)
    print(f"\n{archetype}:")
    for key, value in prefs.items():
        print(f"  {key}: {value:.2f}")

print("\n✅ Personality Mapper working!")