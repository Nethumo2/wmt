import sys
import os
import numpy as np

# Fix import paths
current_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(current_dir)
if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

# Import components - simple relative imports
import importlib.util

# Load personality mapper
spec = importlib.util.spec_from_file_location("personality_mapper", os.path.join(current_dir, "personality_mapper.py"))
personality_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(personality_module)
PersonalityToPreferenceMapper = personality_module.PersonalityToPreferenceMapper

# Load route optimizer
spec = importlib.util.spec_from_file_location("route_optimizer", os.path.join(current_dir, "route_optimizer.py"))
route_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(route_module)
RouteOptimizer = route_module.RouteOptimizer

# Load budget optimizer
spec = importlib.util.spec_from_file_location("budget_optimizer", os.path.join(current_dir, "budget_optimizer.py"))
budget_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(budget_module)
BudgetOptimizer = budget_module.BudgetOptimizer

# Load locations
data_dir = os.path.join(parent_dir, "data")
spec = importlib.util.spec_from_file_location("locations", os.path.join(data_dir, "locations.py"))
locations_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(locations_module)
sri_lanka_locations = locations_module.sri_lanka_locations


class ItineraryGenerator:
    """
    Main component that combines all ML algorithms
    """

    def __init__(self):
        print("Initializing ItineraryGenerator...")

        try:
            self.personality_mapper = PersonalityToPreferenceMapper()
            print("✅ PersonalityToPreferenceMapper loaded")
        except Exception as e:
            print(f"❌ Error loading PersonalityToPreferenceMapper: {e}")
            raise

        try:
            self.route_optimizer = RouteOptimizer()
            print("✅ RouteOptimizer loaded")
        except Exception as e:
            print(f"❌ Error loading RouteOptimizer: {e}")
            raise

        try:
            self.budget_optimizer = BudgetOptimizer()
            print("✅ BudgetOptimizer loaded")
        except Exception as e:
            print(f"❌ Error loading BudgetOptimizer: {e}")
            raise

        self.locations_db = sri_lanka_locations
        print(f"✅ Loaded {len(self.locations_db)} locations")

        print("✅ ItineraryGenerator initialized successfully!")

    def generate_itinerary(self, archetype, user_vector, scored_locations,
                           budget, duration, travel_month):
        """
        Complete itinerary generation
        """

        # Step 1: Map personality to preferences
        preferences = self.personality_mapper.map_to_preferences(archetype, user_vector)

        # Step 2: Filter by season
        seasonal_locations = self._filter_by_season(scored_locations, travel_month)

        # Step 3: Select locations
        num_locations = min(len(seasonal_locations), max(3, duration // 2))
        selected = seasonal_locations[:num_locations]

        # Step 4: Prepare with coordinates
        locations_with_coords = []
        for loc_name, score in selected:
            if loc_name in self.locations_db:
                loc_data = self.locations_db[loc_name]
                locations_with_coords.append((
                    loc_name,
                    score,
                    loc_data['coords'][0],
                    loc_data['coords'][1],
                    {'name': loc_name, 'score': score, 'data': loc_data}
                ))

        # Step 5: Optimize route
        optimized_route = self.route_optimizer.optimize_route(
            locations_with_coords, duration
        )

        # Step 6: Budget allocation
        locations_list = [loc[4] for loc in optimized_route]
        budget_allocated = self.budget_optimizer.allocate_budget(
            locations_list, budget, duration, travel_month
        )

        # Step 7: Create daily plan
        itinerary = self._create_daily_plan(budget_allocated, duration)

        # Step 8: Calculate metrics
        total_cost = sum(day['estimated_cost'] for day in itinerary)

        total_distance = 0
        for i in range(len(optimized_route) - 1):
            dist = self.route_optimizer.calculate_distance(
                [optimized_route[i][2], optimized_route[i][3]],
                [optimized_route[i+1][2], optimized_route[i+1][3]]
            )
            total_distance += dist

        return {
            'itinerary': itinerary,
            'total_cost': total_cost,
            'total_distance_km': round(total_distance, 1),
            'budget_utilization': round((total_cost / budget) * 100, 1),
            'preferences_used': preferences
        }

    def _filter_by_season(self, scored_locations, month):
        filtered = []
        for name, score in scored_locations:
            if name in self.locations_db:
                if month in self.locations_db[name]['best_months']:
                    filtered.append((name, score))
        return filtered

    def _create_daily_plan(self, locations, total_days):
        itinerary = []
        current_day = 1

        for loc in locations:
            days_here = loc['days']

            for d in range(days_here):
                if current_day > total_days:
                    break

                itinerary.append({
                    'day': current_day,
                    'location': loc['name'],
                    'region': loc['data']['region'],
                    'coordinates': {
                        'lat': loc['data']['coords'][0],
                        'lng': loc['data']['coords'][1]
                    },
                    'accommodation_tier': loc['tier'],
                    'estimated_cost': loc['daily_cost'],
                    'description': loc['data']['description'],
                    'match_score': round(loc['score'], 2),
                    'activities': self._suggest_activities(loc['data'])
                })

                current_day += 1

        return itinerary

    def _suggest_activities(self, location_data):
        activities = []
        features = location_data['features']

        if features.get('temples', 0) > 0.6:
            activities.append('Temple visits')
        if features.get('beaches', 0) > 0.6:
            activities.append('Beach activities')
        if features.get('wildlife', 0) > 0.6:
            activities.append('Wildlife safari')
        if features.get('hiking', 0) > 0.6:
            activities.append('Hiking')
        if features.get('adventure', 0) > 0.6:
            activities.append('Adventure sports')

        return activities if activities else ['Local exploration']


# Test if module can be imported
if __name__ == "__main__":
    print("Testing ItineraryGenerator...")
    try:
        generator = ItineraryGenerator()
        print("✅ ItineraryGenerator works!")
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()