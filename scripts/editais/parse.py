import re, json, sys, unicodedata

UP = "A-ZÁÉÍÓÚÂÊÔÃÕÇÀÜ"

def clean_lines(lines):
    out = []
    for l in lines:
        s = l.replace("\f", "").strip()
        if not s: continue
        if re.fullmatch(r"\d{1,3}", s): continue
        if s in ("PÚBLICA", "PÚBLICO", "INFORMAÇÃO PÚBLICA"): continue
        if s.startswith("PETRÓLEO BRASILEIRO S.A") and len(s) < 50: continue
        if re.fullmatch(r"PSP RH \d{4}(\.\d)?", s): continue
        out.append(s)
    return out

def join(lines):
    t = " ".join(lines)
    t = re.sub(r"(\w)- (\w)", r"\1-\2", t)
    t = re.sub(r"\s+", " ", t)
    t = t.replace("Reconhecimento de 33 tipos", "Reconhecimento de tipos")
    return t.strip()

def split_topics(body):
    body = body.strip().rstrip(".").strip()
    title = None
    m = re.match(r"^([^0-9]{3,120}?):\s*(?=1\.?\s*[" + UP + r"])", body)
    if m:
        title = m.group(1).strip()
        body = body[m.end():]
    pat = re.compile(r"(?:^|(?<=[.;:]))\s*(\d{1,2}(?:\.\d{1,2})?)\.?\s*(?=[" + UP + r"])")
    starts = list(pat.finditer(body))
    topics = []
    if len(starts) >= 2 and starts[0].start() <= 2:
        for i, s in enumerate(starts):
            end = starts[i + 1].start() if i + 1 < len(starts) else len(body)
            txt = body[s.end():end].strip().strip(";").strip()
            txt = re.sub(r"\.\s*$", "", txt)
            if txt:
                topics.append(f"{s.group(1)} {txt}")
    else:
        parts = [p.strip(" .") for p in re.split(r";\s*|\.;\s*", body) if p.strip(" .")]
        topics = parts
    return title, topics

def parse_basicos(text):
    # disciplines: uppercase headings
    pat = re.compile(r"([" + UP + r"][" + UP + r" ]{4,40}?):?\s+(?=1\s)")
    ms = list(pat.finditer(text))
    out = []
    for i, m in enumerate(ms):
        end = ms[i + 1].start() if i + 1 < len(ms) else len(text)
        name = m.group(1).strip().title().replace(" De ", " de ").replace(" E ", " e ")
        _, topics = split_topics(text[m.end():end])
        out.append({"nome": name, "tipo": "basico", "topicos": topics})
    return out

ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4}

def parse_especificos(text):
    chunks = re.split(r"(?=ÊNFASE \d+:)", text)
    res = {}
    for c in chunks:
        m = re.match(r"ÊNFASE (\d+):\s*(.*?)\s*–\s*BLOCO I\s*:", c)
        if not m: continue
        num = int(m.group(1))
        rest = c[m.end() - len("BLOCO I:") - 0:]
        rest = c[c.index("BLOCO I", m.start()) :]
        blocks = re.split(r"BLOCO (I{1,3}|IV)\s*:?\s*(?=\d|[A-ZÁÉÍÓÚ])", rest)
        discs = []
        for j in range(1, len(blocks), 2):
            roman = blocks[j]; body = blocks[j + 1]
            title, topics = split_topics(body)
            nome = f"Bloco {roman}" + (f" — {title}" if title else "")
            discs.append({"nome": nome, "tipo": "especifico", "topicos": topics})
        res[num] = {"tituloAnexo": m.group(2), "disciplinas": discs}
    return res

def parse_anexo_enfases(text):
    # returns num -> {nome, requisito, sintese}
    chunks = re.split(r"(?=\b1\.(?:2\.)?\d+ ÊNFASE \d+:)", text)
    res = {}
    for c in chunks:
        m = re.match(r"1\.(?:2\.)?\d+ ÊNFASE (\d+):\s*(.*?)\s*REQUISITOS?:", c)
        if not m: continue
        num = int(m.group(1)); nome = m.group(2).strip()
        req = re.search(r"REQUISITOS?:\s*(.*?)(?=SÍNTESE DAS ATRIBUIÇÕES|$)", c).group(1)
        sint = re.search(r"SÍNTESE DAS ATRIBUIÇÕES:\s*(.*)$", c)
        sint = sint.group(1).strip() if sint else ""
        sint = re.split(r"\s(?:1\.\d+ ÊNFASE|ANEXO|2 CARGO|\d \w+ CARGO)", sint)[0].strip()
        req_short = re.split(r",? ministrado por|,? reconhecido pelo|,? devidamente reconhecid|, fornecido por", req)[0].strip()
        registro = "Registro no respectivo Conselho de Classe" in req
        res[num] = {"nome": nome, "requisito": req_short, "registro": registro, "sintese": sint, "requisitoCompleto": req.strip()}
    return res

def slice_between(lines, start_pat, end_pat, start_from=0):
    s = next(i for i in range(start_from, len(lines)) if re.search(start_pat, lines[i]))
    e = next(i for i in range(s + 1, len(lines)) if re.search(end_pat, lines[i]))
    return lines[s:e]

def main(path, anexo_enf, anexo_obj, next_anexo):
    lines = open(path, encoding="utf-8").read().split("\n")
    enf_lines = clean_lines(slice_between(lines, anexo_enf, anexo_obj))
    obj_lines = clean_lines(slice_between(lines, anexo_obj, next_anexo, start_from=lines.index(next(l for l in lines if re.search(anexo_obj, l)))))
    enf = parse_anexo_enfases(join(enf_lines))
    obj = join(obj_lines)
    bas_txt = obj.split("CONHECIMENTOS BÁSICOS", 1)[1].split("CONHECIMENTOS ESPECÍFICOS", 1)[0]
    esp_txt = obj.split("CONHECIMENTOS ESPECÍFICOS", 1)[1]
    out = {"basicos": parse_basicos(bas_txt), "enfases": enf, "especificos": parse_especificos(esp_txt)}
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main(*sys.argv[1:5])
