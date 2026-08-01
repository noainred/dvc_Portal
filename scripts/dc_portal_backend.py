#!/usr/bin/env python3
"""
Python Backend Script for 28 Global Data Centers Operations Portal
Includes utility functions for exporting portal links to Python dicts, CLI queries, and status summaries.
"""

import sys
import json
import os

DATACENTERS = [
    {"id": "icn-01", "code": "ICN-1", "name": "Seoul South Central DC", "city": "Seoul", "country": "South Korea", "region": "APAC", "pue": 1.18, "racks": 1200, "status": "operational", "lat": 37.5665, "lng": 126.9780},
    {"id": "nrt-01", "code": "NRT-1", "name": "Tokyo Narita Enterprise DC", "city": "Tokyo", "country": "Japan", "region": "APAC", "pue": 1.21, "racks": 1800, "status": "operational", "lat": 35.6762, "lng": 139.6503},
    {"id": "sin-01", "code": "SIN-1", "name": "Singapore Jurong Digital Hub", "city": "Singapore", "country": "Singapore", "region": "APAC", "pue": 1.25, "racks": 1500, "status": "operational", "lat": 1.3521, "lng": 103.8198},
    {"id": "hkg-01", "code": "HKG-1", "name": "Hong Kong Cyberport DC", "city": "Hong Kong", "country": "Hong Kong", "region": "APAC", "pue": 1.23, "racks": 1100, "status": "operational", "lat": 22.3193, "lng": 114.1694},
    {"id": "syd-01", "code": "SYD-1", "name": "Sydney Alexandria DC", "city": "Sydney", "country": "Australia", "region": "APAC", "pue": 1.20, "racks": 950, "status": "operational", "lat": -33.8688, "lng": 151.2093},
    {"id": "bom-01", "code": "BOM-1", "name": "Mumbai Navi Tech Park", "city": "Mumbai", "country": "India", "region": "APAC", "pue": 1.28, "racks": 1300, "status": "operational", "lat": 19.0760, "lng": 72.8777},
    {"id": "fra-01", "code": "FRA-1", "name": "Frankfurt Main Exchange DC", "city": "Frankfurt", "country": "Germany", "region": "EMEA", "pue": 1.15, "racks": 2200, "status": "operational", "lat": 50.1109, "lng": 8.6821},
    {"id": "lon-01", "code": "LON-1", "name": "London Docklands DC", "city": "London", "country": "UK", "region": "EMEA", "pue": 1.17, "racks": 2000, "status": "operational", "lat": 51.5074, "lng": -0.1278},
    {"id": "cdg-01", "code": "CDG-1", "name": "Paris Saint-Denis DC", "city": "Paris", "country": "France", "region": "EMEA", "pue": 1.19, "racks": 1400, "status": "operational", "lat": 48.8566, "lng": 2.3522},
    {"id": "dub-01", "code": "DUB-1", "name": "Dublin Grange Castle DC", "city": "Dublin", "country": "Ireland", "region": "EMEA", "pue": 1.14, "racks": 1600, "status": "operational", "lat": 53.3498, "lng": -6.2603},
    {"id": "iad-01", "code": "IAD-1", "name": "Ashburn Virginia Mega DC", "city": "Ashburn", "country": "USA", "region": "AMER", "pue": 1.13, "racks": 3200, "status": "operational", "lat": 39.0438, "lng": -77.4874},
    {"id": "pdx-01", "code": "PDX-1", "name": "Oregon Hillsboro Green DC", "city": "Hillsboro", "country": "USA", "region": "AMER", "pue": 1.12, "racks": 2800, "status": "operational", "lat": 45.5229, "lng": -122.9898},
    {"id": "sjc-01", "code": "SJC-1", "name": "Silicon Valley Santa Clara DC", "city": "Santa Clara", "country": "USA", "region": "AMER", "pue": 1.16, "racks": 2100, "status": "operational", "lat": 37.3541, "lng": -121.9552},
    {"id": "sao-01", "code": "SAO-1", "name": "Sao Paulo Barueri DC", "city": "Sao Paulo", "country": "Brazil", "region": "LATAM", "pue": 1.26, "racks": 1000, "status": "operational", "lat": -23.5505, "lng": -46.6333},
    {"id": "yyz-01", "code": "YYZ-1", "name": "Toronto Vaughan Tech DC", "city": "Toronto", "country": "Canada", "region": "AMER", "pue": 1.18, "racks": 1100, "status": "operational", "lat": 43.6532, "lng": -79.3832},
    {"id": "jnb-01", "code": "JNB-1", "name": "Johannesburg Midrand DC", "city": "Johannesburg", "country": "South Africa", "region": "EMEA", "pue": 1.27, "racks": 800, "status": "operational", "lat": -26.2041, "lng": 28.0473},
    {"id": "dxb-01", "code": "DXB-1", "name": "Dubai Silicon Oasis DC", "city": "Dubai", "country": "UAE", "region": "EMEA", "pue": 1.29, "racks": 900, "status": "operational", "lat": 25.2048, "lng": 55.2708},
    {"id": "kix-01", "code": "KIX-1", "name": "Osaka West Japan DC", "city": "Osaka", "country": "Japan", "region": "APAC", "pue": 1.22, "racks": 1350, "status": "operational", "lat": 34.6937, "lng": 135.5023},
    {"id": "tpe-01", "code": "TPE-1", "name": "Taipei Changhua DC", "city": "Taipei", "country": "Taiwan", "region": "APAC", "pue": 1.20, "racks": 1250, "status": "operational", "lat": 25.0330, "lng": 121.5654},
    {"id": "cgk-01", "code": "CGK-1", "name": "Jakarta Cikarang DC", "city": "Jakarta", "country": "Indonesia", "region": "APAC", "pue": 1.26, "racks": 900, "status": "operational", "lat": -6.2088, "lng": 106.8456},
    {"id": "zrh-01", "code": "ZRH-1", "name": "Zurich Alpine High-Sec DC", "city": "Zurich", "country": "Switzerland", "region": "EMEA", "pue": 1.15, "racks": 950, "status": "operational", "lat": 47.3769, "lng": 8.5417},
    {"id": "mxp-01", "code": "MXP-1", "name": "Milan Caldera Park DC", "city": "Milan", "country": "Italy", "region": "EMEA", "pue": 1.21, "racks": 850, "status": "operational", "lat": 45.4642, "lng": 9.1900},
    {"id": "mad-01", "code": "MAD-1", "name": "Madrid Alcobendas DC", "city": "Madrid", "country": "Spain", "region": "EMEA", "pue": 1.22, "racks": 900, "status": "operational", "lat": 40.4168, "lng": -3.7038},
    {"id": "yul-01", "code": "YUL-1", "name": "Montreal Hydro-Green DC", "city": "Montreal", "country": "Canada", "region": "AMER", "pue": 1.13, "racks": 1400, "status": "operational", "lat": 45.5017, "lng": -73.5673},
    {"id": "scl-01", "code": "SCL-1", "name": "Santiago Quilicura DC", "city": "Santiago", "country": "Chile", "region": "LATAM", "pue": 1.24, "racks": 750, "status": "operational", "lat": -33.4489, "lng": -70.6693},
    {"id": "arn-01", "code": "ARN-1", "name": "Stockholm Nordic Eco DC", "city": "Stockholm", "country": "Sweden", "region": "EMEA", "pue": 1.12, "racks": 1100, "status": "operational", "lat": 59.3293, "lng": 18.0686},
    {"id": "mel-01", "code": "MEL-1", "name": "Melbourne Port Phillip DC", "city": "Melbourne", "country": "Australia", "region": "APAC", "pue": 1.21, "racks": 850, "status": "operational", "lat": -37.8136, "lng": 144.9631},
    {"id": "ord-01", "code": "ORD-1", "name": "Chicago Elk Grove DC", "city": "Chicago", "country": "USA", "region": "AMER", "pue": 1.17, "racks": 2400, "status": "operational", "lat": 41.8781, "lng": -87.6298}
]

