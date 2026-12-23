// Genera modelo_logico.drawio y modelo_logico.svg desde una sola definición.
// Uso: node modelo_logico.js <carpeta de salida>
// El PNG se saca del SVG con un navegador sin interfaz, por ejemplo:
//   msedge --headless=new --force-device-scale-factor=2 --window-size=2600,1720 --screenshot=modelo_logico_light.png <html que muestra el SVG>
// Si cambias un campo, cámbialo aquí y vuelve a generar los dos archivos; el .drawio también se puede abrir y retocar a mano.
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || '.';

const GREEN = { fill: '#e2f3ec', stroke: '#2e7d5b', head: '#0f3d2b' };
const BLUE = { fill: '#e6f0fb', stroke: '#2f6db5', head: '#0d2a4d' };
const W = 380, HEAD = 40, ROW = 26, PAD = 10;

// [nombre, x, y, color, campos, índices, opciones]
// Un campo que empieza por "+" es nuevo en el 7.2.1 y va en negrita.
const C = [
  ['users', 1080, 30, GREEN, ['_id: ObjectId  «PK»', 'firebaseUid: String  «unique»', 'name: String', 'email: String', 'photoUrl: String | null'], []],
  ['cards', 30, 330, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'name: String', 'effectiveAnnualRate: Number', 'interestFreeSingleInstallment: Boolean', '+creditLimit: Number | null  «0 o más»', '+cutoffDay: Number | null  «1–31, informativo»', '+paymentDay: Number | null  «1–31»'], ['único {userId, name}']],
  ['debts', 450, 330, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK, index»', 'creditor: String', 'interestType: InterestType', 'interestValue: Number', 'settled: Boolean'], ['único parcial {userId, creditor} si settled = false']],
  ['categories', 870, 330, GREEN, ['_id: ObjectId  «PK»', 'userId: ObjectId | null  «FK, opcional»', 'name: String', 'type: TransactionType', 'isDefault: Boolean', 'isFallback: Boolean', 'systemKey: String | null'], ['{userId, type}']],
  ['recurringincomes', 1350, 330, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'categoryId: ObjectId  «FK»', 'description: String', 'amount: Number', 'dayOfMonth: Number', '+paymentMethod: PaymentMethod  (def. TRANSFER)', 'active: Boolean', '+nextMonth: String  «YYYY-MM, solo avanza»'], []],
  ['savinggoals', 1770, 330, GREEN, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'goalType: GoalType', 'targetValue: Number', 'period: Date', 'actualSavings: Number'], ['único {userId, period}']],
  ['contributionsettings', 2190, 330, BLUE, ['_id: ObjectId  «PK»', '+userId: ObjectId  «FK, unique»', '+active: Boolean  (def. false)', '+contributionBase: Number  (def. 0)', '+healthPercentage: Number  «0–100»', '+pensionPercentage: Number  «0–100»', '+arlPercentage: Number  «0–100»'], []],
  ['creditpurchases', 30, 760, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'cardId: ObjectId  «FK»', 'categoryId: ObjectId  «FK»', 'type: PurchaseType', 'description: String', 'value: Number', 'installments: Number', 'date: Date', 'firstPayment: Date', 'appliedEffectiveAnnualRate: Number', 'interestFreeSingleInstallment: Boolean', 'transactionId: ObjectId  «FK, opcional»'], ['{userId, date}', '{cardId}']],
  ['recurringcharges', 450, 760, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK, index»', 'cardId: ObjectId  «FK, index»', 'description: String', 'value: Number', 'active: Boolean'], []],
  ['transactions', 870, 760, GREEN, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'type: TransactionType', 'amount: Number', 'date: Date', 'categoryId: ObjectId | null  «FK»', 'paymentMethod: PaymentMethod', 'description: String', 'flowType: FlowType', 'cardId: ObjectId | null  «FK, opcional»', 'debtId: ObjectId | null  «FK, opcional»', '+recurringIncomeId: ObjectId  «FK, opcional»', '+recurringMonth: String  «YYYY-MM, opcional»'], ['{userId, date}', '+único parcial {recurringIncomeId, recurringMonth}']],
  ['budgets', 1770, 760, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'categoryId: ObjectId  «FK»', 'period: Date', 'amount: Number'], ['único {userId, period, categoryId}']],
  ['fixedobligations', 450, 1280, BLUE, ['_id: ObjectId  «PK»', 'userId: ObjectId  «FK»', 'categoryId: ObjectId  «FK»', 'period: Date', 'description: String', 'budgetedAmount: Number', 'paid: Boolean', 'transactionId: ObjectId | null  «FK, opcional»', 'purchaseId: ObjectId | null  «FK, opcional»'], ['{userId, period}', 'único parcial {transactionId}', 'único parcial {purchaseId}']],
];

