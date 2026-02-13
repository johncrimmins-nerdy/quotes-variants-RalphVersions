#!/bin/bash -xe
JSON=$(gh run list --workflow st_deployment.yml --json status,headBranch,conclusion)

# This script grab the information for the last staging master build and checks
# - if the current master build is in progress
# - if the last master build was a failure
# if either of these conditions is true, the script return a non-zero exit code



# check if the last build was successful
CONCLUSION=$(echo $JSON |  jq '.[] | select(.headBranch == "master")|.conclusion'|head -1 | tr -d '"')
if [ "$CONCLUSION" == "failure" ]; then
  echo "*************************************************"
  echo "*************************************************"
  echo "*************************************************"
  echo "Last master staging build failed."
  echo "*************************************************"
  echo "*************************************************"
  echo "*************************************************"
  exit 1
fi

# check if the current build is in progress
STATUS=$(echo $JSON |  jq '.[] | select(.headBranch == "master")|.status'|head -1 | tr -d '"')
if [ "$STATUS" == "in_progress" ]; then
  echo "*************************************************"
  echo "*************************************************"
  echo "*************************************************"
  echo "Master staging build is in progress. Can't release yet."
  echo "*************************************************"
  echo "*************************************************"
  echo "*************************************************"
  exit 1
fi

echo "*************************************************"
echo "*************************************************"
echo "*************************************************"
echo "Master build is green."
echo "*************************************************"
echo "*************************************************"
echo "*************************************************"
