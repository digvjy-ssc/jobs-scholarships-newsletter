"""Builds checklist.pdf from index.html (deadlines) and tools/checklist.json (weekly and monthly steps).
Run from the repository folder: python3 tools/make_checklist.py   (needs: pip install reportlab)"""
import html, json, re
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas

NAVY, BLUE, RED, GREY, LINE = map(HexColor, ('#11164d', '#2331c9', '#c92a14', '#4a4f7d', '#c9cdf3'))
SITE = 'https://digvjy-ssc.github.io/jobs-scholarships-newsletter/'
W, H = A4
M = 46

def clean(t):
    t = html.unescape(re.sub(r'<[^>]+>', '', t)).replace('₹', 'Rs ')
    return re.sub(r'\s+', ' ', t).strip().encode('cp1252', 'replace').decode('cp1252')

page = open('index.html', encoding='utf-8').read()
steps = json.load(open('tools/checklist.json', encoding='utf-8'))
edition = clean(re.search(r'<title>.*?,\s*(.*?)</title>', page, re.S)[1])
block = page[page.index('<section id="deadlines"'):]
block = block[:block.index('</section>')]
rows = []
for cls, date, ref, name, tag in re.findall(r'<li class="(\w+)"><time[^>]*>(.*?)</time><a href="#([^"]+)">(.*?)</a><span class="tag">(.*?)</span>', block):
    if cls in ('now', 'check'):
        rows.append((clean(date), clean(name), clean(tag), ref))
if not rows:
    print('Note: no deadlines open to third-years were found on the page')

c = canvas.Canvas('checklist.pdf', pagesize=A4)
c.setTitle('Student checklist, ' + edition)
c.setAuthor('Jobs and Scholarships Newsletter')
n = 0

def wrap(text, font, size, width):
    lines, line = [], ''
    for word in text.split():
        trial = (line + ' ' + word).strip()
        if stringWidth(trial, font, size) > width and line:
            lines.append(line); line = word
        else:
            line = trial
    return lines + [line]

def box(x, y, label):
    global n
    n += 1
    c.acroForm.checkbox(name=f'tick{n}', tooltip=label[:90], x=x, y=y, size=13, borderWidth=1,
                        borderColor=NAVY, fillColor=white, textColor=BLUE, buttonStyle='check', forceBorder=True)

def footer(num):
    c.setFont('Helvetica', 9); c.setFillColor(GREY)
    c.drawString(M, 28, 'Dates can change. Check the official page before you apply. Never pay anyone who promises selection.')
    c.drawRightString(W - M, 28, f'Page {num} of 2')

def heading(y, text):
    c.setFillColor(BLUE); c.setFont('Helvetica-Bold', 14); c.drawString(M, y, text)
    c.setStrokeColor(LINE); c.setLineWidth(1); c.line(M, y - 6, W - M, y - 6)
    return y - 25

def item(y, text, size=11):
    lines = wrap(clean(text), 'Helvetica', size, W - 2 * M - 24)
    box(M, y - 2.5, clean(text))
    c.setFillColor(NAVY); c.setFont('Helvetica', size)
    for i, line in enumerate(lines):
        c.drawString(M + 24, y - i * 14, line)
    return y - len(lines) * 14 - 6

def field(name, x, y, w, tip):
    c.acroForm.textfield(name=name, tooltip=tip, x=x, y=y, width=w, height=20, borderWidth=0.7, fontSize=10,
                         borderColor=GREY, fillColor=white, textColor=NAVY, forceBorder=True)

# Page 1
c.setFillColor(NAVY); c.rect(0, H - 88, W, 88, stroke=0, fill=1)
c.setFillColor(white); c.setFont('Helvetica-Bold', 24); c.drawString(M, H - 44, 'Student checklist')
c.setFont('Helvetica', 11); c.drawString(M, H - 66, f'Jobs and Scholarships Newsletter, {edition} edition')
c.drawRightString(W - M, H - 66, 'Tick on screen or print')
c.linkURL(SITE, (M, H - 72, M + 300, H - 54))
y = heading(H - 116, 'My plan')
c.setFont('Helvetica', 10.5); c.setFillColor(NAVY)
c.drawString(M, y, 'My field'); field('field', M + 48, y - 6, 180, 'My field')
c.drawString(M + 250, y, 'My group activity'); field('activity', M + 340, y - 6, W - 2 * M - 340, 'My group activity')
y = heading(y - 38, 'Do this week')
for t in steps['this_week']:
    y = item(y, t)
y = heading(y - 12, 'Deadlines you can try for')
for date, name, tag, ref in rows[:7]:
    box(M, y - 2.5, name)
    c.setFillColor(RED); c.setFont('Helvetica-Bold', 11); c.drawString(M + 24, y, date)
    c.setFillColor(BLUE); c.setFont('Helvetica-Bold', 11); c.drawString(M + 108, y, name)
    c.linkURL(SITE + '#' + ref, (M + 108, y - 3, M + 108 + stringWidth(name, 'Helvetica-Bold', 11), y + 10))
    c.setFillColor(GREY); c.setFont('Helvetica', 9.5); c.drawString(M + 108, y - 13, tag)
    y -= 32
y = heading(y - 10, 'My top three')
for i in range(3):
    c.setFillColor(NAVY); c.setFont('Helvetica', 10.5); c.drawString(M, y, f'{i + 1}.')
    field(f'target{i + 1}', M + 16, y - 6, 330, f'Target {i + 1}')
    c.setFillColor(NAVY); c.drawString(M + 360, y, 'Due'); field(f'due{i + 1}', M + 385, y - 6, W - 2 * M - 385, f'Due date {i + 1}')
    y -= 28
assert y > 40, 'Page 1 is too full: shorten this_week'
footer(1); c.showPage()

# Page 2
y = heading(H - 56, 'Keep these ready')
for t in ('Marksheets for every semester, plus Class X and XII', 'One-page CV and a short letter you can adapt',
          'College ID, photo, and a passport if you plan to go abroad', 'Two people who have agreed to give references'):
    y = item(y, t)
y = heading(y - 12, 'Plan ahead')
for title, tasks in steps['months']:
    c.setFillColor(NAVY); c.setFont('Helvetica-Bold', 11.5); c.drawString(M, y, clean(title)); y -= 19
    for t in tasks:
        y = item(y, t)
    y -= 5
y = heading(y - 8, 'Beyond study')
for t in ('Join one group activity: a competition, volunteering, a sport, music or a club',
          'Note one real problem you noticed, and who it affects', 'Keep one evening a week free from study'):
    y = item(y, t)
y = heading(y - 12, 'Before you send any form')
for t in ('I read the official page, not only a job site', 'My year, branch and marks fit the rules', 'I saved a copy of what I sent'):
    y = item(y, t)
assert y > 40, 'Page 2 is too full: shorten months'
footer(2); c.save()
print(f'checklist.pdf: {len(rows)} deadlines, {n} tick boxes')