// [origen (referenciada), destino (la que guarda la FK), etiqueta, nuevo]
const E = [
  ['users', 'cards', 'userId'], ['users', 'debts', 'userId'], ['users', 'categories', 'userId (opcional)'],
  ['users', 'recurringincomes', 'userId'], ['users', 'savinggoals', 'userId'], ['users', 'contributionsettings', 'userId'],
  ['cards', 'creditpurchases', 'cardId'], ['cards', 'recurringcharges', 'cardId'], ['cards', 'transactions', 'cardId (opcional)'],
  ['debts', 'transactions', 'debtId (opcional)'], ['categories', 'transactions', 'categoryId'],
  ['categories', 'budgets', 'categoryId'], ['categories', 'recurringincomes', 'categoryId'],
  ['recurringincomes', 'transactions', 'recurringIncomeId (opcional)', true],
  ['transactions', 'fixedobligations', 'transactionId (opcional)'], ['creditpurchases', 'fixedobligations', 'purchaseId (opcional)'],
];

const NOTE = [
  'Toda colección con datos de un usuario lo referencia con userId (RF-04); solo se dibuja esa flecha en la primera fila.',
  'Todas llevan createdAt y updatedAt (timestamps de Mongoose). Verde: colecciones originales; azul: versión 2.0.',
  'En negrita: lo que agregaron el 7.2.1 (ingresos recurrentes), el 7.2.2 (aportes; la suma de los tres porcentajes no pasa de 100) y RF-48 (datos de tarjeta).',
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const box = {};
for (const [name, x, y, col, fields, idx, opt = {}] of C) {
  const lines = fields.length + (idx.length ? idx.length + 1 : 0);
  box[name] = { name, x, y, col, fields, idx, opt, w: W, h: HEAD + PAD + lines * ROW + PAD };
}
const cx = b => b.x + b.w / 2;

// ---------- SVG ----------
let svgW = 2600, svgH = 1720;
let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" font-family="Segoe UI, Arial, sans-serif">`;
s += `<rect width="100%" height="100%" fill="#ffffff"/><defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#777"/></marker><marker id="b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#b3541e"/></marker></defs>`;
for (const [a, b, label, isNew] of E) {
  const A = box[a], B = box[b];
  let x1 = cx(A), y1 = A.y + A.h, x2 = cx(B), y2 = B.y;
  if (B.y <= A.y + A.h) { // misma fila: de lado a lado
    const right = B.x > A.x;
    x1 = right ? A.x + A.w : A.x; y1 = A.y + 70; x2 = right ? B.x : B.x + B.w; y2 = B.y + 70;
    const mx = (x1 + x2) / 2;
    s += `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${isNew ? '#b3541e' : '#888'}" stroke-width="${isNew ? 3 : 2}" marker-end="url(#${isNew ? 'b' : 'a'})"/>`;
    s += `<text x="${mx}" y="${y1 - 8}" font-size="15" text-anchor="middle" fill="#444">${esc(label)}</text>`;
    continue;
  }
  const my = (y1 + y2) / 2;
  s += `<path d="M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}" fill="none" stroke="${isNew ? '#b3541e' : '#888'}" stroke-width="${isNew ? 3 : 2}" marker-end="url(#${isNew ? 'b' : 'a'})"/>`;
  const lx = x1 + (x2 - x1) * 0.5, ly = my;
  s += `<rect x="${lx - label.length * 4.2 - 6}" y="${ly - 14}" width="${label.length * 8.4 + 12}" height="22" fill="#ffffff" opacity="0.9"/><text x="${lx}" y="${ly + 2}" font-size="15" text-anchor="middle" fill="${isNew ? '#b3541e' : '#444'}">${esc(label)}</text>`;
}
for (const b of Object.values(box)) {
  const { x, y, w, h, col, opt } = b;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col.fill}" stroke="${col.stroke}" stroke-width="2"${opt.dashed ? ' stroke-dasharray="8 6"' : ''}/>`;
  s += `<text x="${x + w / 2}" y="${y + 27}" font-size="21" font-weight="700" text-anchor="middle" fill="${col.head}">${esc(b.name)}</text>`;
  if (opt.note) s += `<text x="${x + w / 2}" y="${y + h + 22}" font-size="15" font-style="italic" text-anchor="middle" fill="#666">${esc(opt.note)}</text>`;
  s += `<line x1="${x}" y1="${y + HEAD}" x2="${x + w}" y2="${y + HEAD}" stroke="${col.stroke}" stroke-width="1.5"/>`;
  let ty = y + HEAD + PAD + 18;
  for (let f of b.fields) {
    const bold = f.startsWith('+'); if (bold) f = f.slice(1);
    s += `<text x="${x + 12}" y="${ty}" font-size="15.5"${bold ? ' font-weight="700" fill="#b3541e"' : ' fill="#1d2733"'}>${esc(f)}</text>`; ty += ROW;
  }
  if (b.idx.length) {
    s += `<line x1="${x + 10}" y1="${ty - 12}" x2="${x + w - 10}" y2="${ty - 12}" stroke="${col.stroke}" stroke-width="1" stroke-dasharray="3 3"/>`;
    s += `<text x="${x + 12}" y="${ty + 4}" font-size="14" font-style="italic" fill="#555">índices</text>`; ty += ROW;
    for (let i of b.idx) {
      const bold = i.startsWith('+'); if (bold) i = i.slice(1);
      s += `<text x="${x + 12}" y="${ty}" font-size="14"${bold ? ' font-weight="700" fill="#b3541e"' : ' fill="#333"'}>${esc(i)}</text>`; ty += ROW;
    }
  }
}
NOTE.forEach((n, i) => { s += `<text x="1350" y="${1440 + i * 28}" font-size="17" fill="#444">${esc(n)}</text>`; });
s += `<text x="1350" y="1400" font-size="24" font-weight="700" fill="#1d2733">Modelo lógico de MongoDB — Aequo Finanzas (v2.2, diciembre de 2026)</text>`;
s += '</svg>';
fs.writeFileSync(path.join(out, 'modelo_logico.svg'), s);

