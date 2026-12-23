import json, re, sys, unicodedata
dl, outdir = sys.argv[1], sys.argv[2]
tec = json.load(open(f"{dl}/tec.json")); sup = json.load(open(f"{dl}/sup.json"))
SMALL = {"de","do","da","dos","das","e","em"}
def title(s):
    ws = s.lower().split(" ")
    out = []
    for i, w in enumerate(ws):
        if i > 0 and w in SMALL: out.append(w)
        else: out.append(w[:1].upper() + w[1:])
    return " ".join(out)
def slugify(s):
    s = unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")
def cap(s): return s[:1].upper() + s[1:]
COMMON = re.compile(r";?\s*(e\s+)?executar a fiscalização técnica e administrativa dos contratos de bens e serviços\.?\s*$", re.I)
def desc(sint):
    s = COMMON.sub("", sint.strip()).strip().rstrip(";,.")
    return "Atribuições segundo o edital: " + s[:1].lower() + s[1:] + "."
AREA_T = {1:"Saúde e Segurança",2:"Inspeção",3:"Logística e Suprimento",4:"Manutenção",5:"Manutenção",6:"Manutenção",7:"Manutenção",8:"Operação",9:"Operação",10:"Projetos, Construção e Montagem",11:"Projetos, Construção e Montagem",12:"Projetos, Construção e Montagem",13:"Projetos, Construção e Montagem",14:"Química",15:"Saúde e Segurança",16:"Logística e Suprimento"}
AREA_S = {1:"Gestão e Negócios",2:"Comercialização e Logística",3:"Comercialização e Logística",4:"Tecnologia e Dados",5:"Tecnologia e Dados",6:"Tecnologia e Dados",7:"Tecnologia e Dados",8:"Gestão e Negócios",9:"Engenharias",10:"Engenharias",11:"Engenharia de Equipamentos",12:"Engenharia de Equipamentos",13:"Engenharia de Equipamentos",14:"Engenharia de Equipamentos",15:"Engenharia de Equipamentos",16:"Engenharias",17:"Engenharias",18:"Engenharias",19:"Segurança",20:"Segurança",21:"Engenharias",22:"Geociências",23:"Geociências",24:"Geociências"}
ED3_REQ2 = "Graduação de nível superior, bacharelado, em Administração, Ciências Contábeis, Comércio Exterior, Economia, Engenharia, Estatística, Física, Química, Química Industrial, Química com atribuições tecnológicas, Marketing, Matemática ou Relações Internacionais (requisito retificado pelo Edital nº 3 – PETROBRAS/PSP RH 2021)"
def req_sup(r):
    return cap(re.sub(r"^certificado de conclusão ou diploma, devidamente registrado, de curso de graduação de nível superior,?\s*", "Graduação de nível superior, ", r))
def req_tec(r, reg):
    s = cap(r.rstrip("."))
    return s + ("; registro no respectivo Conselho de Classe, como Técnico" if reg else "")
enfases = []
for data, esc, ed, areas in [(tec, "medio-tecnico", "petrobras-psp-rh-2023-2", AREA_T), (sup, "superior", "petrobras-psp-rh-2021", AREA_S)]:
    for k in sorted(data["enfases"], key=int):
        n = int(k); e = data["enfases"][k]; esp = data["especificos"][k]
        nome = title(e["nome"])
        nomeCurto = nome
        req = req_tec(e["requisito"], e["registro"]) if esc == "medio-tecnico" else req_sup(e["requisito"])
        obs = None
        if esc == "superior" and n == 2: req = ED3_REQ2
        if esc == "superior" and n == 19: obs = "No edital de referência, esta ênfase também teve avaliação de títulos (de caráter classificatório), além das provas objetivas."
        enfases.append({
            "slug": slugify(nome), "nome": nome, "escolaridade": esc, "numero": n, "editalId": ed,
            "area": areas[n], "descricao": desc(e["sintese"]), "requisito": req,
            "conhecimentosEspecificos": esp["disciplinas"], "status": "validado",
            **({"observacoes": obs} if obs else {}),
        })
slugs = [e["slug"] + e["escolaridade"] for e in enfases]; assert len(set(slugs)) == len(slugs)
header = '''import type { Enfase } from "@/lib/types";

/**
 * CADASTRO DAS ÊNFASES — Projeto Petrobras 60D
 * --------------------------------------------
 * Gerado a partir dos editais oficiais (ver data/editais.ts e docs/RELATORIO-FONTES.md)
 * e depois revisado. Para adicionar/editar/remover uma ênfase, altere este arquivo.
 *  - slug: parte final da URL (/petrobras/<escolaridade>/<slug>/)
 *  - status "pendente" = não aparece no site.
 *  - conhecimentosEspecificos: blocos do edital (exclusivos da ênfase).
 *  - os conhecimentos básicos ficam no edital (data/editais.ts), comuns a todas as ênfases dele.
 */
export const ENFASES: Enfase[] = '''
open(f"{outdir}/enfases.ts", "w").write(header + json.dumps(enfases, ensure_ascii=False, indent=2) + ";\n")
json.dump({"tec": tec["basicos"], "sup": sup["basicos"]}, open(f"{dl}/basicos.json", "w"), ensure_ascii=False, indent=2)
print(len(enfases), "ênfases")
