// Offline recurring-report request preparation (modern JS, Node 22+).
// Accepts reviewed public or fictional inputs only. No network, no Pro access or automatic check.
// Import prepareRecurringRequest. Run testRecurringPreparation(prepareRecurringRequest) for synthetic QA.
// CSV: id,period,value (one line per numeric/date condition); quotes are retained as fixed conditions.
// A unique, explicitly selected period marker must appear in the source. One of the 12 slots checks that marker.
// CSV period fields are caller declarations, NOT independently verified metric provenance. Review all anchors.
export function prepareRecurringRequest(input) {
  const reject = code => { throw new Error(code); };
  const record = (x, keys) => x !== null && typeof x === 'object' && !Array.isArray(x) &&
    Object.keys(x).length === keys.length && keys.every(k => Object.prototype.hasOwnProperty.call(x, k));
  const valid = (s, max) => typeof s === 'string' && s.isWellFormed() && s.trim() !== '' && Array.from(s).length <= max;
  const countSubstring = (s, needle) => { const i=s.indexOf(needle);return i<0?0:s.indexOf(needle,i+1)<0?1:2; };
  const parse = csv => {
    if (!valid(csv, 16000) || csv.includes('\0')) reject('invalid_csv');
    const lines = csv.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
    if (lines.length > 12 || lines.some(s => !s || s.includes('\r'))) reject('invalid_csv_rows');
    return lines.map(line => {
      const fields = []; let i = 0;
      for (;;) {
        let field = '';
        if (line[i] === '"') {
          i++; let closed = false;
          while (i < line.length) {
            if (line[i] !== '"') field += line[i++];
            else if (line[i+1] === '"') { field += '"'; i += 2; }
            else { i++; closed = true; break; }
          }
          if (!closed || (i !== line.length && line[i] !== ',')) reject('invalid_csv_quote');
        } else {
          while (i < line.length && line[i] !== ',') { if (line[i] === '"') reject('invalid_csv_quote'); field += line[i++]; }
        }
        fields.push(field);
        if (i === line.length) return fields;
        i++;
      }
    });
  };
  if (!record(input, ['public_or_synthetic','period','template','source','csv']) || input.public_or_synthetic !== true) reject('explicit_public_or_synthetic_required');
  const {period, template, source, csv} = input;
  if (typeof period !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) reject('invalid_period');
  if (!valid(source, 60000)) reject('invalid_source');
  if (!record(template, ['version','periodPrefix','periodSuffix','checks']) || template.version !== 1 ||
      !valid(template.periodPrefix, 120) || !valid(template.periodSuffix, 120) ||
      !Array.isArray(template.checks) || template.checks.length < 1 || template.checks.length > 11) reject('invalid_template');
  const witness = template.periodPrefix + period + template.periodSuffix;
  if (countSubstring(source, template.periodPrefix) !== 1 || countSubstring(source, witness) !== 1) reject('source_period_missing_or_ambiguous');
  const byId = new Map();
  for (const c of template.checks) {
    const quote = c?.type === 'quote';
    if (!record(c, quote ? ['id','type','expected'] : ['id','type','before','after']) ||
        typeof c.id !== 'string' || !/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(c.id) || c.id === 'report_period' ||
        !(quote ? valid(c.expected,1000) : ['number','date'].includes(c.type) && valid(c.before,120) && valid(c.after,120))) reject('invalid_condition');
    if (byId.has(c.id)) reject('duplicate_condition_id');
    byId.set(c.id, c);
  }
  const data = parse(csv);
  if (data.shift().join('\0') !== 'id\0period\0value') reject('invalid_csv_header');
  const values = new Map();
  for (const row of data) {
    if (row.length !== 3) reject('invalid_csv_columns');
    const [id,rowPeriod,value] = row;
    if (!byId.has(id) || byId.get(id).type === 'quote') reject('unknown_or_fixed_id');
    if (values.has(id)) reject('duplicate_value_id');
    if (rowPeriod !== period) reject('stale_or_mixed_period');
    if (!valid(value,120) || value !== value.trim()) reject('invalid_value');
    values.set(id,value);
  }
  if (template.checks.filter(c => c.type !== 'quote').length !== values.size) reject('missing_value_id');
  const checks = [{type:'quote',expected:witness}];
  const checkIds = ['report_period'];
  for (const c of template.checks) {
    checkIds.push(c.id);
    checks.push(c.type === 'quote' ? {type:c.type,expected:c.expected} :
      {type:c.type,expected:values.get(c.id),before:c.before,after:c.after});
  }
  const request = {public_or_synthetic:true,text:source,checks};
  let bytes=0;for(const ch of JSON.stringify(request)){const n=ch.codePointAt(0);bytes+=n<=0x7f?1:n<=0x7ff?2:n<=0xffff?3:4;}
  if (bytes > 260000) reject('request_too_large');
  return {request,checkIds,period,scope:'Prepared only; no check has run. Review public or fictional source and conditions before submission. Declared period is not proof of metric provenance.'};
}

