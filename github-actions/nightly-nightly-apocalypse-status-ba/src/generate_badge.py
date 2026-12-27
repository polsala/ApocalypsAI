import argparse
import os

def create_badge(vault: str, radiation: str) -> str:
    colors = {
        "low": "#4c1",
        "medium": "#dfb156",
        "critical": "#e05d44"
    }
    color = colors.get(radiation.lower(), "#555")
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="140" height="20">
  <linearGradient id="b" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <mask id="a">
    <rect width="140" height="20" rx="3" fill="#fff"/>
  </mask>
  <g mask="url(#a)">
    <path fill="#555" d="M0 0h65v20H0z"/>
    <path fill="{color}" d="M65 0h75v20H65z"/>
    <path fill="url(#b)" d="M0 0h140v20H0z"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="DejaVu Sans,Verdana,Geneva,sans-serif" font-size="11">
    <text x="32.5" y="15" fill="#010101" fill-opacity=".3">vault</text>
    <text x="32.5" y="14">{vault}</text>
    <text x="102.5" y="15" fill="#010101" fill-opacity=".3">rads: {radiation}</text>
    <text x="102.5" y="14">rads: {radiation}</text>
  </g>
</svg>'''
    return svg

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--vault', default='Vault-101')
    parser.add_argument('--radiation', default='low')
    parser.add_argument('--output', default='survival-badge.svg')
    args = parser.parse_args()
    
    badge_content = create_badge(args.vault, args.radiation)
    os.makedirs(os.path.dirname(args.output) if os.path.dirname(args.output) else '.', exist_ok=True)
    with open(args.output, 'w') as f:
        f.write(badge_content)
    print(f"Successfully generated badge at {args.output}")
