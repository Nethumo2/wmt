# Cell 2: Create locations database

sri_lanka_locations = {
    # Cultural Triangle
    'Sigiriya': {
        'coords': [7.9570, 80.7603],
        'region': 'Cultural Triangle',
        'features': {
            'temples': 0.9,
            'beaches': 0.0,
            'wildlife': 0.2,
            'hiking': 0.8,
            'adventure': 0.7
        },
        'avg_budget_per_day': 45,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Ancient rock fortress with stunning views'
    },

    'Polonnaruwa': {
        'coords': [7.9403, 81.0188],
        'region': 'Cultural Triangle',
        'features': {
            'temples': 1.0,
            'beaches': 0.0,
            'wildlife': 0.1,
            'hiking': 0.3,
            'adventure': 0.4
        },
        'avg_budget_per_day': 40,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Ancient city ruins and temples'
    },

    'Anuradhapura': {
        'coords': [8.3114, 80.4037],
        'region': 'Cultural Triangle',
        'features': {
            'temples': 1.0,
            'beaches': 0.0,
            'wildlife': 0.1,
            'hiking': 0.2,
            'adventure': 0.3
        },
        'avg_budget_per_day': 38,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Sacred Buddhist city'
    },

    'Dambulla': {
        'coords': [7.8606, 80.6517],
        'region': 'Cultural Triangle',
        'features': {
            'temples': 1.0,
            'beaches': 0.0,
            'wildlife': 0.1,
            'hiking': 0.4,
            'adventure': 0.4
        },
        'avg_budget_per_day': 42,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Cave temple complex'
    },

    # Hill Country
    'Kandy': {
        'coords': [7.2906, 80.6337],
        'region': 'Hill Country',
        'features': {
            'temples': 0.9,
            'beaches': 0.0,
            'wildlife': 0.3,
            'hiking': 0.5,
            'adventure': 0.5
        },
        'avg_budget_per_day': 50,
        'min_days': 2,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Cultural capital, Temple of Tooth'
    },

    'Ella': {
        'coords': [6.8667, 81.0467],
        'region': 'Hill Country',
        'features': {
            'temples': 0.3,
            'beaches': 0.0,
            'wildlife': 0.4,
            'hiking': 1.0,
            'adventure': 0.9
        },
        'avg_budget_per_day': 35,
        'min_days': 2,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Mountain town, Nine Arch Bridge'
    },

    'Nuwara Eliya': {
        'coords': [6.9497, 80.7891],
        'region': 'Hill Country',
        'features': {
            'temples': 0.2,
            'beaches': 0.0,
            'wildlife': 0.3,
            'hiking': 0.7,
            'adventure': 0.6
        },
        'avg_budget_per_day': 45,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Tea plantations, Little England'
    },

    'Horton Plains': {
        'coords': [6.8097, 80.8017],
        'region': 'Hill Country',
        'features': {
            'temples': 0.0,
            'beaches': 0.0,
            'wildlife': 0.8,
            'hiking': 1.0,
            'adventure': 0.9
        },
        'avg_budget_per_day': 40,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': "World's End viewpoint"
    },

    "Adam's Peak": {
        'coords': [6.8095, 80.4989],
        'region': 'Hill Country',
        'features': {
            'temples': 0.7,
            'beaches': 0.0,
            'wildlife': 0.2,
            'hiking': 1.0,
            'adventure': 1.0
        },
        'avg_budget_per_day': 35,
        'min_days': 1,
        'best_months': [12,1,2,3,4],
        'description': 'Sacred mountain, sunrise hike'
    },

    # South Coast
    'Galle': {
        'coords': [6.0535, 80.2210],
        'region': 'South Coast',
        'features': {
            'temples': 0.4,
            'beaches': 0.8,
            'wildlife': 0.1,
            'hiking': 0.2,
            'adventure': 0.4
        },
        'avg_budget_per_day': 55,
        'min_days': 2,
        'best_months': [11,12,1,2,3,4],
        'description': 'Historic Dutch fort city'
    },

    'Mirissa': {
        'coords': [5.9467, 80.4586],
        'region': 'South Coast',
        'features': {
            'temples': 0.0,
            'beaches': 1.0,
            'wildlife': 0.7,
            'hiking': 0.1,
            'adventure': 0.6
        },
        'avg_budget_per_day': 48,
        'min_days': 2,
        'best_months': [11,12,1,2,3,4],
        'description': 'Beach paradise, whale watching'
    },

    'Unawatuna': {
        'coords': [6.0106, 80.2497],
        'region': 'South Coast',
        'features': {
            'temples': 0.1,
            'beaches': 0.9,
            'wildlife': 0.2,
            'hiking': 0.2,
            'adventure': 0.5
        },
        'avg_budget_per_day': 45,
        'min_days': 2,
        'best_months': [11,12,1,2,3,4],
        'description': 'Beautiful beach, snorkeling'
    },

    'Hikkaduwa': {
        'coords': [6.1408, 80.0997],
        'region': 'South Coast',
        'features': {
            'temples': 0.1,
            'beaches': 0.9,
            'wildlife': 0.5,
            'hiking': 0.1,
            'adventure': 0.7
        },
        'avg_budget_per_day': 50,
        'min_days': 2,
        'best_months': [11,12,1,2,3,4],
        'description': 'Surfing, coral reefs'
    },

    # East Coast
    'Trincomalee': {
        'coords': [8.5874, 81.2152],
        'region': 'East Coast',
        'features': {
            'temples': 0.3,
            'beaches': 0.9,
            'wildlife': 0.4,
            'hiking': 0.2,
            'adventure': 0.6
        },
        'avg_budget_per_day': 42,
        'min_days': 2,
        'best_months': [4,5,6,7,8,9],
        'description': 'Pristine beaches, snorkeling'
    },

    'Arugam Bay': {
        'coords': [6.8408, 81.8361],
        'region': 'East Coast',
        'features': {
            'temples': 0.1,
            'beaches': 1.0,
            'wildlife': 0.3,
            'hiking': 0.2,
            'adventure': 0.9
        },
        'avg_budget_per_day': 40,
        'min_days': 3,
        'best_months': [4,5,6,7,8,9],
        'description': 'World-class surfing'
    },

    'Pasikuda': {
        'coords': [7.9297, 81.5583],
        'region': 'East Coast',
        'features': {
            'temples': 0.0,
            'beaches': 0.9,
            'wildlife': 0.2,
            'hiking': 0.1,
            'adventure': 0.5
        },
        'avg_budget_per_day': 60,
        'min_days': 2,
        'best_months': [4,5,6,7,8,9],
        'description': 'Calm shallow beaches'
    },

    # Wildlife
    'Yala National Park': {
        'coords': [6.3725, 81.5200],
        'region': 'Southeast',
        'features': {
            'temples': 0.0,
            'beaches': 0.2,
            'wildlife': 1.0,
            'hiking': 0.3,
            'adventure': 0.8
        },
        'avg_budget_per_day': 70,
        'min_days': 2,
        'best_months': [2,3,4,5,6,7,8,9],
        'description': 'Leopard safari, elephants'
    },

    'Udawalawe': {
        'coords': [6.4372, 80.8889],
        'region': 'South Central',
        'features': {
            'temples': 0.0,
            'beaches': 0.0,
            'wildlife': 0.9,
            'hiking': 0.2,
            'adventure': 0.7
        },
        'avg_budget_per_day': 65,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Elephant herds'
    },

    'Minneriya': {
        'coords': [8.0283, 80.8908],
        'region': 'Cultural Triangle',
        'features': {
            'temples': 0.1,
            'beaches': 0.0,
            'wildlife': 0.9,
            'hiking': 0.2,
            'adventure': 0.6
        },
        'avg_budget_per_day': 60,
        'min_days': 1,
        'best_months': [5,6,7,8,9],
        'description': 'The Gathering - elephant herds'
    },

    'Wilpattu': {
        'coords': [8.5167, 80.0167],
        'region': 'Northwest',
        'features': {
            'temples': 0.0,
            'beaches': 0.1,
            'wildlife': 0.9,
            'hiking': 0.3,
            'adventure': 0.8
        },
        'avg_budget_per_day': 68,
        'min_days': 2,
        'best_months': [2,3,4,5,6,7,8,9],
        'description': 'Leopards, sloth bears'
    },

    # Other
    'Colombo': {
        'coords': [6.9271, 79.8612],
        'region': 'Western Province',
        'features': {
            'temples': 0.4,
            'beaches': 0.3,
            'wildlife': 0.0,
            'hiking': 0.0,
            'adventure': 0.3
        },
        'avg_budget_per_day': 55,
        'min_days': 1,
        'best_months': [1,2,3,4,5,6,7,8,9,10,11,12],
        'description': 'Capital city, shopping'
    },

    'Negombo': {
        'coords': [7.2008, 79.8736],
        'region': 'Western Province',
        'features': {
            'temples': 0.2,
            'beaches': 0.7,
            'wildlife': 0.1,
            'hiking': 0.0,
            'adventure': 0.3
        },
        'avg_budget_per_day': 40,
        'min_days': 1,
        'best_months': [11,12,1,2,3,4],
        'description': 'Beach town near airport'
    },
}

print(f"✅ Created database with {len(sri_lanka_locations)} locations")