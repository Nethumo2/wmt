from sklearn.linear_model import LinearRegression
import numpy as np

class BudgetOptimizer:
    """
    ML-based budget allocation
    """

    def __init__(self):
        self.model = LinearRegression()
        self._train_model()

    def _train_model(self):
        """Train on synthetic data"""
        # Features: [is_coastal, is_cultural, is_wildlife, is_peak_season, base_cost]
        X_train = np.array([
            [1, 0, 0, 1, 50],  # Coastal peak
            [1, 0, 0, 0, 45],  # Coastal off-peak
            [0, 1, 0, 1, 48],  # Cultural peak
            [0, 1, 0, 0, 40],  # Cultural off-peak
            [0, 0, 1, 1, 70],  # Wildlife peak
            [0, 0, 1, 0, 60],  # Wildlife off-peak
            [1, 1, 0, 1, 55],  # Mixed peak
            [0, 1, 1, 0, 52],  # Cultural + wildlife off-peak
        ])

        # Target: cost multiplier
        y_train = np.array([1.5, 1.0, 1.3, 0.9, 1.8, 1.4, 1.4, 1.1])

        self.model.fit(X_train, y_train)

    def allocate_budget(self, locations, total_budget, duration, travel_month):
        """
        Allocate budget across locations
        """
        daily_budget = total_budget / duration

        allocated = []

        for loc in locations:
            # Prepare features
            region = loc['data']['region']
            is_coastal = 1 if 'Coast' in region else 0
            is_cultural = 1 if loc['data']['features']['temples'] > 0.6 else 0
            is_wildlife = 1 if loc['data']['features']['wildlife'] > 0.6 else 0
            is_peak = 1 if travel_month in [12, 1, 2, 7, 8] else 0
            base_cost = loc['data']['avg_budget_per_day']

            features = np.array([[is_coastal, is_cultural, is_wildlife, is_peak, base_cost]])

            # Predict multiplier
            multiplier = self.model.predict(features)[0]
            estimated_cost = base_cost * multiplier

            # Determine tier
            if daily_budget >= estimated_cost * 1.3:
                tier = 'luxury'
                final_cost = estimated_cost * 1.5
            elif daily_budget >= estimated_cost * 0.9:
                tier = 'mid-range'
                final_cost = estimated_cost * 1.0
            else:
                tier = 'budget'
                final_cost = estimated_cost * 0.7

            allocated.append({
                **loc,
                'tier': tier,
                'daily_cost': final_cost,
                'days': loc['data']['min_days']
            })

        return allocated