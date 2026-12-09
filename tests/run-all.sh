#!/bin/bash
# Runs every test: the unit tests, then test_any.js on each course file. Usage: bash tests/run-all.sh
cd "$(dirname "$0")/.." || exit 1
fail=0; failed=""
for t in tests/test_*.js; do
  [ "$(basename "$t")" = "test_any.js" ] && continue
  r=$(node "$t" 2>&1 | tail -1); echo "$(basename "$t"): $r"
  case "$r" in *" 0 failed"*) ;; *) fail=1; failed="$failed $(basename "$t")" ;; esac
done
n=0; bad=0
for f in course-*.js; do
  c=${f#course-}; c=${c%.js}; n=$((n+1))
  r=$(C=$c node tests/test_any.js 2>&1 | tail -1)
  case "$r" in *" 0 failed"*) ;; *) echo "course $c: $r"; bad=$((bad+1)); fail=1 ;; esac
done
echo "courses: $((n-bad)) of $n pass"
if [ $fail -ne 0 ]; then echo "*** FAILED:$failed (and $bad course file(s)) ***"; else echo "ALL TESTS PASSED"; fi
exit $fail
