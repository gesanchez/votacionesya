#!/bin/bash

# Configuration
API_URL="http://localhost:3001/vote"
CANDIDATES=("CANDIDATE_A" "CANDIDATE_B" "CANDIDATE_C")
REGIONS=("North" "South" "East" "West")

echo "🗳️  Generating 20 sample votes for testing..."

for i in {1..20}
do
  # Pick random candidate and region
  CANDIDATE=${CANDIDATES[$RANDOM % ${#CANDIDATES[@]}]}
  REGION=${REGIONS[$RANDOM % ${#REGIONS[@]}]}
  VOTER_ID="voter-$(LC_ALL=C tr -dc 'a-zA-Z0-9' < /dev/urandom | fold -w 8 | head -n 1)"

  echo "Sending vote: $VOTER_ID -> $CANDIDATE ($REGION)"

  curl -s -X POST "$API_URL" \
    -H "Content-Type: application/json" \
    -d "{
      \"voterId\": \"$VOTER_ID\",
      \"candidateId\": \"$CANDIDATE\",
      \"region\": \"$REGION\"
    }" | grep -q "Accepted" && echo "✅ Accepted" || echo "❌ Failed"

  # Small sleep to avoid slamming the terminal output
  sleep 0.1
done

echo ""
echo "✨ Fixtures created. Check the dashboard at http://localhost:8080 to see results."
