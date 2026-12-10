import { A, Anatomy, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Rewind } from '../visuals/part-43';
import { listings, meta, outputs, topics } from './part-43.data';

const LEAF = 'ใบที่ย้อนกลับได้';
const REPLAY = 'ย้อนไปรันซ้ำ (replay)';
const FORK = 'แตกกิ่งใหม่ (fork)';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part43() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="43-001"
        section="Opening"
        title={<>ย้อนเวลากลับไปจุดเดิมของกราฟ</>}
        body={
          <>
            กราฟจบแล้วอยากลองทางอื่น ต้องเริ่มจาก START ใหม่. บทนี้ใช้ใบเก่าเป็นจุดเริ่ม — รันซ้ำ (replay) หรือแก้ค่าแล้วแตกกิ่ง (fork)
          </>
        }
      />
      <Explain
        id="43-002"
        section="Opening"
        title={<>Part 41: ลิ้นชักเก็บทุกจุดของ thread</>}
        body={
          <>
            หลัง 2 invoke ลิ้นชักของโต๊ะเดียวมี 6 ใบ; เราเปิดดู <C>values</C> กับ <C>next</C> แล้วปิด. บทนี้ใบเดิมเหล่านั้นกลายเป็นจุดเริ่ม
          </>
        }
        visual={<Rewind step="rows" />}
      />

      {/* ---------------- Topic 1: the leaf you can go back to ---------------- */}
      <Topic
        id="43-003"
        section={LEAF}
        topic="leaf"
        title={<>ใบที่ย้อนกลับได้</>}
        body={<>แถวในประวัติกลายเป็นจุดเริ่มได้</>}
        visual={<Rewind step="pick" />}
      />
      <Explain
        id="43-004"
        section={LEAF}
        phase="know"
        title={<>ใบเก่าเป็นจุดเริ่มได้ ถ้างานยังค้าง</>}
        body={
          <>
            แต่ละใบ (<C>checkpoint</C>) เก็บแฟ้มทั้งใบ ณ จุดนั้นกับงานที่ยังค้าง (<C>next</C>). ถ้า <C>next</C> ยังมีสถานี กราฟทำต่อจากใบนั้นได้
          </>
        }
        visual={<Rewind step="pick" />}
      />
      <Explain
        id="43-005"
        section={LEAF}
        phase="parts"
        title={<>ใบหนึ่งถือค่าในแฟ้มกับงานที่ค้าง</>}
        body={
          <>
            <C>values</C> = ของในแฟ้ม (ใบนี้ <C>count 1</C>); <C>next</C> = สถานีที่ยังไม่ได้รัน — <C>[tick]</C> แปลว่ามี tick รออยู่, <C>[]</C> แปลว่าจบแล้ว
          </>
        }
        visual={<Rewind step="pick" highlight="fields" />}
      />
      <Explain
        id="43-006"
        section={LEAF}
        phase="parts"
        title={<>ของใหม่: ที่อยู่ของใบอยู่ใน config</>}
        body={
          <>
            <C>config</C> ของใบมี <C>checkpoint_id</C>; ส่ง <C>config</C> ทั้งก้อน ไม่ใช่แค่ <C>thread_id</C> ที่ชี้ใบล่าสุด. ไม่มี checkpointer = ไม่มีใบ (Part 41)
          </>
        }
        visual={<Rewind step="pick" highlight="address" />}
      />
      <Code
        id="43-007"
        section={LEAF}
        phase="example"
        title={<>วิธีเลือกใบ: ดูค่าที่คาดกับงานที่ค้าง</>}
        body={
          <>
            ไล่ <C>getStateHistory</C> จากใหม่ไปเก่า หยุดที่ใบแรกที่ <C>count</C> ตรงและ <C>next</C> มี tick. <C>step</C> บอกลำดับ ไม่บอกว่ายังมีงานค้างไหม
          </>
        }
        snippet="lesson"
        lines={[[42, 50]]}
        highlight={[[44, 45]]}
      />
      <Output
        id="43-008"
        section={LEAF}
        phase="example"
        title={<>ผลจริง: ใบที่เลือกถืออะไร</>}
        body={
          <>
            ครบทั้งสามอย่างในใบเดียว และได้ที่อยู่ไปส่งต่อ. <C>step</C> กับ <C>source</C> เป็นป้ายบอกที่มา ไม่ต้องใช้เลือก
          </>
        }
        snippet="snapshot"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: replay ---------------- */}
      <Topic
        id="43-009"
        section={REPLAY}
        topic="replay"
        title={<>ย้อนไปรันซ้ำ (replay)</>}
        body={<>อยากดูสถานีเดิมทำอะไรอีกครั้ง ก็เริ่มจากใบเดิม</>}
        visual={<Rewind step="replay" />}
      />
      <Explain
        id="43-010"
        section={REPLAY}
        phase="know"
        title={<>replay: เรียกกราฟจากใบนั้นอีกครั้ง</>}
        body={
          <>
            <C>{'graph.invoke(null, target.config)'}</C> — <C>null</C> = ไม่มีของใหม่เข้าแฟ้ม; กราฟเริ่มจาก state ในใบ แล้วรันสถานีที่ยังค้าง
          </>
        }
        visual={<Rewind step="replay" />}
      />
      <Output
        id="43-011"
        section={REPLAY}
        phase="know"
        title={<>ผลจริง: สถานีถูกรันครั้งที่ 3</>}
        body={
          <>
            replay ไม่ได้อ่านผลที่เซฟไว้ — tick ถูกเรียกจริงอีกครั้ง (<C>count</C> 1 → 2) และเขียนใบใหม่ 2 ใบ
          </>
        }
        snippet="replayCalls"
        notice={PROBE}
      />
      <Explain
        id="43-012"
        section={REPLAY}
        phase="parts"
        title={<>ชิ้นที่ 1: null = ไม่มีของใหม่เข้าแฟ้ม</>}
        body={
          <>
            อาร์กิวเมนต์แรกปกติคือ input ที่ไหลเข้า START; replay ส่ง <C>null</C> เพื่อใช้ state ที่อยู่ในใบนั้น ไม่เติมอะไรใหม่
          </>
        }
        visual={<Rewind step="replay" highlight="input" />}
      />
      <Explain
        id="43-013"
        section={REPLAY}
        phase="parts"
        title={<>ชิ้นที่ 2: target.config = ที่อยู่ของใบ</>}
        body={
          <>
            ไม่ใช่ <C>config</C> ของ thread ที่ชี้ใบล่าสุด; ส่งแค่ <C>thread_id</C> กราฟจะทำต่อจากใบล่าสุด (Part 41)
          </>
        }
        visual={<Rewind step="replay" highlight="address" />}
      />
      <Example
        id="43-014"
        section={REPLAY}
        phase="example"
        title={<>replay ในโค้ดจริง</>}
        body={
          <>
            <C>null</C> มาก่อน ที่อยู่ของใบมาทีหลัง; ผลคือ <C>count</C> 2 — เท่ารอบแรก
          </>
        }
        snippet="replayRun"
        lines={[[37, 37], [53, 54]]}
        highlight={[[53, 53]]}
      />
      <Error
        id="43-015"
        section={REPLAY}
        phase="watchout"
        title={<>replay ไม่ใช่ปุ่ม “ตอบใหม่”</>}
        symptom={<>replay แล้วได้เลขเดิม 2</>}
        cause={<>ใบนั้นเก็บ <C>count</C> 1 ไว้ และ tick บวกหนึ่ง</>}
        fix={<>อยากได้เส้นทางอื่นต้อง fork (หัวข้อถัดไป)</>}
        blocks={[outputs.replayRun]}
        visual={<Rewind step="replayDone" highlight="same" />}
      />

      {/* ---------------- Topic 3: fork ---------------- */}
      <Topic
        id="43-016"
        section={FORK}
        topic="fork"
        title={<>แตกกิ่งใหม่ (fork)</>}
        body={<>อยากลองค่าอื่น ก็แก้บนใบเก่าแล้วทำต่อ</>}
        visual={<Rewind step="fork" />}
      />
      <Explain
        id="43-017"
        section={FORK}
        phase="know"
        title={<>fork: เขียนใบใหม่ก่อน ยังไม่รัน</>}
        body={
          <>
            <C>updateState</C> แตกใบใหม่จากใบที่เลือกด้วยค่าที่แก้ แล้วคืนที่อยู่ของกิ่งใหม่; กราฟยังไม่ขยับจนกว่าจะ{' '}
            <C>{'invoke(null, branch)'}</C>
          </>
        }
        visual={<Rewind step="fork" />}
      />
      <Anatomy
        id="43-018"
        section={FORK}
        phase="parts"
        title={<>ชิ้นที่ 1: updateState รับอะไรบ้าง</>}
        body={<>เขียนใบใหม่ที่แตกจากใบเดิม; <C>count</C> เปลี่ยนเป็น 100</>}
        pieces={[{ text: 'graph.updateState(', n: 1 }, { text: 'target.config', n: 2 }, { text: ', ' }, { text: '{ count: 100 }', n: 3 }, { text: ')' }]}
        items={[<>คำสั่งบน <C>graph</C></>, <>ใบที่จะแตกจาก</>, <>ค่าที่จะแก้</>]}
      />
      <Explain
        id="43-019"
        section={FORK}
        phase="parts"
        title={<>ชิ้นที่ 2: branch = ที่อยู่ของกิ่งใหม่</>}
        body={
          <>
            <C>branch</C> มี <C>checkpoint_id</C> ใหม่ ชี้ใบที่ <C>values</C> เป็น <C>{'{ count: 100 }'}</C> และ <C>next</C> ยังเป็น <C>[tick]</C>
          </>
        }
        visual={<Rewind step="fork" highlight="branch" />}
      />
      <Explain
        id="43-020"
        section={FORK}
        phase="parts"
        title={<>ชิ้นที่ 3: invoke(null, branch) ให้งานค้างรัน</>}
        body={<>tick รันจริงบน <C>count</C> 100 → 101 แล้วกราฟเดินต่อจนจบ; ใบเก่ายังอยู่ครบ</>}
        visual={<Rewind step="forkRun" highlight="tick" />}
      />
      <Example
        id="43-021"
        section={FORK}
        phase="example"
        title={<>fork ในโค้ดจริง</>}
        body={<>เขียนใบที่ <C>count</C> 100 แล้ว invoke จาก <C>branch</C>; ผลคือ 101</>}
        snippet="forkRun"
        lines={[[58, 60]]}
        highlight={[[58, 58]]}
      />
      <Output
        id="43-022"
        section={FORK}
        phase="example"
        title={<>ผลจริง: history มีทั้งสองกิ่ง</>}
        body={<>ของเก่าไม่หาย; ใบใหม่ขึ้นบนสุด และ <C>step</C> ซ้ำได้เพราะแต่ละกิ่งนับเอง</>}
        snippet="history"
        notice={<>ผลจริงจาก lesson (ตัดหัวข้อออก)</>}
      />
      <Error
        id="43-023"
        section={FORK}
        phase="watchout"
        title={<>fork ที่ใบไม่มีงานค้าง: เงียบ</>}
        symptom={<><C>fork</C> คืน 100 เฉย ๆ ไม่มี tick</>}
        cause={<>ใบที่หยิบมี <C>next: []</C> — ไม่มีงานค้าง</>}
        fix={<>แตกกิ่งจากใบที่ <C>next</C> ยังมีสถานีที่จะรัน</>}
        blocks={[outputs.forkAtEnd]}
        visual={<Rewind step="noWork" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="43-024"
        section="Closing"
        title={<>replay หรือ fork</>}
        left={<>ของเดิมบนใบ → ได้ผลเดิม (แต่รันสถานีจริง)</>}
        right={<>ขีดแก้ค่าก่อน → ได้เส้นทางใหม่</>}
        takeaway={<>อยากลองเส้นทางอื่น = fork; อยากดูกระบวนการเดิมซ้ำ = replay</>}
      />
      <Summary
        id="43-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใบ = แฟ้ม + งานค้าง + ที่อยู่</>,
          <>เลือกจากค่าที่คาด + <C>next</C></>,
          <>replay = <C>{'invoke(null, ใบเดิม)'}</C></>,
          <>fork = <C>updateState</C> + <C>{'invoke(null, branch)'}</C></>,
          <>ต่อไป Part 44</>,
        ]}
      />
      <Sources
        id="43-026"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/use-time-travel">LangGraph — Use time travel (replay, fork)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph — Checkpointers (StateSnapshot fields, updateState)</A>,
          <>@langchain/langgraph-checkpoint — ชนิด <C>CheckpointMetadata</C> (ความหมายของ <C>source</C> และ <C>step</C>) ในแพ็กเกจที่ติดตั้ง</>,
        ]}
      />
    </Deck>
  );
}
