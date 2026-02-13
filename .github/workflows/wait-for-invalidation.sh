#!/bin/bash -xe

for i in $(seq 1 10); do
  STATUS=$(aws cloudfront get-invalidation --distribution-id ${DISTRIBUTION_ID} --id ${INVALIDATION_ID} --query 'Invalidation.Status')
  
  STATUS=$(echo $STATUS | tr -d '"')

  echo "Invalidation status: $STATUS"

  if [[ $STATUS = Completed ]]; then
    echo "Invalidation completed successfully."
    break
  fi
  
  if [[ $STATUS != InProgress ]]; then
    echo "Unexpected status: $STATUS"
    exit 1
  fi
  
  echo "Waiting for invalidation to complete..."
  sleep 15
done