export function testRecurringPreparation(prepare) {
  const fixture = () => ({
    public_or_synthetic:true,period:'2026-12',
    template:{version:1,periodPrefix:'Reporting period: ',periodSuffix:'.',checks:[
      {id:'clicks',type:'number',before:'Clicks: ',after:'.'},
      {id:'date',type:'date',before:'Published: ',after:'.'},
      {id:'caution',type:'quote',expected:'Attribution is not causation.'}
    ]},
    source:'Fictional report. Reporting period: 2026-12. Clicks: 720. Published: 2026-12-31. Attribution is not causation.',
    csv:'id,period,value\nclicks,2026-12,710\ndate,2026-12,2026-12-31'
  });
  const pass = (label, check) => { if (!check()) throw new Error('Test failed: '+label); return label; };
  const fail = (label, mutate, code) => pass(label,()=>{const x=fixture();mutate(x);try{prepare(x);return false}catch(e){return e.message===code}});
  return [
    pass('stable IDs, deliberate mismatch and fixed quote',()=>{const x=fixture(),out=prepare(x);return out.request.checks[1].expected==='710'&&out.request.checks[3].expected==='Attribution is not causation.'&&out.checkIds.join(',')==='report_period,clicks,date,caution'&&out.request.text===x.source;}),
    pass('reordered rows map by ID',()=>{const x=fixture();x.csv='id,period,value\ndate,2026-12,2026-12-31\nclicks,2026-12,710';return JSON.stringify(prepare(x))===JSON.stringify(prepare(fixture()));}),
    pass('quoted CSV and BOM/CRLF',()=>{const x=fixture();x.csv='\uFEFFid,period,value\r\nclicks,2026-12,"1,200"\r\ndate,2026-12,2026-12-31\r\n';return prepare(x).request.checks[1].expected==='1,200';}),
    pass('escaped quote parsed',()=>{const x=fixture();x.csv='id,period,value\nclicks,2026-12,"12 ""units"""\ndate,2026-12,2026-12-31';return prepare(x).request.checks[1].expected==='12 "units"';}),
    fail('explicit consent required',x=>x.public_or_synthetic=false,'explicit_public_or_synthetic_required'),
    fail('prior-month row rejected',x=>x.csv=x.csv.replace('clicks,2026-12','clicks,2026-11'),'stale_or_mixed_period'),
    fail('old source period rejected',x=>x.source=x.source.replace('Reporting period: 2026-12','Reporting period: 2026-11'),'source_period_missing_or_ambiguous'),
    fail('multiple source period markers rejected',x=>x.source+=' Reporting period: 2026-11.','source_period_missing_or_ambiguous'),
    fail('duplicate row rejected',x=>x.csv+='\nclicks,2026-12,720','duplicate_value_id'),
    fail('unknown row rejected',x=>x.csv=x.csv.replace('clicks,','impressions,'),'unknown_or_fixed_id'),
    fail('missing row rejected',x=>x.csv=x.csv.split('\n').slice(0,2).join('\n'),'missing_value_id'),
    fail('empty value rejected',x=>x.csv=x.csv.replace(',710',','),'invalid_value'),
    fail('fixed caution cannot be changed by CSV',x=>x.csv+='\ncaution,2026-12,No warning','unknown_or_fixed_id'),
    fail('duplicate IDs rejected',x=>x.template.checks[1].id='clicks','duplicate_condition_id'),
    fail('reserved ID rejected',x=>x.template.checks[0].id='report_period','invalid_condition'),
    fail('unclosed CSV quote rejected',x=>x.csv=x.csv.replace(',710',',"710'),'invalid_csv_quote'),
    fail('wrong header rejected',x=>x.csv=x.csv.replace('id,period,value','item,period,value'),'invalid_csv_header'),
    fail('invalid month rejected',x=>x.period='2026-13','invalid_period'),
    fail('oversized template rejected',x=>x.template.checks=Array(12).fill(x.template.checks[0]),'invalid_template'),
    pass('no mutation / no execution',()=>{const x=fixture(),before=JSON.stringify(x),out=prepare(x);return before===JSON.stringify(x)&&out.scope.startsWith('Prepared only; no check has run.')&&!('verification_id' in out);}),
    pass('fixed-quote-only template permits header-only CSV',()=>{const x=fixture();x.template.checks=x.template.checks.slice(2);x.csv='id,period,value';return prepare(x).request.checks.length===2;})
  ];
}
