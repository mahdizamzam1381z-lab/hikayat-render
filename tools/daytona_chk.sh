cd /home/daytona/w; ls DONE_* 2>/dev/null; for f in s2_a.log s2_b.log s3_a.log s3_b.log; do [ -f $f ] && echo "$f: $(tail -c 400 $f | tr '\r' '\n' | grep -v '^$' | tail -1)"; done
