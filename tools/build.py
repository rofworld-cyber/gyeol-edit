"""data/products.json → data/products.js + index.html의 구조화 데이터(JSON-LD).
실행: python tools/build.py          (다시 만들기)
      python tools/build.py --check  (원본과 다르면 종료 코드 1)
가격·평점·후기·재고는 확인하지 않은 값이므로 구조화 데이터에 넣지 않는다."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://rofworld-cyber.github.io/gyeol-edit/"
MARK = re.compile(r"(<!-- jsonld:start -->\n).*?(  <!-- jsonld:end -->)", re.S)


def outputs():
    data = json.loads((ROOT / "data/products.json").read_text(encoding="utf-8"))
    brand = data["brand"]
    products = sorted(data["products"], key=lambda p: p["order"])
    ids = {p["id"] for p in products}
    assert len(ids) == len(products), "상품 id 중복"
    assert all(o["productId"] in ids for q in data["pickByNeed"] for o in q["options"]), "질문 카드가 없는 상품을 가리킴"
    for p in products:
        for pt in data["partners"]:
            url = p["links"][pt["id"]]
            assert not url or url.startswith(f"https://{pt['host']}/"), f"공식 링크가 아님: {p['id']} {pt['id']}"
    graph = {"@context": "https://schema.org", "@graph": [
        {"@type": "Organization", "@id": SITE + "#org", "name": brand["name"], "alternateName": brand["latin"], "url": SITE},
        {"@type": "WebSite", "@id": SITE + "#site", "name": brand["name"], "url": SITE, "inLanguage": "ko-KR", "publisher": {"@id": SITE + "#org"}},
        {"@type": "CollectionPage", "@id": SITE + "#page", "url": SITE, "name": brand["name"] + " 리빙·공예 열 가지",
         "description": brand["tagline"], "inLanguage": "ko-KR", "dateModified": data["meta"]["updatedAt"], "isPartOf": {"@id": SITE + "#site"},
         "mainEntity": {"@type": "ItemList", "numberOfItems": len(products), "itemListElement": [
             {"@type": "ListItem", "position": i, "name": p["name"], "description": p["verdict"], "url": SITE + "#" + p["id"]}
             for i, p in enumerate(products, 1)]}},
        {"@type": "FAQPage", "@id": SITE + "#faq-data", "isPartOf": {"@id": SITE + "#page"}, "mainEntity": [
            {"@type": "Question", "name": f["question"], "acceptedAnswer": {"@type": "Answer", "text": f["answer"]}} for f in data["faq"]]},
    ]}
    ld = json.dumps(graph, ensure_ascii=False).replace("<", "\\u003c")
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    html, n = MARK.subn(lambda m: f'{m[1]}  <script type="application/ld+json">{ld}</script>\n{m[2]}', html)
    assert n == 1, "index.html에 jsonld 표시가 없음"
    js = ("/* 자동 생성 파일입니다. data/products.json 을 고친 뒤 tools/build.py 로 다시 만드세요. */\nwindow.CATALOG_DATA = "
          + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")
    return {"data/products.js": js, "index.html": html}


if __name__ == "__main__":
    stale = [f for f, text in outputs().items() if (ROOT / f).read_text(encoding="utf-8") != text]
    if "--check" in sys.argv:
        sys.exit("다시 만들어야 함: " + ", ".join(stale) if stale else 0)
    for f, text in outputs().items():
        (ROOT / f).write_text(text, encoding="utf-8", newline="\n")
    print("갱신:", ", ".join(stale) or "없음")