// ---------- draw.io ----------
let id = 2, cells = '';
const vid = {};
for (const b of Object.values(box)) {
  const html = `<div style="text-align:center;font-size:16px;font-weight:bold;color:${b.col.head};padding:4px 0">${esc(b.name)}</div><hr>` +
    b.fields.map(f => f.startsWith('+') ? `<b style="color:#b3541e">${esc(f.slice(1))}</b>` : esc(f)).join('<br>') +
    (b.idx.length ? '<hr><i>índices</i><br>' + b.idx.map(i => i.startsWith('+') ? `<b style="color:#b3541e">${esc(i.slice(1))}</b>` : esc(i)).join('<br>') : '');
  vid[b.name] = id;
  cells += `<mxCell id="${id++}" value="${esc(html)}" style="rounded=1;arcSize=6;whiteSpace=wrap;html=1;align=left;verticalAlign=top;spacingLeft=8;fontSize=12;fillColor=${b.col.fill};strokeColor=${b.col.stroke};${b.opt.dashed ? 'dashed=1;' : ''}" vertex="1" parent="1"><mxGeometry x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" as="geometry"/></mxCell>`;
  if (b.opt.note) cells += `<mxCell id="${id++}" value="${esc(b.opt.note)}" style="text;html=1;fontStyle=2;align=center;" vertex="1" parent="1"><mxGeometry x="${b.x}" y="${b.y + b.h + 4}" width="${b.w}" height="20" as="geometry"/></mxCell>`;
}
for (const [a, b, label, isNew] of E) {
  cells += `<mxCell id="${id++}" value="${esc(label)}" style="edgeStyle=orthogonalEdgeStyle;curved=1;html=1;endArrow=block;endFill=1;strokeWidth=${isNew ? 3 : 2};strokeColor=${isNew ? '#b3541e' : '#888888'};fontColor=${isNew ? '#b3541e' : '#444444'};labelBackgroundColor=#ffffff;" edge="1" parent="1" source="${vid[a]}" target="${vid[b]}"><mxGeometry relative="1" as="geometry"/></mxCell>`;
}
cells += `<mxCell id="${id++}" value="${esc('<b>Modelo lógico de MongoDB — Aequo Finanzas (v2.2, diciembre de 2026)</b><br>' + NOTE.map(esc).join('<br>'))}" style="text;html=1;align=left;verticalAlign=top;fontSize=13;" vertex="1" parent="1"><mxGeometry x="1350" y="1370" width="1200" height="120" as="geometry"/></mxCell>`;
const xml = `<mxfile host="aequo"><diagram name="Modelo lógico" id="modelo-logico"><mxGraphModel dx="1600" dy="1000" grid="1" gridSize="10" page="0"><root><mxCell id="0"/><mxCell id="1" parent="0"/>${cells}</root></mxGraphModel></diagram></mxfile>\n`;
fs.writeFileSync(path.join(out, 'modelo_logico.drawio'), xml);
console.log('ok', Object.keys(box).length, 'colecciones', E.length, 'relaciones');
