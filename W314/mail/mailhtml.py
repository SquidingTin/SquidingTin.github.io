import json
from textwrap import indent
from collections import defaultdict
import pyperclip
import re

MAIL_FILE = "mail.json"

CATEGORIES = [
    ("all", "All Mail"),
    ("news", "News"),
    ("updates", "Updates"),
    ("promotional", "Promotional"),
    ("spam", "Spam"),
    ("trash", "Trash"),
]

base_replacements = {
    # Time
    "sec": "second",
    "secs": "seconds",
    "min": "minute",
    "mins": "minutes",
    "hr": "hour",
    "hrs": "hours",

    # Numbers / abbreviations
    "1st": "first",
    "2nd": "second",
    "3rd": "third",
    "4th": "fourth",

    # Contractions
    "cant": "can't",
    "couldnt": "couldn't",
    "didnt": "didn't",
    "doesnt": "doesn't",
    "dont": "don't",
    "hadnt": "hadn't",
    "hasnt": "hasn't",
    "havent": "haven't",
    "isnt": "isn't",
    "its": "it's",
    "shouldnt": "shouldn't",
    "wasnt": "wasn't",
    "werent": "weren't",
    "wont": "won't",
    "wouldnt": "wouldn't",
    "youre": "you're",
    "im": "I'm",
    "ive": "I've",
    "id": "I'd",

    # Common spelling mistakes
    "teh": "the",
    "recieve": "receive",
    "adress": "address",
    "seperate": "separate",
    "occured": "occurred",
    "truely": "truly",
    "definately": "definitely",
    "wich": "which",
    "becuase": "because",
    "enviroment": "environment",
    "statment": "statement",
    "mision": "mission",
    "opertion": "operation",
    "reprot": "report",
    "sucess": "success",
    "succesful": "successful",
    "untill": "until",
    "wierd": "weird",
    "agian": "again",
    "alot": "a lot",
    "thier": "their",
    "goverment": "government",
    "finaly": "finally",
    "embarass": "embarrass",

    # Short forms
    "info": "information",
    "informtion": "information",
    "env": "environment",
    "stat": "status",
    "mats": "resources",
    "msg": "message",
    "msgs": "messages",
    "img": "image",
    "imgs": "images",
    "pic": "picture",
    "pics": "pictures",
    "vid": "video",
    "vids": "videos",
    "cfg": "configuration",
    "configs": "configurations",
    "repo": "repository",
    "repos": "repositories",
    "dev": "developer",
    "devs": "developers",
    "admin": "administrator",
    "admins": "administrators",

    # Misc.
    "pls": "please",
    "plz": "please",
    "thx": "thanks",
    "ty": "thank you",
    "asap": "as soon as possible",
}

# =========================
# HELPERS
# =========================

def apply_replacements(text):
    for old, new in base_replacements.items():
        text = re.sub(
            rf"\b{re.escape(old)}\b",
            new,
            text,
            flags=re.IGNORECASE
        )
    return text
    
def normalize_sub(sub):
    return "_".join(sub.strip().split())


# =========================
# EXCLUDED SUBCATEGORIES
# =========================

EXCLUDED_SUBCATEGORIES = {
    normalize_sub(x) for x in {
        "Squid",
        "Buckle",
        "W 3.14 Team"
    }
}


# =========================
# LOAD MAILS
# =========================

def load_mails():
    with open(MAIL_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)

    for i, m in enumerate(data, start=1):
        m["id"] = f"m{i}"

    return data


# =========================
# LINK PARSER
# =========================

def parse_custom_links(text):
    result = []
    i = 0

    while i < len(text):
        if text[i] == "[":
            end = text.find("]", i)
            if end != -1:
                segment = text[i + 1:end]

                last_space = segment.rfind(" ")
                if last_space != -1:
                    link_text = segment[:last_space]
                    url = segment[last_space + 1:]

                    result.append(f'<a href="{url}">{link_text}</a>')
                    i = end + 1
                    continue

        result.append(text[i])
        i += 1


    text = "".join(result)

    text = text.replace("''", '"')


        # ~~strikethrough~~
    text = re.sub(
        r"~~(.*?)~~",
        r"<s>\1</s>",
        text,
        flags=re.DOTALL
    )

    # Markdown headings
    text = re.sub(
        r"^### (.+)$",
        r"<h3>\1</h3>",
        text,
        flags=re.MULTILINE
    )

    text = re.sub(
        r"^## (.+)$",
        r"<h2>\1</h2>",
        text,
        flags=re.MULTILINE
    )

    text = re.sub(
        r"^# (.+)$",
        r"<h1>\1</h1>",
        text,
        flags=re.MULTILINE
    )
    
    text = text.replace("\n", "<br>")

    return text

