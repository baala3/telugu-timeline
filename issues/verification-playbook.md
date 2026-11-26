# Verification playbook

How events 1-10 were verified, written down so the next batches match them.
[AGENTS.md](../AGENTS.md) section 6 has the rules; this file has the method and the tools.
Read events 1-10 in `data/events/00-dravidian-roots.yaml` and `data/events/01-prakrit-age.yaml` before you start: they are the standard to match.

## The standard

The website is modelled on <https://timeline.tryambakmedia.in/>.
Open it and click a few events to see the target: a few short paragraphs, a picture with its credit, background notes for a newcomer, and every claim tied to a source.

A verified event has:

- a `summary` of two to four short paragraphs (separated by a blank line inside `>-`), one sentence per line, specific and plain, with quotations where the source has a memorable phrase;
- `region`, a few words on where it happened;
- `terms`, keys into `data/glossary.yaml` for anything a newcomer would need explained (add new terms there: two or three plain sentences, and every term must be used);
- `image`, when Wikimedia Commons has a fitting file with a clear licence;
- `variants` for every real disagreement between sources, each with its own source;
- a `loc` on every citation, variants included, and `status: verified` with `verified_on: YYYY-MM-DD`.

## Rules that are easy to get wrong

- **Cite only what you read.** A source you could not open is not a citation of a verified event. Move it to `reading` (further reading), and find an openly readable source for the claim.
- **If a claim cannot be confirmed, remove it or move it into a variant** with the source that does make it. Events 1-10 lost several confident-sounding claims this way. That is the point of the work.
- **Dates and names follow the sources.** Several dates changed in batch 2 (Aśoka's edict to c. 257 BCE, the Sātavāhana names to c. 140 CE). When you change a `year`, check the event still falls inside its era and that the file stays in year order (`npm run check` will tell you).
- **Diacritics follow the convention already in the data:** ISO 15919 style (ā, ē, ō, ṭ, ḍ, ṇ, ḷ, ś, ṣ, c for చ). Telugu in `te` fields must be Telugu script.
- **Wikipedia is a Reference, not scholarship.** It is fine to cite it, but pin the exact revision you read: `https://en.wikipedia.org/w/index.php?title=<Title>&oldid=<revid>`, with `kind: reference` and a `short` of `Wikipedia: <Title>`. Prefer a primary edition or a scholarly article when one is openly readable.
- **Prefer open copies for `url`:** archive.org, Perseus, GRETIL, DSAL, Wikisource, journal DOIs with open access.
- **Every source must be cited or read by some event.** If you remove the last citation of a source, delete the source too.
- **Never edit generated files:** `TIMELINE.md`, `timeline/`, `SOURCES.md`, `data/events.jsonl`, the contents blocks. Run `npm run generate`.
- **Fix the corpus too.** Each event's `detail` document makes the same claims in bullets. Update those bullets to match what you verified, with the same sources and `loc`s.

## Finding and reading sources

All of these work from a shell with `curl`.
Send a generic User-Agent such as `telugu-timeline-research/0.1`; never put personal details in requests.
Put downloads in a scratch directory, not in the repo.

### archive.org full text

Old editions of inscriptions (Epigraphia Indica, South Indian Inscriptions, Hyderabad Archaeological Series), Telugu classics from the Digital Library of India (`in.ernet.dli.2015.*`), and 19th-century grammars are on archive.org.

```sh
# search
curl -s "https://archive.org/advancedsearch.php?q=title%3A(epigraphia+indica)+AND+mediatype%3Atexts&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=50&output=json"
# list an item's files, then fetch the OCR text
curl -s "https://archive.org/metadata/<identifier>" | python3 -c "import json,sys;[print(f['name']) for f in json.load(sys.stdin)['files']]"
curl -sL "https://archive.org/download/<identifier>/<name>_djvu.txt" -o text.txt
```

Page numbers come from the running heads in the OCR text; cite them as printed (`p. 48`), not as scan numbers.
OCR of Telugu script is often unusable; say so rather than quote garbled text.

Known useful items:

- `in.ernet.dli.2015.493129`: Budaraju Radhakrishna, *Early Telugu Inscriptions* (1971), source key `budaraju1971`. It prints the text of every Telugu inscription up to about 1100 CE (the A series, numbered) and lists Telugu words in earlier Prakrit records (the B series), with a glossary and a bibliography of first editions. Its introduction (pages in roman numerals) discusses dates and readings. It is the first place to look for anything in the Inscriptional Age.
- `epigraphiaindica02bhan` and the other *Epigraphia Indica* volumes: first editions of many inscriptions. Budaraju's bibliography tells you which volume.

### Wikipedia, with the revision id

```sh
curl -s -G "https://en.wikipedia.org/w/api.php" --data-urlencode "action=query" --data-urlencode "format=json" \
  --data-urlencode "prop=revisions|extracts" --data-urlencode "rvprop=ids" --data-urlencode "explaintext=1" \
  --data-urlencode "titles=Old Telugu" -H "User-Agent: telugu-timeline-research/0.1"
```

The same works for `te.wikipedia.org` (cite it as `తెలుగు వికీపీడియా: <title>` with its oldid).

### Other open sources that worked

- DSAL, the Dravidian Etymological Dictionary (key `burrow-emeneau1984`): `https://dsal.uchicago.edu/cgi-bin/app/burrow_query.py?qs=<word>&searchhws=yes`
- GRETIL for Sanskrit and Prakrit texts (via web.archive.org if the live site fails).
- Europe PMC and journal sites for open-access articles.
- Telugu Wikisource (`te.wikisource.org`) for classical Telugu texts.
- For modern events: India Code (`indiacode.nic.in`) for Acts, the Press Information Bureau (`pib.gov.in`) for government announcements, the Census of India language tables, the Unicode charts, the Bharatiya Jnanpith site.

### Images from Wikimedia Commons

Search, then check the licence of the file you choose:

```sh
commons_search() {  # usage: commons_search "nagarjunakonda inscription"
  curl -s -G "https://commons.wikimedia.org/w/api.php" -H "User-Agent: telugu-timeline-research/0.1" \
    --data-urlencode "action=query" --data-urlencode "format=json" --data-urlencode "generator=search" \
    --data-urlencode "gsrnamespace=6" --data-urlencode "gsrlimit=12" --data-urlencode "gsrsearch=$1" \
    --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=extmetadata|size" | python3 -c "
import json,sys,re
d=json.load(sys.stdin)
for p in d.get('query',{}).get('pages',{}).values():
  ii=p['imageinfo'][0];m=ii['extmetadata']
  g=lambda k: re.sub(r'<[^>]+>','',m.get(k,{}).get('value',''))[:80]
  print(p['title'],'|',ii['width'],'x',ii['height'],'|',g('LicenseShortName'),'|',g('Artist'))"
}
commons_info() {  # usage: commons_info "File:Example.jpg"
  curl -s -G "https://commons.wikimedia.org/w/api.php" -H "User-Agent: telugu-timeline-research/0.1" \
    --data-urlencode "action=query" --data-urlencode "format=json" --data-urlencode "titles=$1" \
    --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=extmetadata|size" | python3 -c "
import json,sys,re,html
d=json.load(sys.stdin)
for p in d['query']['pages'].values():
  if 'imageinfo' not in p: print('MISSING',p['title']);continue
  ii=p['imageinfo'][0];m=ii['extmetadata']
  g=lambda k: html.unescape(re.sub(r'<[^>]+>','',m.get(k,{}).get('value','')))[:300]
  print(p['title']);print(' size',ii['width'],ii['height'])
  for k in ['ImageDescription','Artist','Credit','LicenseShortName','LicenseUrl','DateTimeOriginal']: print(' ',k,':',g(k))"
}
```

- Use only files whose licence is public domain, CC0, CC BY or CC BY-SA. `credit` is the artist as Commons gives it; `license` is the short name (`CC BY-SA 4.0`, `Public domain`).
- Download the thumbnail (`https://commons.wikimedia.org/wiki/Special:FilePath/<file>?width=720`) and look at it before choosing: it must show what the caption says.
- A caption is one sentence saying what the picture shows and how it relates to the event, without claiming more than the file page says.
- No image is better than a loosely related one. Events 1-10 have images on 9 of 10.

## Checking the result

1. `npm run generate`, then `npm run verify` (data checks, unit tests, type check, build, and a check of the built site).
2. Look at each event in the browser: `cd site && npx astro preview --port 4329`, then open `http://localhost:4329/#<event-id>`.
   Check at desktop width and at 390 px: the image loads and is not cropped badly, the credit line wraps cleanly, the paragraphs, background notes and source groups (Primary sources, Scholarship, Reference, Further reading) render, related moments look sensible, and nothing overflows.
   If issue 016 is done, run the E2E tests instead of checking by hand, and add any new check this batch needed.
   Stop the preview afterwards by its process id; do not `pkill -f` a pattern that also matches your own shell command.
3. Fix anything that looks off, even if it is not from your batch.

## Committing

One commit per batch of five, with the subject the issue gives, for example `Verify events 11-15: Nāgārjunakoṇḍa to the Eastern Cāḷukyas`.
The body lists, per event, what was checked against what, and anything corrected, removed or moved to a variant.
Include the issue file's status change in the same commit.
UI fixes found along the way go in their own commit.