def export_as_python_script(shortcuts):
    """
    Generate Python code snippet that users can copy to run automated tasks or open portal links.
    """
    dc_count = len(DATACENTERS)
    shortcuts_json = json.dumps(shortcuts, ensure_ascii=False, indent=4)

    code = f'''# Python Automated Launcher for 28 Global Data Centers Operations Portal
# Generated by Global DC Operations Portal (Python Backend)

import webbrowser
import sys
import json

SHORTCUTS = {shortcuts_json}

DATACENTERS_COUNT = {dc_count}

def list_shortcuts():
    print(f"=== Global Data Center Portal ({{DATACENTERS_COUNT}} DCs) ===")
    for idx, item in enumerate(SHORTCUTS, 1):
        print(f"[{{idx}}] {{item.get('name')}} -> {{item.get('url')}} ({{item.get('category', 'General')}})")

def open_shortcut(name_or_index):
    target = None
    if str(name_or_index).isdigit():
        idx = int(name_or_index) - 1
        if 0 <= idx < len(SHORTCUTS):
            target = SHORTCUTS[idx]
    else:
        for s in SHORTCUTS:
            if name_or_index.lower() in s.get('name', '').lower():
                target = s
                break
    
    if target:
        print(f"Opening {{target['name']}}: {{target['url']}}")
        webbrowser.open(target['url'])
    else:
        print(f"No matching service found for: {{name_or_index}}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        open_shortcut(sys.argv[1])
    else:
        list_shortcuts()
'''
    return code

def main():
    action = sys.argv[1] if len(sys.argv) > 1 else "info"
    
    if action == "datacenters":
        print(json.dumps(DATACENTERS, ensure_ascii=False, indent=2))
    elif action == "summary":
        summary = {
            "total_datacenters": len(DATACENTERS),
            "regions": {
                "APAC": len([d for d in DATACENTERS if d["region"] == "APAC"]),
                "EMEA": len([d for d in DATACENTERS if d["region"] == "EMEA"]),
                "AMER": len([d for d in DATACENTERS if d["region"] == "AMER"]),
                "LATAM": len([d for d in DATACENTERS if d["region"] == "LATAM"])
            },
            "avg_pue": round(sum(d["pue"] for d in DATACENTERS) / len(DATACENTERS), 2),
            "total_racks": sum(d["racks"] for d in DATACENTERS),
            "operational_status": "All 28 Data Centers Active"
        }
        print(json.dumps(summary, ensure_ascii=False, indent=2))
    elif action == "export_script":
        raw_shortcuts = sys.argv[2] if len(sys.argv) > 2 else "[]"
        try:
            shortcuts = json.loads(raw_shortcuts)
        except Exception:
            shortcuts = []
        print(export_as_python_script(shortcuts))
    else:
        print(json.dumps({"status": "active", "datacenters_registered": 28, "python_version": sys.version}))

if __name__ == "__main__":
    main()
