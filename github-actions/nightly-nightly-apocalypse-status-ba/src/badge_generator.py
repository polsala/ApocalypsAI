import argparse
import os

SVG_TEMPLATE = '''<svg xmlns="http://www.w3.org/2000/svg" width="340" height="30" role="img" aria-label="Wasteland Status: {threat}">
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <clipPath id="r">
    <rect width="340" height="30" rx="3" fill="#fff"/>
  </clipPath>
  <g clip-path="url(#r)">
    <rect width="130" height="30" fill="#555"/>
    <rect x="130" width="210" height="30" fill="{color}"/>
    <rect width="340" height="30" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">
    <text x="65" y="20" fill="#010101" fill-opacity=".3">wasteland status</text>
    <text x="65" y="19">wasteland status</text>
    <text x="235" y="20" fill="#010101" fill-opacity=".3">{threat} | {anomaly}</text>
    <text x="235" y="19">{threat} | {anomaly}</text>
  </g>
</svg>
'''

def get_color(threat):
    t = threat.lower()
    if "catastrophic" in t:
        return "#b30000"
    elif "high" in t:
        return "#e65c00"
    elif "moderate" in t:
        return "#cca300"
    return "#2d862d"

def generate_badge(threat, anomaly, output_path):
    color = get_color(threat)
    svg_content = SVG_TEMPLATE.format(threat=threat, anomaly=anomaly, color=color)
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(svg_content)
    print(f"Successfully generated badge at {output_path}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--threat", default="Moderate")
    parser.add_argument("--anomaly", default="Void Echoes")
    parser.add_argument("--output", default="apocalypse-status.svg")
    args = parser.parse_args()
    generate_badge(args.threat, args.anomaly, args.output)