# =========================
# SUBCATEGORIES
# =========================

def extract_subcategories(mails):
    counts = defaultdict(int)
    order = []

    for m in mails:
        if m.get("category") in ("trash", "spam"):
            continue

        sub = m.get("sub")
        if not sub:
            continue

        safe = normalize_sub(sub)

        if safe in EXCLUDED_SUBCATEGORIES:
            continue

        counts[safe] += 1
        if safe not in order:
            order.append(safe)

    return [s for s in order if counts[s] > 1]


# =========================
# INPUTS
# =========================

def generate_category_inputs(subs):
    html = []

    for category, _ in CATEGORIES:
        checked = " checked" if category == "all" else ""
        html.append(f'<input type="radio" name="category" id="cat-{category}"{checked}>')

    for sub in subs:
        html.append(f'<input type="radio" name="category" id="sub-{sub}">')

    return "\n".join(html)


def generate_category_buttons(subs):
    html = []

    html.extend(
        f'<label for="cat-{c}">{label}</label>'
        for c, label in CATEGORIES
    )

    html.extend(
        f'<label class="sub-label" for="sub-{s}">{s.replace("_", " ")}</label>'
        for s in subs
    )

    return "\n".join(html)


def generate_mail_inputs(mails):
    html = ['<input type="radio" name="mail" id="none" checked>']

    for m in mails:
        html.append(f'<input type="radio" name="mail" id="{m["id"]}">')

    return "\n".join(html)


# =========================
# INBOX
# =========================

def generate_inbox(mails):
    blocks = []

    for m in mails:
        cat = m.get("category", "updates")

        sub_raw = apply_replacements(m.get("sub", ""))
        sub = normalize_sub(sub_raw) if sub_raw else ""

        if sub in EXCLUDED_SUBCATEGORIES:
            sub = ""

        classes = cat
        if sub:
            classes += f" {sub}"

        blocks.append(f"""
<label class="mail {classes}" for="{m['id']}">
    <div class="mail-title">{apply_replacements(m['title'])}</div>
    <div class="mail-sub">{sub_raw}</div>
</label>
""".strip())

    return "\n\n".join(blocks)


# =========================
# VIEWER
# =========================

def generate_viewer(mails):
    panels = ["""
<div class="viewer-panel default">
    <h2>Inbox</h2>
    <p>Select a message.</p>
</div>
""".strip()]

    for m in mails:
        title = apply_replacements(m["title"])
        viewer_title = apply_replacements(m.get("viewerTitle", title))

        content = apply_replacements(m["content"].strip())
        content = parse_custom_links(content)

        images_html = ""
        if m.get("images"):
            image_location = m.get("imageLocation", "Top").lower()

            if image_location == "left":
                image_width = "100%"
            elif image_location == "right":
                image_width = "100%"
            elif image_location == "bottom":
                image_width = "33%"
            else:  # top
                image_width = "33%"

            images_html = "\n".join(
                f'<img data-src="{img}" style="width:{image_width}; height:auto; object-fit:cover;">'
                for img in m["images"]
            )


        if images_html:
            if image_location == "left":
                body_html = f"""
<div class="mail-layout side">
    <div class="mail-images left">
        {images_html}
    </div>
    <div class="mail-content">
{indent(content, "        ")}
    </div>
</div>
"""
            elif image_location == "right":
                body_html = f"""
<div class="mail-layout side">
    <div class="mail-content">
{indent(content, "        ")}
    </div>
    <div class="mail-images right">
        {images_html}
    </div>
</div>
"""
            elif image_location == "bottom":
                body_html = f"""
<div class="mail-content">
{indent(content, "    ")}
</div>

<div class="mail-images bottom">
    {images_html}
</div>
"""
            else:  # Top (default)
                body_html = f"""
<div class="mail-images top">
    {images_html}
</div>

<div class="mail-content">
{indent(content, "    ")}
</div>
"""
        else:
            body_html = f"""
<div class="mail-content">
{indent(content, "    ")}
</div>
"""

        panels.append(f"""
<div class="viewer-panel {m['id']}">
    <h2>{viewer_title}</h2>

    {body_html}
</div>
""".strip())

    return "\n\n".join(panels)

# =========================
# CSS
# =========================

