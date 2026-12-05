import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Rewind, RewindFlow } from '../visuals/part-43';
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
            จบ Part นี้ คุณหยิบ checkpoint เก่ามาทำต่อได้ — ทั้งแบบของเดิม (replay) และแบบแก้ค่าก่อน (fork) — และอ่าน
            history ที่มีหลายกิ่งได้
          </>
        }
      />
      <Explain
        id="43-002"
        section="Opening"
        title={<>Part 41: ลิ้นชักเก็บทุกใบ แต่เรายังแค่อ่าน</>}
        body={
          <>
            หลัง 2 invoke ลิ้นชักของโต๊ะเดียวมี 6 ใบ เราเคยเปิดดูแล้วปิด — บทนี้แถวเดียวกันนั้นกลายเป็นจุดเริ่ม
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
        visual={<Rewind step="rows" />}
      />
      <Explain
        id="43-004"
        section={LEAF}
        phase="know"
        title={<>ใบเก่าเอามาทำต่อได้ ไม่ใช่แค่อ่าน</>}
        body={
          <>
            แต่ละใบคือแฟ้มทั้งใบ ณ จุดนั้น + งานที่ยังค้างอยู่; ใบที่งานยังค้าง ให้กราฟทำต่อจากตรงนั้นได้
          </>
        }
        visual={<Rewind step="pick" />}
      />
      <Explain
        id="43-005"
        section={LEAF}
        phase="parts"
        title={<>ต่อไป: ทวนของเดิม แล้วบวกของใหม่</>}
        body={<>สามช่องที่ Part 20 สอนแล้ว อีกหนึ่งช่องที่เป็นของใหม่ แล้วปิดด้วยวิธีเลือกใบ</>}
        visual={<RewindFlow steps={['ทวน 3 ช่องของใบ', 'checkpoint_id', 'วิธีเลือกใบ']} />}
      />
      <Explain
        id="43-006"
        section={LEAF}
        phase="parts"
        title={<>ทวน: สามช่องของใบ (Part 20)</>}
        body={
          <>
            <C>values</C> = ของในแฟ้ม (ใบนี้มี count); <C>next</C> = งานที่ค้าง (<C>[]</C> = จบ); <C>step</C>/<C>source</C> = ป้ายบอกที่มา
          </>
        }
        visual={<Rewind step="pick" highlight="marks" />}
      />
      <Explain
        id="43-007"
        section={LEAF}
        phase="parts"
        title={<>ของใหม่: <C>checkpoint_id</C> คือที่อยู่ของใบ</>}
        body={
          <>
            ส่ง <C>config</C> ของใบนั้นให้ <C>invoke</C> ได้ — ไม่ใช่แค่ <C>thread_id</C> ที่ชี้ใบล่าสุด; ไม่มี
            checkpointer = ไม่มีใบ (Part 41)
          </>
        }
        visual={<Rewind step="pick" highlight="address" />}
      />
      <Code
        id="43-008"
        section={LEAF}
        phase="parts"
        title={<>วิธีเลือกใบ: ดูค่าที่คาด + งานที่ค้าง</>}
        body={<>ไล่จากใหม่ไปเก่า หยุดที่ใบแรกที่ค่าตรงและมีงานค้าง; ไม่เลือกด้วย <C>step</C></>}
        snippet="lesson"
        lines={[[42, 50]]}
      />
      <Output
        id="43-009"
        section={LEAF}
        phase="parts"
        title={<>ผลจริง: ใบที่เลือกถืออะไร</>}
        body={<>ครบทั้งสี่ช่องในใบเดียว — และที่อยู่ที่เอาไปส่งต่อได้</>}
        snippet="snapshot"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: replay ---------------- */}
      <Topic
        id="43-010"
        section={REPLAY}
        topic="replay"
        title={<>ย้อนไปรันซ้ำ (replay)</>}
        body={<>ของเดิม จุดเดิม รันใหม่</>}
        visual={<Rewind step="replay" />}
      />
      <Explain
        id="43-011"
        section={REPLAY}
        phase="know"
        title={<>ย้อนไปทำต่อจากใบนั้น</>}
        body={
          <>
            เรียก <C>invoke(null, target.config)</C>; สถานีก่อนใบนั้นไม่รันซ้ำ สถานีหลังใบนั้นรันใหม่หมด — และเขียนใบใหม่ต่อท้าย
          </>
        }
        visual={<Rewind step="replay" />}
      />
      <Output
        id="43-012"
        section={REPLAY}
        phase="know"
        title={<>ผลจริง: สถานีถูกรันครั้งที่ 3</>}
        body={<>replay ไม่ได้อ่านผลที่เซฟไว้ มันเรียกสถานีจริง ๆ — เลขเท่าเดิมเพราะของเดิม และเขียนเพิ่ม 2 ใบ</>}
        snippet="replayCalls"
        notice={PROBE}
      />
      <Explain
        id="43-013"
        section={REPLAY}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ replay</>}
        body={<>อาร์กิวเมนต์สองตัวที่ต้องส่ง และผลที่ถูกเขียนลงลิ้นชัก</>}
        visual={<RewindFlow steps={['null', 'target.config']} />}
      />
      <Explain
        id="43-014"
        section={REPLAY}
        phase="parts"
        title={<>ชิ้นที่ 1: อาร์กิวเมนต์แรก <C>null</C></>}
        body={
          <>
            <C>null</C> = ไม่มีของใหม่เข้าแฟ้ม ใช้ของที่บันทึกไว้ในใบนั้น (การเรียกปกติส่ง input เข้าไปก่อน)
          </>
        }
        visual={<Rewind step="replay" highlight="input" />}
      />
      <Explain
        id="43-015"
        section={REPLAY}
        phase="parts"
        title={<>ชิ้นที่ 2: <C>target.config</C> = ที่อยู่ของใบ</>}
        body={
          <>
            ส่ง <C>config</C> ของใบที่เลือก ไม่ใช่ของเธรด; ถ้าส่งแค่ <C>thread_id</C> จะได้ใบล่าสุด (Part 41)
          </>
        }
        visual={<Rewind step="replay" highlight="address" />}
      />
      <Example
        id="43-016"
        section={REPLAY}
        phase="example"
        title={<>replay ในโค้ดจริง</>}
        body={<><C>null</C> มาก่อน ที่อยู่ของใบมาทีหลัง แล้วได้ count 2 เท่าเดิม</>}
        snippet="replayRun"
        lines={[[37, 37], [52, 54]]}
      />
      <Explain
        id="43-017"
        section={REPLAY}
        phase="watchout"
        title={<>ต่อไป: จุดที่ replay ไม่ช่วย</>}
        body={<>หนึ่งจุด: หวังว่าย้อนแล้วจะได้คำตอบใหม่ — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<RewindFlow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />
      <Error
        id="43-018"
        section={REPLAY}
        phase="watchout"
        title={<>replay ไม่ใช่ปุ่ม “ตอบใหม่”</>}
        symptom={<>replay แล้วได้เลขเดิม 2</>}
        cause={<>ของบนใบคือ count 1 และ tick บวกหนึ่ง</>}
        fix={<>อยากได้เส้นทางอื่นต้อง fork (หัวข้อถัดไป)</>}
        visual={<Rewind step="replay" highlight="same-result" />}
      />

      {/* ---------------- Topic 3: fork ---------------- */}
      <Topic
        id="43-019"
        section={FORK}
        topic="fork"
        title={<>แตกกิ่งใหม่ (fork)</>}
        body={<>ขีดแก้บนใบเก่า แล้วให้กราฟทำต่อ</>}
        visual={<Rewind step="fork" />}
      />
      <Explain
        id="43-020"
        section={FORK}
        phase="know"
        title={<><C>updateState</C> เขียนใบใหม่ ยังไม่รัน</>}
        body={
          <>
            แตกใบใหม่จากใบที่เลือกด้วยค่าที่เราแก้ แล้วคืนที่อยู่ของใบนั้น; กราฟยังไม่ขยับจนกว่า{' '}
            <C>invoke(null, branch)</C>
          </>
        }
        visual={<Rewind step="fork" />}
      />
      <Explain
        id="43-021"
        section={FORK}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ fork</>}
        body={<>คำสั่งที่เขียนใบ, ที่อยู่ที่ได้คืนมา, และคำสั่งที่รันต่อ</>}
        visual={<RewindFlow steps={['updateState(config, patch)', 'branch', 'invoke(null, branch)']} />}
      />
      <Anatomy
        id="43-022"
        section={FORK}
        phase="parts"
        title={<>ชิ้นที่ 1: <C>updateState</C> รับอะไรบ้าง</>}
        pieces={[{ text: 'graph.updateState(', n: 1 }, { text: 'target.config', n: 2 }, { text: ', ' }, { text: '{ count: 100 }', n: 3 }, { text: ')' }]}
        items={[<>คำสั่งบน <C>graph</C></>, <>ใบที่จะแตกจาก</>, <>ค่าที่จะแก้ ผ่านช่อง/reducer</>]}
      />
      <Explain
        id="43-023"
        section={FORK}
        phase="parts"
        title={<>ชิ้นที่ 2: ค่าที่คืนมาคือที่อยู่ของกิ่ง</>}
        body={
          <>
            <C>branch</C> มี <C>checkpoint_id</C> ใหม่ และ <C>next</C> ยังเป็นงานค้างเดิม; ในกิ่งนี้ count เป็น 100
          </>
        }
        visual={<Rewind step="fork" highlight="branch-id" />}
      />
      <Explain
        id="43-024"
        section={FORK}
        phase="parts"
        title={<>ชิ้นที่ 3: <C>invoke(null, branch)</C> ให้งานค้างรัน</>}
        body={<>สถานีที่ค้างอยู่บนใบนั้นรันจริง count 100 + 1 = 101 แล้วกราฟเดินต่อจนจบ</>}
        visual={<Rewind step="fork" highlight="tick" />}
      />
      <Example
        id="43-025"
        section={FORK}
        phase="example"
        title={<>fork ในโค้ดจริง</>}
        body={<>เขียนใบใหม่ที่ count 100 แล้วรันต่อ ได้ 101</>}
        snippet="forkRun"
        lines={[[56, 60]]}
      />
      <Output
        id="43-026"
        section={FORK}
        phase="example"
        title={<>ผลจริง: history มีทั้งสองกิ่ง</>}
        body={<>ของเก่าไม่หาย ใบใหม่ทับบนยอด (step ซ้ำได้ เพราะแต่ละกิ่งนับเอง)</>}
        snippet="history"
        notice={<>ผลจริงจาก lesson (ตัดหัวข้อออก)</>}
      />
      <Error
        id="43-027"
        section={FORK}
        phase="watchout"
        title={<>fork ที่ใบไม่มีงานค้าง: เงียบ</>}
        symptom={<><C>fork</C> คืน 100 เฉย ๆ ไม่มี tick</>}
        cause={<>ใบที่หยิบมี <C>next: []</C> — ไม่มีงานค้าง</>}
        fix={<>แตกกิ่งจากใบที่ <C>next</C> ยังมีสถานีที่จะรัน</>}
        blocks={[outputs.forkAtEnd]}
        visual={<Rewind step="fork" highlight="no-work" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="43-028"
        section="Closing"
        title={<>replay หรือ fork</>}
        left={<>ของเดิมบนใบ → ได้ผลเดิม (แต่รันสถานีใหม่จริง)</>}
        right={<>ขีดแก้ค่าก่อน → ได้เส้นทางใหม่</>}
        takeaway={<>อยากลองเส้นทางอื่น = fork; อยากดูกระบวนการเดิมซ้ำ = replay</>}
        visual={<Rewind step="branches" />}
      />
      <Summary
        id="43-029"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใบ = แฟ้ม + งานค้าง + ที่อยู่</>,
          <>เลือกด้วยค่า + งานค้าง</>,
          <>replay = ของเดิม จุดเดิม</>,
          <>fork = แก้ค่าแล้วทำต่อ</>,
          <>ต่อไป Part 44: <C>interrupt</C></>,
        ]}
      />
      <Sources
        id="43-030"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/use-time-travel">LangGraph — Use time travel (replay, fork)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph — Checkpointers (StateSnapshot fields, Choose how to continue a thread, Update state)</A>,
          <>@langchain/langgraph-checkpoint — ชนิด <C>CheckpointMetadata</C> (ความหมายของ <C>source</C> และ <C>step</C>) ในแพ็กเกจที่ติดตั้ง</>,
        ]}
      />
    </Deck>
  );
}
