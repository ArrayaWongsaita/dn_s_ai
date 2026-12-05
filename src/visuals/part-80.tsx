// Part 80's drawing: our shop and the neighbouring MCP server, the stdio hatch between them,
// the four beats of a client, and the card we copy into our own deck.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#6b6b6b';

function T(props: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  mono?: boolean;
}) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Card({
  x,
  y,
  w,
  h,
  label,
  stroke,
  fill,
  seedKey,
  size = 17,
  mono = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  stroke: string;
  fill?: string;
  seedKey: string;
  size?: number;
  mono?: boolean;
}) {
  return (
    <g>
      <SketchRect seedKey={seedKey} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={stroke === INK ? 1.6 : 2.6} fill={fill} />
      <T x={x + w / 2} y={y + h / 2} size={size} mono={mono} weight={fill ? 600 : undefined}>
        {label}
      </T>
    </g>
  );
}

export type McpStep = 'deck' | 'two' | 'stdio' | 'beats' | 'call' | 'close' | 'wrap';
export type McpMark = 'list' | 'server' | 'client' | 'pipe' | 'all' | 'valve' | 'result' | 'hatch' | 'deck' | 'name' | 'description' | 'schema';
export type McpFault = 'stdout' | 'closed' | 'hang' | 'names';

export function McpDesk({ step, highlight, fault }: { step: McpStep; highlight?: McpMark; fault?: McpFault }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const showServer = step !== 'deck';
  const showPipe = step === 'stdio' || step === 'call' || step === 'close' || step === 'wrap';
  const bigCard = step === 'wrap' || (step === 'call' && highlight === 'hatch');
  const leftStroke = highlight === 'client' || highlight === 'deck' ? accent : INK;
  const rightStroke = highlight === 'server' ? accent : fault === 'closed' ? MUTED : INK;
  const listStroke = highlight === 'list' ? accent : fault === 'names' ? danger : INK;
  const beats = ['1 connect', '2 listTools', '3 callTool', '4 close'];

  if (step === 'beats') {
    return (
      <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label="สี่จังหวะของ client: connect, listTools, callTool, close" fontFamily="var(--rs-font)">
        {beats.map((label, index) => {
          const y = 40 + index * 56;
          const lit = highlight === 'all';
          return (
            <g key={label}>
              <SketchRect seedKey={`md/beat/${index}`} x={122} y={y} w={236} h={42} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} fill={lit ? accent : undefined} />
              <T x={240} y={y + 21} size={18} weight={lit ? 600 : undefined}>
                {label}
              </T>
              {index < beats.length - 1 ? <SketchArrow seedKey={`md/beat/a/${index}`} x1={240} y1={y + 44} x2={240} y2={y + 54} stroke={MUTED} strokeWidth={1.6} /> : null}
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label="ร้านเรากับร้านข้างเคียง (server) คุยกันผ่านท่อ stdio" fontFamily="var(--rs-font)">
      {/* our shop */}
      <SketchRect seedKey="md/left" x={16} y={84} w={160} h={184} rounded stroke={leftStroke} strokeWidth={leftStroke === accent ? 2.8 : 1.8} />
      <T x={96} y={58} size={18} weight={600}>
        ร้านเรา
      </T>
      <T x={96} y={106} size={17}>
        agent + client
      </T>
      {bigCard ? (
        <>
          <T x={96} y={136} size={17} fill={highlight === 'deck' ? accent : INK} weight={highlight === 'deck' ? 600 : undefined}>
            กองบัตร
          </T>
          <SketchRect seedKey="md/bigcard" x={28} y={148} w={136} h={112} rounded stroke={highlight === 'deck' ? accent : INK} strokeWidth={highlight === 'deck' ? 2.8 : 1.7} />
          {[
            { key: 'name', y: 172, label: 'name mcp_add' },
            { key: 'description', y: 200, label: 'desc บวกเลข' },
            { key: 'schema', y: 228, label: 'schema a, b' },
          ].map((line) => {
            const lit = highlight === line.key;
            return (
              <g key={line.key}>
                {lit ? <SketchRect seedKey={`md/line/${line.key}`} x={34} y={line.y - 13} w={124} h={26} rounded stroke={accent} strokeWidth={2} fill={accent} /> : null}
                <T x={96} y={line.y} size={17} fill={lit ? INK : fault === 'names' && line.key === 'name' ? danger : INK} weight={lit || (fault === 'names' && line.key === 'name') ? 600 : undefined}>
                  {line.label}
                </T>
              </g>
            );
          })}
        </>
      ) : (
        <>
          <T x={96} y={136} size={17}>
            กองบัตร
          </T>
          {['calculate', 'get_weather'].map((label, index) => (
            <g key={label}>
              <SketchRect seedKey={`md/card/${label}`} x={34} y={150 + index * 38} w={124} h={30} rounded stroke={INK} strokeWidth={1.6} />
              <T x={96} y={165 + index * 38} size={17}>
                {label}
              </T>
            </g>
          ))}
        </>
      )}

      {showServer ? (
        <>
          {/* the neighbouring server */}
          <SketchRect seedKey="md/right" x={304} y={84} w={160} h={184} rounded stroke={rightStroke} strokeWidth={rightStroke === accent ? 2.8 : 1.8} dashed={fault === 'closed'} />
          <T x={384} y={44} size={17} weight={600} fill={highlight === 'server' ? accent : INK}>
            ร้านข้างเคียง
          </T>
          <T x={384} y={66} size={17} fill={MUTED}>
            (server)
          </T>
          <T x={384} y={106} size={17} fill={highlight === 'list' ? accent : INK} weight={highlight === 'list' ? 600 : undefined}>
            รายการบัตร
          </T>
          <Card x={324} y={124} w={120} h={44} label="add" stroke={listStroke} fill={highlight === 'list' ? accent : undefined} seedKey="md/right/add" size={17} mono />
          <Card x={324} y={180} w={120} h={44} label="multiply" stroke={listStroke} fill={highlight === 'list' ? accent : undefined} seedKey="md/right/multiply" size={17} mono />

          {step === 'wrap' && fault !== 'names' ? (
            <>
              <SketchArrow seedKey="md/copy" x1={322} y1={146} x2={168} y2={182} stroke={accent} strokeWidth={2.4} dashed />
              <T x={244} y={116} size={17} fill={accent} weight={600}>
                คัดลอก
              </T>
            </>
          ) : null}
        </>
      ) : (
        <>
          {/* the wall of our process in the opening */}
          <SketchLine seedKey="md/wall" x1={248} y1={60} x2={248} y2={282} stroke={MUTED} strokeWidth={2} dashed />
          <T x={330} y={160} size={17} fill={MUTED}>
            โปรเซสอื่น
          </T>
        </>
      )}

      {step === 'two' ? (
        <T x={240} y={160} size={17} fill={MUTED}>
          คนละโปรเซส
        </T>
      ) : null}

      {showPipe ? (
        <>
          <SketchRect seedKey="md/pipe" x={180} y={166} w={120} h={32} rounded stroke={highlight === 'pipe' || highlight === 'hatch' || highlight === 'valve' ? accent : INK} strokeWidth={highlight === 'pipe' || highlight === 'hatch' || highlight === 'valve' ? 2.8 : 1.8} />
          {fault !== 'closed' && !(step === 'close' && fault !== 'hang') ? (
            <T x={240} y={150} size={17} fill={highlight === 'pipe' ? accent : INK} weight={highlight === 'pipe' ? 600 : undefined}>
              stdio
            </T>
          ) : null}
          {step === 'stdio' && fault !== 'stdout' ? (
            <>
              <SketchLine seedKey="md/stderr" x1={270} y1={166} x2={270} y2={122} stroke={MUTED} strokeWidth={1.6} />
              <T x={270} y={110} size={17} fill={MUTED}>
                stderr
              </T>
            </>
          ) : null}
          {step === 'stdio' && fault !== 'stdout' && fault !== 'closed' ? (
            <T x={240} y={218} size={17} fill={MUTED}>
              JSON-RPC
            </T>
          ) : null}
          {step === 'stdio' && fault !== 'closed' ? (
            <>
              <SketchArrow seedKey="md/in" x1={188} y1={176} x2={292} y2={176} stroke={MUTED} strokeWidth={1.6} />
              <SketchArrow seedKey="md/out" x1={292} y1={190} x2={188} y2={190} stroke={MUTED} strokeWidth={1.6} />
            </>
          ) : null}
          {step === 'call' && fault !== 'names' ? (
            <>
              <SketchArrow seedKey="md/slip" x1={188} y1={178} x2={292} y2={178} stroke={highlight === 'hatch' ? accent : INK} strokeWidth={highlight === 'hatch' ? 2.6 : 1.8} />
              <T x={240} y={122} size={17} fill={MUTED}>
                ใบเบิก
              </T>
            </>
          ) : null}
          {step === 'call' && fault !== 'names' ? (
            <>
              <SketchRect seedKey="md/result" x={188} y={222} w={104} h={34} rounded stroke={highlight === 'result' ? accent : INK} strokeWidth={highlight === 'result' ? 2.8 : 1.7} fill={highlight === 'result' ? accent : undefined} />
              <T x={240} y={239} size={17} mono>
                content
              </T>
            </>
          ) : null}
          {step === 'close' && fault !== 'hang' ? (
            <>
              <SketchLine seedKey="md/valve" x1={240} y1={160} x2={240} y2={204} stroke={highlight === 'valve' ? accent : danger} strokeWidth={3.2} />
              <T x={240} y={150} size={17} fill={danger} weight={600}>
                ปิด
              </T>
            </>
          ) : null}
          {fault === 'closed' ? (
            <>
              <SketchLine seedKey="md/closed" x1={240} y1={160} x2={240} y2={204} stroke={danger} strokeWidth={3.4} />
              <T x={240} y={220} size={17} fill={danger} weight={600}>
                ไม่ต่อ
              </T>
            </>
          ) : null}
          {fault === 'stdout' ? (
            <>
              <SketchPath seedKey="md/noise" d="M240 164 L232 150 L248 136 L232 122 L248 108" stroke={danger} strokeWidth={2.6} />
              <T x={240} y={96} size={17} fill={danger} weight={600}>
                console.log
              </T>
            </>
          ) : null}
          {fault === 'hang' ? (
            <T x={240} y={252} size={17} fill={danger} weight={600}>
              ยังไม่จบ
            </T>
          ) : null}
        </>
      ) : null}

      {fault === 'names' ? (
        <>
          <SketchLine seedKey="md/names" x1={164} y1={182} x2={324} y2={146} stroke={danger} strokeWidth={2.2} dashed />
          <T x={244} y={122} size={17} fill={danger} weight={600}>
            ชื่อไม่ตรง
          </T>
        </>
      ) : null}

      {step === 'call' && fault !== 'names' ? (
        <T x={240} y={272} size={17} fill={highlight === 'result' ? accent : ok} weight={600}>
          ผลจาก server
        </T>
      ) : null}
    </svg>
  );
}

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`md/st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined} size={18}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`md/st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
