#!/usr/bin/env python3
"""
Python Health Checker for Datacenter Service Portals
Used by the Global DC Portal to verify URL availability, HTTP status code, and latency.
"""

import sys
import json
import urllib.request
import urllib.error
import time

def check_url(url, timeout=3.0):
    start_time = time.time()
    if not url.startswith(('http://', 'https://')):
        url = 'https://' + url
        
    try:
        req = urllib.request.Request(
            url,
            headers={'User-Agent': 'GlobalDCPortal-PythonCheck/1.0'}
        )
        with urllib.request.urlopen(req, timeout=timeout) as response:
            latency_ms = int((time.time() - start_time) * 1000)
            return {
                "url": url,
                "status": "healthy",
                "statusCode": response.getcode(),
                "latencyMs": latency_ms,
                "message": f"OK ({response.getcode()})"
            }
    except urllib.error.HTTPError as e:
        latency_ms = int((time.time() - start_time) * 1000)
        return {
            "url": url,
            "status": "healthy" if e.code < 500 else "warning",
            "statusCode": e.code,
            "latencyMs": latency_ms,
            "message": f"HTTP {e.code}"
        }
    except urllib.error.URLError as e:
        latency_ms = int((time.time() - start_time) * 1000)
        return {
            "url": url,
            "status": "unreachable",
            "statusCode": 0,
            "latencyMs": latency_ms,
            "message": str(e.reason)
        }
    except Exception as e:
        latency_ms = int((time.time() - start_time) * 1000)
        return {
            "url": url,
            "status": "error",
            "statusCode": 0,
            "latencyMs": latency_ms,
            "message": str(e)
        }

def main():
    if len(sys.argv) > 1:
        # Received JSON array of URLs or single URL as argument
        raw_input = sys.argv[1]
        try:
            urls = json.loads(raw_input)
            if isinstance(urls, str):
                urls = [urls]
        except Exception:
            urls = [raw_input]
            
        results = []
        for u in urls:
            results.append(check_url(u))
            
        print(json.dumps(results, ensure_ascii=False, indent=2))
    else:
        # Standard input or default dummy output
        default_test = check_url("https://httpbin.org/status/200")
        print(json.dumps([default_test], ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
