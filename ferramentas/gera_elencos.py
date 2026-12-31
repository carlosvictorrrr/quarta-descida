"""Gera js/elencos.js e js/carreiras.js com os elencos atuais da NFL a partir dos dados abertos do nflverse.

Uso: python3 ferramentas/gera_elencos.py 2026 PASTA_DOS_DADOS
Baixa o que faltar em PASTA_DOS_DADOS. As notas são estimativas: juntam produção das três
últimas temporadas, tempo em campo, contrato, draft e posição na escalação, e depois seguem a
distribuição de notas do jogo (ferramentas/curva.json), para manter a liga equilibrada.
"""
import json, os, sys, urllib.request, warnings
import numpy as np, pandas as pd
warnings.filterwarnings('ignore')

ANO, D = int(sys.argv[1]), sys.argv[2]
AQUI = os.path.dirname(os.path.abspath(__file__))
B = 'https://github.com/nflverse/nflverse-data/releases/download/'
def le(cam, **k):
    f = os.path.join(D, os.path.basename(cam))
    if not os.path.exists(f): urllib.request.urlretrieve(B + cam, f)
    return pd.read_csv(f, low_memory=False, **k)

ANOS = {ANO: 1.0, ANO - 1: .65, ANO - 2: .4}
ros = le(f'rosters/roster_{ANO}.csv').dropna(subset=['gsis_id']).sort_values('week').drop_duplicates('gsis_id', keep='last').set_index('gsis_id')
dc = le(f'depth_charts/depth_charts_{ANO}.csv')
dc = dc[dc.dt == dc.dt.max()]
con = le('contracts/historical_contracts.csv.gz').dropna(subset=['gsis_id']).sort_values(['is_active', 'year_signed']).drop_duplicates('gsis_id', keep='last').set_index('gsis_id')
st = pd.concat([le(f'stats_player/stats_player_reg_{a}.csv').assign(w=w) for a, w in ANOS.items()]).fillna(0)
sn = pd.concat([le(f'snap_counts/snap_counts_{a}.csv').assign(w=w) for a, w in ANOS.items()])
sn = sn[sn.game_type == 'REG']