def generate_css(mails, subs):
    css = []

    css.append("""
<style>
body {
    margin: 0;
    font-family: "Courier New", monospace;
    background: #3b2f2f;
    color: white;
    background-image: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url("blocks/Ender_Chest_top_block.png");
    background-size: 64px 64px;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    overflow: hidden;
}

.mailbox {
    width: 90vw;
    height: 80vh;
    background: rgba(0,0,0,0.6);
    border: 4px solid #2e7d32;
    display: flex;
    overflow: hidden;
    align-items: stretch;
}

input[type="radio"] {
    display: none;
}

.categories {
    width: 180px;
    border-right: 3px solid #1b5e20;
    background: rgba(0,0,0,0.3);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    height: 100%;
}

.categories label {
    padding: 15px;
    cursor: pointer;
    border-bottom: 1px solid #2e7d32;
}

.categories label:hover {
    background: rgba(46,125,50,0.4);
}

.categories label.sub-label {
    padding: 5px !important;
    padding-left: 10px;
    font-size: 13px;
}

.inbox {
    width: 300px;
    border-right: 3px solid #1b5e20;
    overflow-y: auto;
}

.mail {
    display: block;
    padding: 15px;
    cursor: pointer;
    border-bottom: 1px solid #2e7d32;
    background: rgba(0,0,0,0.15);
}

.mail:hover {
    background: rgba(46,125,50,0.4);
}

.mail-title { font-weight: bold; }
.mail-sub { color: #ccc; font-size: 14px; }

.viewer {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
}

.viewer-panel { display: none; }

h2 { color: #ff5555; margin-top: 0; }

.mail.spam { font-style: italic; }
.mail.trash { opacity: 0.6; font-style: italic; }

#none:checked ~ .viewer .default { display: block; }
.mail-images {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: flex-start;
}

/* SIDE LAYOUT (left/right image positioning) */
.mail-layout.side {
    display: flex;
    gap: 20px;
    align-items: flex-start;
}

/* IMAGE CONTAINERS */
.mail-images.left,
.mail-images.right {
    width: 35%;
    flex-shrink: 0;
}

.mail-images.left img,
.mail-images.right img {
    width: 100%;
    height: auto;
    object-fit: cover;
}

/* TOP / BOTTOM SPACING */
.mail-images.top {
    margin-bottom: 15px;
}

.mail-images.bottom {
    margin-top: 15px;
}

/* IMAGE STYLING */
.mail-images img {
    display: block;
    max-width: 100%;
    height: auto;
    margin-bottom: 10px;
}

/* CONTENT AREA */
.mail-content {
    flex: 1;
    min-width: 0;
}
""")

    for m in mails:
        css.append(f"""
#{m['id']}:checked ~ .viewer .{m['id']} {{
    display: block;
}}
""")

    css.append("""
#cat-all:checked ~ .inbox .mail {
    display: none;
}

#cat-all:checked ~ .inbox .mail:not(.spam):not(.trash) {
    display: block;
}
""")

    for category, _ in CATEGORIES:
        if category == "all":
            continue

        css.append(f"""
#cat-{category}:checked ~ .inbox .mail {{
    display: none;
}}

#cat-{category}:checked ~ .inbox .mail.{category} {{
    display: block;
}}
""")

    for sub in subs:
        css.append(f"""
#sub-{sub}:checked ~ .inbox .mail:not(.{sub}) {{
    display: none;
}}
""")

    css.append("</style>")
    return "\n".join(css)


# =========================
# BUILD HTML
# =========================

def build_html(mails):
    subs = extract_subcategories(mails)

    return f"""
{generate_css(mails, subs)}

<div class="mailbox">

{generate_category_inputs(subs)}
{generate_mail_inputs(mails)}

<div class="categories">
{indent(generate_category_buttons(subs), "    ")}
</div>

<div class="inbox">
{indent(generate_inbox(mails), "    ")}
</div>

<div class="viewer">
{indent(generate_viewer(mails), "    ")}
</div>

</div>

<script>
document.querySelectorAll('input[name="mail"]').forEach(function(input) {{
    input.addEventListener("change", function() {{
        if (input.id === "none") return;

        const panel = document.querySelector(
            ".viewer-panel." + input.id
        );

        if (!panel) return;

        panel.querySelectorAll("img[data-src]").forEach(function(img) {{
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
        }});
    }});
}});
</script>
"""


# =========================
# MAIN
# =========================

def main():
    mails = load_mails()
    html = build_html(mails).strip()

    js_output = f"""export const mail = {{
\thtml: `
<!DOCTYPE html>
<html>
<head>
{indent(html, "    ")}
</head>
<body>
</body>
</html>
`
}};"""

    with open(r"E:\Programs\Archive\Need to sort\idk\WIP\GitHub\Pages\W314\apps\mail.js", "w", encoding="utf-8") as f:
        f.write(js_output)
    pyperclip.copy(js_output)

    print(f"Generated {len(mails)} mails into mail.js")


if __name__ == "__main__":
    main()