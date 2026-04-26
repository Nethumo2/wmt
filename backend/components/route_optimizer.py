# Cell 4: Route Optimizer

from sklearn.cluster import KMeans
import numpy as np

class RouteOptimizer:
    """
    Optimizes travel route using K-means clustering
    """

    def __init__(self):
        pass

    def optimize_route(self, locations_with_scores, duration):
        """
        locations_with_scores: list of tuples (name, score, lat, lon, data)
        """
        if len(locations_with_scores) <= 2:
            return locations_with_scores

        # Extract coordinates
        coords = np.array([[loc[2], loc[3]] for loc in locations_with_scores])

        # Determine number of regions
        n_regions = min(3, max(1, duration // 3))

        if len(coords) > n_regions:
            kmeans = KMeans(n_clusters=n_regions, random_state=42)
            clusters = kmeans.fit_predict(coords)
        else:
            clusters = np.arange(len(coords))

        # Get cluster centers
        cluster_centers = []
        for i in range(n_regions):
            cluster_locs = coords[clusters == i]
            if len(cluster_locs) > 0:
                center = cluster_locs.mean(axis=0)
                cluster_centers.append((i, center))

        # Sort clusters north to south
        cluster_centers.sort(key=lambda x: x[1][0], reverse=True)

        # Build optimized route
        optimized = []
        for cluster_id, _ in cluster_centers:
            cluster_locations = [
                locations_with_scores[i]
                for i in range(len(locations_with_scores))
                if clusters[i] == cluster_id
            ]
            # Sort by score within cluster
            cluster_locations.sort(key=lambda x: x[1], reverse=True)
            optimized.extend(cluster_locations)

        return optimized

    def calculate_distance(self, coord1, coord2):
        """Haversine distance in km"""
        lat1, lon1 = np.radians(coord1)
        lat2, lon2 = np.radians(coord2)

        dlat = lat2 - lat1
        dlon = lon2 - lon1

        a = np.sin(dlat/2)**2 + np.cos(lat1) * np.cos(lat2) * np.sin(dlon/2)**2
        c = 2 * np.arcsin(np.sqrt(a))

        return 6371 * c

# Test it
optimizer = RouteOptimizer()

# Create test locations
test_locations = [
    ('Sigiriya', 0.95, 7.9570, 80.7603, {}),
    ('Kandy', 0.88, 7.2906, 80.6337, {}),
    ('Ella', 0.92, 6.8667, 81.0467, {}),
    ('Mirissa', 0.85, 5.9467, 80.4586, {}),
    ('Yala', 0.90, 6.3725, 81.5200, {})
]

optimized = optimizer.optimize_route(test_locations, 7)

print("Original order:")
for loc in test_locations:
    print(f"  {loc[0]} (score: {loc[1]})")

print("\nOptimized order:")
for loc in optimized:
    print(f"  {loc[0]} (score: {loc[1]})")

# Calculate total distance
total_dist = 0
for i in range(len(optimized) - 1):
    dist = optimizer.calculate_distance(
        [optimized[i][2], optimized[i][3]],
        [optimized[i+1][2], optimized[i+1][3]]
    )
    total_dist += dist
    print(f"  {optimized[i][0]} → {optimized[i+1][0]}: {dist:.1f} km")

print(f"\nTotal distance: {total_dist:.1f} km")
print("\n✅ Route Optimizer working!")