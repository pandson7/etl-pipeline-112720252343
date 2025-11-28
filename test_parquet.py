import pandas as pd
import json

# Read the parquet file
df = pd.read_parquet('green_tripdata_2025-01.parquet')

print("Parquet file info:")
print(f"Shape: {df.shape}")
print(f"Columns: {list(df.columns)}")
print("\nFirst 3 rows:")
print(df.head(3))

# Convert to JSON (first 5 rows for testing)
sample_df = df.head(5)
json_data = sample_df.to_json(orient='records', indent=2)

print("\nSample JSON output:")
print(json_data[:500] + "..." if len(json_data) > 500 else json_data)

# Save sample JSON
with open('sample_output.json', 'w') as f:
    f.write(json_data)

print(f"\nSample JSON saved to sample_output.json")
print(f"JSON size: {len(json_data)} characters")
