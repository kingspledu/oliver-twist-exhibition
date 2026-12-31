import re
import json
from pathlib import Path

root = Path(r"C:\Users\고보민\.gemini\antigravity\scratch\oliver-twist-exhibition")
text = (root / "data" / "oliver_twist.txt").read_text(encoding="utf-8-sig")

start = text.find("CHAPTER I.")
start2 = text.find("CHAPTER I.", start + 20)
if start2 != -1:
    start = start2
end = text.find("*** END OF THE PROJECT GUTENBERG")
body = text[start:end] if end != -1 else text[start:]

pattern = re.compile(r"^\s*(CHAPTER [IVXLCDM]+\.)\s*\n+([^\n]+(?:\n[^\n]+)*?)(?=\n\n)", re.MULTILINE)
matches = list(pattern.finditer(body))
print("Chapters found:", len(matches))

characters = {
    "Oliver": ["Oliver", "Twist"],
    "Fagin": ["Fagin"],
    "Dodger": ["Dodger", "Dawkins"],
    "Nancy": ["Nancy"],
    "Sikes": ["Sikes", "Bill"],
    "Brownlow": ["Brownlow"],
    "Bumble": ["Bumble"],
    "Rose": ["Rose", "Maylie"],
    "Monks": ["Monks"],
    "Charley": ["Charley", "Bates"],
    "Grimwig": ["Grimwig"],
    "Noah": ["Noah", "Claypole"],
    "Sowerberry": ["Sowerberry"],
    "Fang": ["Fang"],
    "Losberne": ["Losberne"],
    "Giles": ["Giles"],
    "Toby": ["Crackit", "Toby"],
    "Corney": ["Corney"],
    "Bedwin": ["Bedwin"],
    "Bullseye": ["dog", "Bull"],
}

chapters = []
total_words = 0
char_totals = {k: 0 for k in characters}

for i, m in enumerate(matches):
    c_start = m.end()
    c_end = matches[i + 1].start() if i + 1 < len(matches) else len(body)
    c_text = body[c_start:c_end].strip()
    words = re.findall(r"[A-Za-z']+", c_text)
    wc = len(words)
    total_words += wc
    title = " ".join(m.group(2).split())
    c_chars = {}
    for ck, kws in characters.items():
        cnt = sum(len(re.findall(r"\b" + re.escape(kw) + r"\b", c_text)) for kw in kws)
        if cnt > 0:
            c_chars[ck] = cnt
            char_totals[ck] += cnt
    paras = [p.strip().replace("\n", " ") for p in c_text.split("\n\n") if len(p.strip()) > 40]
    snippet = paras[0][:240] if paras else ""
    chapters.append({
        "num": i + 1,
        "roman": m.group(1),
        "title": title,
        "words": wc,
        "chars": c_chars,
        "snippet": snippet,
    })

out = {
    "total_chapters": len(chapters),
    "total_words": total_words,
    "character_totals": dict(sorted(char_totals.items(), key=lambda x: -x[1])),
    "chapters": chapters,
}

(root / "data" / "oliver_analysis.json").write_text(
    json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8"
)

print("Total words:", total_words)
print("Top chars:", list(out["character_totals"].items())[:12])
longest = max(chapters, key=lambda x: x["words"])
shortest = min(chapters, key=lambda x: x["words"])
print(f"Longest: Ch.{longest['num']} ({longest['words']} words) - {longest['title']}")
print(f"Shortest: Ch.{shortest['num']} ({shortest['words']} words) - {shortest['title']}")