# ---- time e posição ----
TIPO = dc.groupby('team').pos_grp.apply(lambda s: '34' if (s == 'Base 3-4 D').any() else '43').to_dict()
alvo = dc[~dc.pos_grp.eq('Special Teams') | dc.pos_abb.isin(['PK', 'P'])].dropna(subset=['gsis_id']).sort_values('pos_rank').drop_duplicates('gsis_id').set_index('gsis_id')
OTC = {'QB': 'QB', 'RB': 'RB', 'FB': 'RB', 'WR': 'WR', 'TE': 'TE', 'LT': 'OT', 'RT': 'OT', 'LG': 'OG', 'RG': 'OG', 'C': 'C', 'ED': 'EDGE', 'IDL': 'DT', 'LB': 'LB', 'CB': 'CB', 'S': 'S', 'K': 'K', 'P': 'P'}
NFL = {'QB': 'QB', 'RB': 'RB', 'FB': 'RB', 'WR': 'WR', 'TE': 'TE', 'T': 'OT', 'G': 'OG', 'C': 'C', 'DT': 'DT', 'NT': 'DT', 'CB': 'CB', 'FS': 'S', 'SS': 'S', 'S': 'S', 'DB': 'S', 'ILB': 'LB', 'MLB': 'LB', 'LB': 'LB', 'K': 'K', 'P': 'P'}
LINHA = {'LT': 'OT', 'RT': 'OT', 'LG': 'OG', 'RG': 'OG', 'C': 'C', 'PK': 'K', 'P': 'P'}
L = []
for g, r in ros.iterrows():
    e, c = alvo.loc[g] if g in alvo.index else None, con.loc[g] if g in con.index else None
    if r.depth_chart_position == 'LS' or r.status == 'RET': continue
    na = e is not None or r.status in ('ACT', 'RES', 'DEV', 'EXE', 'INA')
    t = (e.team if e is not None else r.team) if na else 'LIVRE'
    p = LINHA.get(e.pos_abb) if e is not None and e.pos_rank == 1 else None
    if not p and c is not None: p = OTC.get(c.position)
    if not p: p = NFL.get(r.depth_chart_position)
    if not p: p = ('EDGE' if r.weight < 285 else 'DT') if r.depth_chart_position == 'DE' else 'EDGE' if (r.weight or 0) >= 243 else 'LB'
    dn = r.draft_number if pd.notna(r.draft_number) else 280
    nasc = pd.to_datetime(r.birth_date)
    idade = int((pd.Timestamp(ANO, 9, 10) - nasc).days // 365.25) if pd.notna(nasc) else 24
    L.append(dict(id=g, pfr=r.pfr_id, n=r.full_name, t={'LA': 'LAR'}.get(t, t), pos=p, idade=min(48, max(20, idade)), num=int(r.jersey_number) if pd.notna(r.jersey_number) else 0,
                  exp=int(r.years_exp) if pd.notna(r.years_exp) else 0, dn=dn, st=r.status, rk=int(e.pos_rank) if e is not None else 9,
                  cap=float(c.apy_cap_pct) if c is not None and pd.notna(c.apy_cap_pct) else 0, fac=str(r.college).split(';')[0].strip() if pd.notna(r.college) else ''))
P = pd.DataFrame(L).set_index('id')

# ---- produção, uso e valor ----
s = st.set_index('player_id')
def soma(col): return (s[col] * s.w).groupby(level=0).sum().reindex(P.index).fillna(0)
j = soma('games')
def jogo(x, n0): return x / (j + n0)          # média por jogo puxada para baixo quando há poucos jogos
td = soma('passing_epa') + soma('rushing_epa'); db = soma('attempts') + soma('sacks_suffered') + soma('carries') * .5
G = {
 'QB': (td + .02 * 250) / (db + 250) * 100 + jogo(soma('passing_yards'), 6) * .012,
 'RB': jogo(soma('rushing_yards') + soma('receiving_yards') * .8 + 14 * (soma('rushing_tds') + soma('receiving_tds')) + 1.2 * soma('rushing_epa'), 4),
 'WR': jogo(soma('receiving_yards') + 13 * soma('receiving_tds') + .45 * soma('receiving_epa'), 3.5),
 'TE': jogo(soma('receiving_yards') + 13 * soma('receiving_tds') + .45 * soma('receiving_epa'), 3.5),
 'EDGE': jogo(soma('def_sacks') * 1.3 + soma('def_qb_hits') * .5 + soma('def_tackles_for_loss') * .4 + soma('def_fumbles_forced') + soma('def_tackles_solo') * .05, 5),
 'DT': jogo(soma('def_sacks') * 1.2 + soma('def_qb_hits') * .5 + soma('def_tackles_for_loss') * .6 + soma('def_tackles_solo') * .12, 5),
 'LB': jogo(soma('def_tackles_solo') * .15 + soma('def_tackle_assists') * .05 + soma('def_tackles_for_loss') * .6 + soma('def_sacks') + soma('def_pass_defended') * .6 + soma('def_interceptions') * 1.4 + soma('def_fumbles_forced'), 5),
 'CB': jogo(soma('def_pass_defended') + soma('def_interceptions') * 1.8 + soma('def_tackles_solo') * .06, 6),
 'S': jogo(soma('def_pass_defended') * .9 + soma('def_interceptions') * 1.8 + soma('def_tackles_solo') * .11 + soma('def_sacks') + soma('def_fumbles_forced') + soma('def_tackles_for_loss') * .4, 6),
 'K': (soma('fg_made') + 12) / (soma('fg_att') + 14.3) * 100 + soma('fg_made_50_59') * .12 + soma('fg_made_60_') * .4,
 'P': (soma('pt_net_yards') + 40 * 15) / (soma('pt_att') + 15) if 'pt_net_yards' in s else soma('pt_yards') / (soma('pt_att') + 1),
}
sn['pc'] = np.maximum(sn.offense_pct, sn.defense_pct) * sn.w
uso = sn.groupby('pfr_player_id').pc.sum(); uj = sn.groupby('pfr_player_id').w.sum()
P['uso'] = P.pfr.map(uso / (uj + 2)).fillna(0)
at = sn[sn.season == ANO].groupby('pfr_player_id').agg(o=('offense_pct', 'mean'), d=('defense_pct', 'mean')).max(axis=1)
P['atual'] = P.pfr.map(at).fillna(0)
P['dr'] = np.exp(-P.dn / 75) * np.exp(-P.exp * .28)   # peso do draft some com a experiência
PESO = {'QB': (.42, .14, .36, .08), 'RB': (.48, .2, .2, .12), 'WR': (.50, .15, .23, .12), 'TE': (.45, .2, .23, .12), 'OT': (0, .36, .46, .18), 'OG': (0, .38, .46, .16), 'C': (0, .42, .42, .16),
        'EDGE': (.45, .13, .3, .12), 'DT': (.42, .16, .3, .12), 'LB': (.42, .24, .24, .10), 'CB': (.27, .28, .31, .14), 'S': (.32, .27, .3, .11), 'K': (.8, .0, .2, 0), 'P': (.8, 0, .2, 0)}
CV = json.load(open(os.path.join(AQUI, 'curva.json')))  # notas do jogo por posição: titulares e reservas
TI = {'QB': 1, 'RB': 1, 'WR': 3, 'TE': 1, 'OT': 2, 'OG': 2, 'C': 1, 'EDGE': 2, 'DT': 2, 'LB': 3, 'CB': 2, 'S': 2, 'K': 1, 'P': 1}
def z(x):  # escala robusta: 0 para o nível de reserva, 1 para a elite
    a, b = x.quantile(.35), x.quantile(.985); return ((x - a) / (b - a or 1)).clip(-.3, 1.25)
saida = []
for pos, q in P.groupby('pos'):
    prod, u, cap, dr = PESO[pos]; q = q.copy()
    q['x'] = (prod * z(G[pos].reindex(q.index)) if prod else 0) + u * z(q.uso * .5 + q.atual * .5) + cap * z(np.sqrt(q.cap)) + dr * .6 * z(q.dr) - np.where(q.exp == 0, .07, 0)
    q['x'] += np.where(q.rk == 1, .10, np.where(q.rk == 2, .03, 0)) - np.where(q.t == 'LIVRE', .18, 0) - np.where(q.st == 'DEV', .06, 0)
    q['x'] -= (q.idade - {'QB': 38, 'K': 42, 'P': 42, 'RB': 29}.get(pos, 32)).clip(lower=0) * .035
    q = q.sort_values('x', ascending=False)
    tit = (q.t != 'LIVRE') & (q.groupby('t').cumcount() < TI[pos])
    q['o'] = 0.0
    for m, k in ((tit, 't'), (~tit, 'r')):
        n, cv = int(m.sum()), np.array(CV[pos][k])
        y = np.interp(np.linspace(0, len(cv) - 1, n) if n > len(cv) or k == 't' else np.arange(n), range(len(cv)), cv)
        q.loc[m, 'o'] = y + (6 * np.exp(-np.arange(n) / 5) if k == 't' else 0)   # as estrelas ficam um pouco acima da curva
    pior = q[tit].groupby('t').o.min()
    q.loc[~tit, 'o'] = np.minimum(q[~tit].o, q[~tit].t.map(pior).fillna(99) - 1)
    q['o'] = q.o.round().clip(lower=45).astype(int)
    fut = (26.5 - q.idade).clip(lower=0) * 1.1 + np.where(q.exp <= 3, np.exp(-q.dn / 60) * 7, 0)
    q['pot'] = np.where(q.idade <= 27, np.minimum(98, q.o + np.maximum(0, fut)), q.o).round().astype(int)
    saida.append(q)
Q = pd.concat(saida)
VAGAS = {'QB': 3, 'RB': 4, 'WR': 6, 'TE': 3, 'OT': 4, 'OG': 4, 'C': 2, 'EDGE': 5, 'DT': 5, 'LB': 6, 'CB': 5, 'S': 4, 'K': 1, 'P': 1}
# mobilidade dos QBs sai das jardas corridas por jogo
mob = jogo(soma('rushing_yards'), 3)
linhas = []; faltas = []
def linha(t, i, r):
    m = f"///{int(np.clip(58 + mob[i] * .75, 50, 97))}" if r.pos == 'QB' and j[i] > 3 else ''
    return ';'.join(str(x) for x in (t, r.n.replace(';', ' '), r.pos, r.idade, r.o, r.num or '', r.pot, r.fac.replace(';', ' '), r.exp, m)).rstrip(';')
livres = Q[Q.t == 'LIVRE']; PERTO = {'C': ['OG', 'OT'], 'OG': ['C', 'OT'], 'OT': ['OG'], 'LB': ['EDGE', 'S'], 'EDGE': ['DT', 'LB'], 'DT': ['EDGE'], 'S': ['CB'], 'CB': ['S'], 'TE': ['OT'], 'RB': ['TE'], 'WR': ['CB']}
for t in sorted(set(Q.t) - {'LIVRE'}):
    for pos, k in VAGAS.items():
        e = Q[(Q.t == t) & (Q.pos == pos)].sort_values('o', ascending=False)
        for v in PERTO.get(pos, []):   # falta gente: improvisa um reserva de posição parecida
            x = Q[(Q.t == t) & (Q.pos == v)].sort_values('o', ascending=False).iloc[VAGAS[v]:].head(max(0, k - len(e))).assign(pos=pos)
            Q = Q.drop(x.index); livres = livres.drop(x.index, errors='ignore'); e = pd.concat([e, x])
        if len(e) < k: faltas.append((t, pos, k - len(e)))
        linhas += [linha(t, i, r) for i, r in e.head(k).iterrows()]
        livres = pd.concat([livres, e.iloc[k:]])
lv = pd.concat([x.sort_values('o', ascending=False).head(24) for _, x in livres.groupby('pos')])
linhas += [linha('LIVRE', i, r) for i, r in lv.iterrows()]
dia = str(dc.dt.max())[:10]
with open(os.path.join(AQUI, '..', 'js', 'elencos.js'), 'w', encoding='utf-8') as f:
    f.write(f'// Elencos da NFL em {dia}, gerados por ferramentas/gera_elencos.py com dados abertos do nflverse.\n// sigla;nome;posição;idade;geral;número;potencial;universidade;anos de liga;atributos fixos\n')
    f.write(f"const ELENCOS_DIA='{dia}';\nconst ELENCOS=`" + '\n'.join(linhas).replace('\\', '').replace('`', '’').replace('${', '') + '`;\n')
print(len(linhas), 'jogadores;', 'vagas sem jogador real:', len(faltas), faltas[:40])
for pos in VAGAS: print(pos, ', '.join(f'{r.n} {r.t} {r.o}' for _, r in Q[Q.pos == pos].sort_values('x', ascending=False).head(14).iterrows()))
print(sorted(((t, round(np.mean(sum([Q[(Q.t == t) & (Q.pos == p)].o.nlargest(k).tolist() for p, k in TI.items()], [])), 1)) for t in set(Q.t) - {'LIVRE'}), key=lambda x: -x[1]))

# ---- totais de carreira na temporada regular, até o ano anterior ao da lista ----
KC = ['passing_yards', 'passing_tds', 'rushing_yards', 'rushing_tds', 'receptions', 'receiving_yards', 'receiving_tds', 'def_sacks', 'def_interceptions', 'fg_made']
tudo = pd.concat([le(f'stats_player/stats_player_reg_{a}.csv')[['player_id'] + KC] for a in range(1999, ANO)]).groupby('player_id').sum()
naLista = {tuple(l.split(';')[1:3]) + ((l.split(';') + [''] * 9)[7],) for l in linhas}
sai = []
for i, r in Q.iterrows():
    if i in tudo.index and (r.n, r.pos, r.fac) in naLista and tudo.loc[i].abs().sum() > 0:
        sai.append(f"{r.n}|{r.pos}|{r.fac};" + ';'.join(f'{v:g}' if v else '' for v in tudo.loc[i]).rstrip(';'))
with open(os.path.join(AQUI, '..', 'js', 'carreiras.js'), 'w', encoding='utf-8') as f:
    f.write(f'// Números reais de carreira até {ANO - 1}, só temporada regular, por ferramentas/gera_elencos.py (dados abertos do nflverse).\n// nome|posição|universidade;jardas passadas;TDs de passe;jardas corridas;TDs corridos;recepções;jardas recebidas;TDs recebidos;sacks;interceptações;field goals\n')
    f.write('const CARREIRAS=`' + '\n'.join(sai).replace('`', '’') + '`;\n')
print(len(sai), 'carreiras')

# ---- draft do ano: calouros reais na ordem em que saíram, para a carreira começar por ele ----
dp = le('draft_picks/draft_picks.csv'); dp = dp[dp.season == ANO].sort_values('pick')
SG = {'KAN': 'KC', 'GNB': 'GB', 'LVR': 'LV', 'NWE': 'NE', 'NOR': 'NO', 'SFO': 'SF', 'TAM': 'TB'}
dl, usados = [], set()
def ficha(r): return ';'.join(str(x) for x in (r.n.replace(';', ' '), r.pos, r.idade, r.o, r.num or '', r.pot, r.fac.replace(';', ' ')))
for _, e in dp.iterrows():
    r = Q.loc[e.gsis_id] if e.gsis_id in Q.index else None
    if r is not None: usados.add(e.gsis_id)
    dl.append(f"{e['round']};{SG.get(e.team, e.team)};" + (ficha(r) if r is not None else ''))
for i, r in Q[(Q.exp == 0) & ~Q.index.isin(usados)].sort_values('o', ascending=False).iterrows():
    if (r.n, r.pos, r.fac) in naLista: dl.append(';;' + ficha(r))
with open(os.path.join(AQUI, '..', 'js', 'draft.js'), 'w', encoding='utf-8') as f:
    f.write(f'// Draft de {ANO} na ordem real, por ferramentas/gera_elencos.py (dados abertos do nflverse).\n// rodada;time que escolheu;nome;posição;idade;geral;número;potencial;universidade. No fim, os calouros que não foram escolhidos.\n')
    f.write(f'const DRAFT_ANO={ANO};\nconst DRAFT_REAL=`' + '\n'.join(dl).replace('`', '’') + '`;\n')
print(len(dl), 'calouros,', len(dp), 'escolhas,', sum(1 for x in dl if x.count(';') < 5), 'sem ficha')
