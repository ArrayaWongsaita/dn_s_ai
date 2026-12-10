import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { FenceCard, ModeGate, Mould, NestedTray, ParseGate, Plate, Tray } from '../visuals/part-03';
import { listings, meta, outputs, topics } from './part-03.data';

const SCHEMA = 'schema: แบบถาดของคำตอบ';
const MODE = 'JSON mode: ขอ JSON แล้วตรวจ';
const STRICT = 'json_schema strict: ส่งแม่พิมพ์ไปด้วย';

export default function Part03() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="3-001"
        section="Opening"
        title={<>ให้ LLM ตอบเป็น JSON</>}
        body={<>จบ Part นี้ คุณได้คำตอบเป็นข้อมูลที่โค้ดหยิบใช้ต่อได้ และรู้ทันทีเมื่อคำตอบผิดรูป</>}
      />
      <Explain
        id="3-002"
        section="Opening"
        title={<>คำตอบเป็นข้อความ โค้ดหยิบค่าออกมาไม่ได้</>}
        body={<>ถามชื่อกับอายุ ได้ประโยคยาว ๆ เหมือนข้าวราดที่คละกันในจาน แต่โค้ดอยากได้แค่ <C>student.age</C> ต้องเดาว่าตัวเลขอยู่ตรงไหน</>}
        visual={<Plate />}
      />
      <Explain
        id="3-003"
        section="Opening"
        title={<>JSON แบ่งคำตอบเป็นช่องมีชื่อ</>}
        body={<>JSON คือข้อความที่จัดเป็นช่อง แต่ละช่องมีชื่อและค่า โค้ดอ่าน <C>student.age</C> ได้ตรง ๆ</>}
        visual={<Tray step="json" />}
      />
      <Explain
        id="3-004"
        section="Opening"
        title={<>ข้อความ JSON ต้องแปลงก่อนใช้</>}
        body={<><C>JSON.parse</C> เปลี่ยนข้อความ JSON เป็น object แล้วเราจึงเรียก <C>.age</C> ได้</>}
        visual={<ParseGate />}
      />

      {/* ---------------- Topic 1: schema ---------------- */}
      <Topic id="3-005" section={SCHEMA} topic="schema" title={<>schema: แบบถาดของคำตอบ</>} body={<>บอกว่าคำตอบต้องมีช่องอะไร ชนิดไหน</>} visual={<Tray step="schema" />} />
      <Explain
        id="3-006"
        section={SCHEMA}
        phase="know"
        title={<>JSON บอกแค่รูปแบบ ไม่ได้บอกช่อง</>}
        body={<>ถ้าเราไม่กำหนด โมเดลจะเลือกชื่อช่องเอง บางทีขาด บางทีเกิน โค้ดที่รอค่าอยู่จึงพัง</>}
        visual={<Tray step="blank" />}
      />
      <Explain
        id="3-007"
        section={SCHEMA}
        phase="know"
        title={<>schema คือแบบถาดที่เรากำหนด</>}
        body={<>กำหนดชื่อและชนิดของทุกช่อง เราเขียนด้วย <B>zod</B> ไลบรารีที่ใช้ตรวจของจริง</>}
        visual={<Tray step="schema" highlight="frame" />}
      />
      <Code
        id="3-008"
        section={SCHEMA}
        phase="know"
        title={<>เขียน schema ด้วย zod</>}
        body={<><C>z.object</C> หนึ่งก้อน หนึ่งบรรทัดต่อหนึ่งช่อง อ่านออกเลยว่าคำตอบต้องมีอะไร</>}
        snippet="lesson"
        lines={[[1, 1], [16, 21]]}
      />
      <Steps
        id="3-009"
        section={SCHEMA}
        phase="parts"
        title={<>4 ชิ้นของ schema</>}
        items={[
          <>ชนิดของแต่ละช่อง</>,
          <>กฎเพิ่ม เช่น <C>.int()</C> และ <C>.min/.max</C></>,
          <>type ที่ได้ฟรีด้วย <C>z.infer</C></>,
          <>แปลงให้โมเดลอ่านด้วย <C>z.toJSONSchema</C></>,
        ]}
      />
      <Explain
        id="3-010"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 1: ชนิดของแต่ละช่อง</>}
        body={<><C>z.string()</C> ข้อความ <C>z.number()</C> ตัวเลข <C>z.array(z.string())</C> รายการข้อความ</>}
        visual={<Tray step="schema" highlight="types" />}
      />
      <Explain
        id="3-011"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 2: กฎเพิ่มในช่อง</>}
        body={<><C>.int()</C> บังคับจำนวนเต็ม <C>.min(0).max(4)</C> บังคับเกรดให้อยู่ 0 ถึง 4</>}
        visual={<Tray step="schema" highlight="grade" />}
      />
      <Code
        id="3-012"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 3: ได้ type ฟรีด้วย z.infer</>}
        body={<>เขียน schema ครั้งเดียว <C>z.infer</C> แปลงเป็น type <C>Student</C> ให้เรา</>}
        snippet="lesson"
        lines={[[16, 23]]}
        highlight={[[23, 23]]}
      />
      <Code
        id="3-013"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 4: แปลงเป็น JSON Schema</>}
        body={<>โมเดลไม่รู้จัก zod แต่ <C>z.toJSONSchema</C> แปลง schema เป็น JSON Schema ที่โมเดลอ่านได้</>}
        snippet="lesson"
        lines={[[25, 27]]}
      />
      <Output
        id="3-014"
        section={SCHEMA}
        phase="example"
        title={<>JSON Schema ที่ได้จริง</>}
        body={<>ได้ <C>required</C> ครบทุกช่อง และ <C>additionalProperties: false</C> (ห้ามช่องเกิน) มาให้เอง</>}
        notice={<>ตัดบางช่องและรวมบรรทัดให้สั้น (…)</>}
        snippet="schemaJson"
      />
      <Code
        id="3-015"
        section={SCHEMA}
        phase="example"
        title={<>แนบ JSON Schema ไปกับ system</>}
        body={<>system บอกว่าตอบ JSON เท่านั้น แล้วต่อท้ายด้วย JSON Schema ของเรา</>}
        snippet="lesson"
        lines={[[29, 34]]}
        highlight={[[33, 33]]}
      />

      {/* ---------------- Topic 2: JSON mode ---------------- */}
      <Topic id="3-016" section={MODE} topic="jsonmode" title={<>JSON mode: ขอ JSON แล้วตรวจ</>} body={<>ขอให้ตอบ JSON แล้วตรวจทุกช่องก่อนใช้</>} visual={<ModeGate />} />
      <Explain
        id="3-017"
        section={MODE}
        phase="know"
        title={<>แค่ขอใน system ยังไม่พอ</>}
        body={<>ถึงสั่งใน system แล้ว โมเดลก็ยังห่อคำตอบด้วย markdown อย่าง <C>{'```json'}</C> ทำให้ <C>JSON.parse</C> พังตั้งแต่ตัวแรก</>}
        visual={<FenceCard />}
      />
      <Explain
        id="3-018"
        section={MODE}
        phase="know"
        title={<>JSON mode รับประกันแค่ว่า parse ได้</>}
        body={<>ใส่ <C>{'{ type: "json_object" }'}</C> ใน request โมเดลจึงตอบ JSON ที่ parse ได้ แต่ชื่อและชนิดของช่องยังไม่รับประกัน</>}
        visual={<ModeGate highlight="flag" />}
      />
      <Explain
        id="3-019"
        section={MODE}
        phase="know"
        title={<>zod ตรวจคำตอบก่อนใช้</>}
        body={<>เอา object ที่ parse ได้มาตรวจกับ schema อีกชั้น <C>safeParse</C> บอกว่าผ่านหรือไม่ผ่าน</>}
        visual={<Tray step="json" check="pass" />}
      />
      <Steps
        id="3-020"
        section={MODE}
        phase="parts"
        title={<>4 ชิ้นของ JSON mode</>}
        items={[
          <><C>response_format</C> ขอ JSON</>,
          <><C>JSON.parse</C> แปลงเป็น object</>,
          <><C>safeParse</C> ตรวจกับ schema</>,
          <><C>prettifyError</C> อ่าน error ให้ง่าย</>,
        ]}
      />
      <Code
        id="3-021"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 1: response_format</>}
        body={<>ใส่ <C>{'{ type: "json_object" }'}</C> ต่อท้าย request โมเดลตอบเป็น JSON ที่ parse ได้</>}
        snippet="lesson"
        lines={[[38, 46]]}
        highlight={[[45, 45]]}
      />
      <Explain
        id="3-022"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 2: JSON.parse</>}
        body={<><C>content</C> ที่ได้ยังเป็น string หน้าตาเหมือน JSON ต้อง parse ก่อนจึงเป็น object</>}
        visual={<ParseGate highlight="gate" />}
      />
      <Explain
        id="3-023"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 3: safeParse</>}
        body={<>ตรวจกับ schema โดยไม่ throw แล้วคืน <C>success: true</C> พร้อม <C>data</C> หรือ <C>false</C> พร้อม <C>error</C></>}
        visual={<Tray step="json" check="pass" highlight="checker" />}
      />
      <Code
        id="3-024"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 4: prettifyError</>}
        body={<><C>z.prettifyError</C> ทำ error เป็นข้อความทีละบรรทัดให้อ่านง่าย</>}
        snippet="lesson"
        lines={[[56, 63]]}
        highlight={[[61, 61]]}
      />
      <Code
        id="3-025"
        section={MODE}
        phase="example"
        title={<>askJson ทั้งฟังก์ชัน</>}
        body={<>JSON mode กับ <C>JSON.parse</C> อยู่ในฟังก์ชันเดียว</>}
        snippet="lesson"
        lines={[[37, 46], [52, 53]]}
        highlight={[[45, 45], [52, 52]]}
      />
      <Output
        id="3-026"
        section={MODE}
        phase="example"
        title={<>ผลจริง: ได้ object ที่ใช้ต่อได้</>}
        body={<>ผ่านการตรวจแล้ว เรียก <C>student.name</C> กับ <C>student.age</C> ได้เลย</>}
        snippet="student"
      />
      <Error
        id="3-027"
        section={MODE}
        phase="watchout"
        title={<>ไม่ใช้ JSON mode: markdown ครอบคำตอบ</>}
        symptom={<><C>JSON.parse</C> พังด้วย SyntaxError</>}
        cause={<>โมเดลห่อคำตอบด้วย markdown fences</>}
        fix={<>ใส่ <C>response_format</C></>}
        visual={<FenceCard focus />}
      />
      <Output
        id="3-028"
        section={MODE}
        phase="watchout"
        title={<>ของจริงที่ parse ไม่ได้</>}
        body={<>คำตอบขึ้นต้นด้วย markdown อย่าง <C>{'```json'}</C> <C>JSON.parse</C> จึงพังตั้งแต่ตัวแรก</>}
        notice={<>คำตอบจริงยาวมาก ตัดไว้ที่ …</>}
        snippet="fenced"
      />
      <Error
        id="3-029"
        section={MODE}
        phase="watchout"
        title={<>JSON mode แต่ไม่บอก schema: ช่องไม่ตรง</>}
        symptom={<><C>safeParse</C> ไม่ผ่าน</>}
        cause={<>โมเดลตั้งชื่อช่องเอง เช่นซ้อนไว้ใน <C>student</C></>}
        fix={<>แนบ schema ใน system หรือใช้ strict</>}
        visual={<NestedTray />}
      />
      <Output
        id="3-030"
        section={MODE}
        phase="watchout"
        title={<>zod บอกครบทุกช่องที่หาย</>}
        body={<>JSON parse ได้ แต่ไม่มี <C>name</C> <C>age</C> <C>grade</C> <C>subjects</C> ที่ชั้นบนสุด</>}
        snippet="wrongShape"
      />
      <Error
        id="3-031"
        section={MODE}
        phase="watchout"
        title={<>ไม่บอกว่าเอา JSON: ได้ <C>{'{}'}</C></>}
        symptom={<>ได้ <C>{'{}'}</C> ว่างเปล่า</>}
        cause={<><C>json_object</C> ต้องมีข้อความสั่งให้ตอบ JSON ด้วย</>}
        fix={<>เขียนใน system หรือ user ว่าตอบเป็น JSON</>}
        visual={<Tray step="empty" check="fail" />}
      />

      {/* ---------------- Topic 3: strict ---------------- */}
      <Topic id="3-032" section={STRICT} topic="strict" title={<>json_schema strict: ส่งแม่พิมพ์ไปด้วย</>} body={<>ให้ผู้ให้บริการบังคับรูปตั้งแต่ต้น</>} visual={<Mould />} />
      <Explain
        id="3-033"
        section={STRICT}
        phase="know"
        title={<>แนบแม่พิมพ์ไปกับ request</>}
        body={<>แทนที่จะตรวจแล้วขอใหม่ เราแนบ schema ไปกับ request ผู้ให้บริการจึงบังคับให้ได้รูปนี้</>}
        visual={<Mould highlight="slip" />}
      />
      <Output
        id="3-034"
        section={STRICT}
        phase="know"
        title={<>ผลจริงแบบ strict</>}
        body={<>ไม่มี system บอกรูปเลย แต่ได้ช่องครบตาม schema</>}
        notice={<>ตัดรายวิชาตรงกลางออก (…)</>}
        snippet="strict"
      />
      <Steps
        id="3-035"
        section={STRICT}
        phase="parts"
        title={<>3 ชิ้นของ strict</>}
        items={[
          <><C>json_schema</C> ใน <C>response_format</C></>,
          <><C>required</C> ครบและ <C>additionalProperties: false</C></>,
          <><C>.parse()</C> ตรวจซ้ำอีกชั้น</>,
        ]}
      />
      <Anatomy
        id="3-036"
        section={STRICT}
        phase="parts"
        title={<>ชิ้นที่ 1: json_schema</>}
        body={<>เปลี่ยนจาก <C>json_object</C> เป็น <C>json_schema</C> แล้วแนบ schema ไปด้วย</>}
        pieces={[
          { text: 'json_schema: { ' },
          { text: 'name', n: 1 },
          { text: ', ' },
          { text: 'strict: true', n: 2 },
          { text: ', ' },
          { text: 'schema', n: 3 },
          { text: ' }' },
        ]}
        items={[
          <>ชื่อเรียก schema นี้</>,
          <>ขอให้ทำตามเคร่งครัด</>,
          <>schema จาก <C>z.toJSONSchema</C></>,
        ]}
      />
      <Explain
        id="3-037"
        section={STRICT}
        phase="parts"
        title={<>ชิ้นที่ 2: เงื่อนไขของ strict</>}
        body={<>ทุกช่องต้องอยู่ใน <C>required</C> และห้ามมีช่องเกิน (<C>additionalProperties: false</C>) <C>z.toJSONSchema</C> ใส่ให้แล้ว</>}
        visual={<Mould highlight="required" />}
      />
      <Explain
        id="3-038"
        section={STRICT}
        phase="parts"
        title={<>ชิ้นที่ 3: ยังตรวจซ้ำด้วย parse</>}
        body={<>ผู้ให้บริการบางเจ้าอาจไม่ทำตาม strict <C>.parse()</C> จะ throw ทันทีถ้าผิด</>}
        visual={<Mould highlight="checker" />}
      />
      <Code
        id="3-039"
        section={STRICT}
        phase="example"
        title={<>strict ในโค้ดจริง</>}
        body={<>แนบ schema ไปกับ request แล้ว parse ผลอีกชั้น</>}
        snippet="lesson"
        lines={[[77, 85], [89, 91]]}
        highlight={[[81, 81]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="3-040"
        section="Closing"
        title={<>ใช้แบบไหนดี</>}
        left={<><B>json_object</B>: schema อยู่ใน system แล้วใช้ <C>safeParse</C></>}
        right={<><B>strict</B>: schema ไปกับ request แล้วใช้ <C>.parse()</C></>}
        takeaway={<>ผู้ให้บริการรองรับ strict ก็ใช้ strict</>}
      />
      <Summary
        id="3-041"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน schema ด้วย zod</>,
          <>ขอ JSON ด้วย <C>response_format</C></>,
          <><C>JSON.parse</C> แล้ว <C>safeParse</C></>,
          <>ใช้ strict เมื่อรองรับ</>,
          <>ต่อไป Part 4: ให้โมเดลขอเรียก tool</>,
        ]}
      />
      <Sources
        id="3-042"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://zod.dev/basics">Zod docs: Basic usage (parse, safeParse, z.infer) (zod.dev)</A>,
          <A href="https://zod.dev/json-schema">Zod docs: JSON Schema (z.toJSONSchema) (zod.dev)</A>,
          <A href="https://zod.dev/error-formatting">Zod docs: Formatting errors (z.prettifyError) (zod.dev)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: response_format json_object, json_schema (github.com/openai/openai-openapi)</A>,
        ]}
      />
    </Deck>
  );
}
