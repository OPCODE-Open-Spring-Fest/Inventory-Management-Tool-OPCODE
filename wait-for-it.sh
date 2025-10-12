#!/usr/bin/env bash
# wait-for-it.sh
# Use this script to test if a given TCP host/port are available

set -e

HOST="$1"
PORT="$2"
shift 2
CMD="$@"

echo "⏳ Waiting for $HOST:$PORT to be available..."

while ! nc -z "$HOST" "$PORT"; do
  echo "MySQL at $HOST:$PORT not yet available..."
  sleep 3
done

echo "✅ $HOST:$PORT is available — starting application..."
exec $CMD
