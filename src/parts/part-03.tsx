import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Stack, Tray } from '../visuals/part-03';
import { listings, meta, outputs, topics } from './part-03.data';

const SCHEMA = 'schema: แบบถาดด้วย zod';
const MODE = 'JSON mode แล้วตรวจด้วย zod';
const STRICT = 'json_schema strict: ส่งแม่พิมพ์ไปด้วย';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part03() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="3-001"
        section="Opening"
        title={<>ให้ LLM ตอบเป็น JSON</>}
        body={<>จบ Part นี้ คุณได้คำตอบเป็น object ที่โค้ดใช้ต่อได้ และรู้ทันทีเมื่อข้อมูลผิดรูป</>}
      />
      <Explain
        id="3-002"
        section="Opening"
        title={<>ข้อความยาว ๆ โค้ดหยิบไปใช้ยาก</>}
        body={<>คำตอบที่ผ่านมาเป็นข้อความ อยากรู้แค่อายุ โค้ดต้องเดาเองว่าอยู่ตรงไหน เหมือนข้าวราดที่คละกันในจาน</>}
        visual={<Tray step="free" />}
      />
      <Explain
        id="3-003"
        section="Opening"
        title={<>อยากได้แบบถาดหลุม: ทุกช่องมีชื่อ</>}
        body={<>JSON จัดคำตอบเป็นช่อง มีชื่อกำกับ โค้ดหยิบ <C>student.age</C> ได้เลย</>}
        visual={<Tray step="tray" highlight="age" />}
      />

      {/* ---------------- Topic 1: schema ---------------- */}
      <Topic id="3-004" section={SCHEMA} topic="schema" title={<>schema: แบบถาดด้วย zod</>} body={<>สัญญาว่าคำตอบต้องมีช่องอะไร</>} visual={<Tray step="schema" />} />
      <Explain
        id="3-005"
        section={SCHEMA}
        phase="know"
        title={<>schema คือแบบถาด</>}
        body={<>บอกว่ามีช่องอะไร ใส่อะไรได้ <B>zod</B> ใช้แบบนี้ตรวจของจริงทีหลัง เช่น age ต้องเป็นจำนวนเต็ม</>}
        visual={<Tray step="schema" highlight="age" />}
      />
      <Code
        id="3-006"
        section={SCHEMA}
        phase="know"
        title={<>แบบถาดเขียนด้วย zod</>}
        body={<><C>z.object</C> หนึ่งก้อน หนึ่งบรรทัดต่อหนึ่งช่อง</>}
        snippet="lesson"
        lines={[[16, 21]]}
      />
      <Explain
        id="3-007"
        section={SCHEMA}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ schema</>}
        body={<>ชนิดของช่อง, กฎเพิ่ม, type ที่ได้ฟรี และการแปลงให้โมเดลอ่าน</>}
        visual={<Stack steps={['1 ชนิดช่อง', '2 กฎเพิ่ม', '3 z.infer', '4 z.toJSONSchema']} />}
      />
      <Explain
        id="3-008"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 1: ชนิดของแต่ละช่อง</>}
        body={<><C>z.string()</C> ข้อความ <C>z.number()</C> ตัวเลข <C>z.array(z.string())</C> รายการข้อความ</>}
        visual={<Tray step="schema" highlight="types" />}
      />
      <Explain
        id="3-009"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 2: กฎเพิ่มในช่อง</>}
        body={<><C>.int()</C> ต้องเป็นจำนวนเต็ม <C>.min(0).max(4)</C> เกรดต้องอยู่ระหว่าง 0 ถึง 4</>}
        visual={<Tray step="schema" highlight="grade" />}
      />
      <Code
        id="3-010"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 3: ได้ type ฟรีด้วย z.infer</>}
        body={<>เขียน schema ครั้งเดียว ได้ทั้งตัวตรวจและ type <C>Student</C></>}
        snippet="lesson"
        lines={[[16, 23]]}
        highlight={[[23, 23]]}
      />
      <Explain
        id="3-011"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 4: แปลงเป็นภาษาที่โมเดลอ่าน</>}
        body={<>โมเดลไม่รู้จัก zod <C>z.toJSONSchema</C> แปลงเป็น JSON Schema ซึ่งเป็นมาตรฐานกลาง</>}
        visual={<Stack steps={['zod schema', 'z.toJSONSchema', 'JSON Schema', 'โมเดลอ่าน']} highlight={1} />}
      />
      <Output
        id="3-012"
        section={SCHEMA}
        phase="parts"
        title={<>JSON Schema ที่ได้จริง</>}
        body={<>ได้ <C>required</C> ครบทุกช่อง และ <C>additionalProperties: false</C> (ห้ามมีช่องเกิน) มาให้เอง</>}
        notice={<>ตัดบางช่องและรวมบรรทัดให้สั้น (…)</>}
        snippet="schemaJson"
      />
      <Code
        id="3-013"
        section={SCHEMA}
        phase="example"
        title={<>ใส่ schema ลงใน system</>}
        body={<>บอกกฎ แล้วแนบ JSON Schema ไว้ใน system prompt</>}
        snippet="lesson"
        lines={[[27, 34]]}
      />

      {/* ---------------- Topic 2: JSON mode ---------------- */}
      <Topic id="3-014" section={MODE} topic="jsonmode" title={<>JSON mode แล้วตรวจด้วย zod</>} body={<>ขอ JSON แล้วตรวจก่อนใช้</>} visual={<Tray step="check" />} />
      <Explain
        id="3-015"
        section={MODE}
        phase="know"
        title={<>ครัวใส่ถาดให้ คนตรวจเช็คก่อนเสิร์ฟ</>}
        body={<><C>json_object</C> บอกครัวให้ตอบเป็น JSON แต่ไม่บังคับช่อง เราจึงให้ zod ตรวจทุกช่องก่อนใช้</>}
        visual={<Tray step="check" highlight="age" />}
      />
      <Output
        id="3-016"
        section={MODE}
        phase="know"
        title={<>ผลจริง: ได้ object ที่ใช้ต่อได้</>}
        body={<>ผ่านการตรวจแล้ว เรียก <C>student.name</C>, <C>student.age</C> ได้เลย</>}
        snippet="student"
      />
      <Explain
        id="3-017"
        section={MODE}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ JSON mode</>}
        body={<>ขอ JSON, แปลงเป็น object, ตรวจ และบอกเมื่อผิด</>}
        visual={<Stack steps={['1 response_format', '2 JSON.parse', '3 safeParse', '4 prettifyError']} />}
      />
      <Explain
        id="3-018"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 1: response_format</>}
        body={<>ใส่ <C>{'{ type: "json_object" }'}</C> ในใบสั่ง ครัวตอบเป็น JSON ที่ parse ได้ แต่ไม่รับประกันช่อง</>}
        visual={<Tray step="check" highlight="format" />}
      />
      <Explain
        id="3-019"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 2: JSON.parse</>}
        body={<><C>content</C> ที่ได้ยังเป็น string หน้าตาเหมือน JSON ต้อง parse ก่อนจึงเป็น object</>}
        visual={<Flow steps={['"{…}" string', 'JSON.parse', 'object']} highlight={1} />}
      />
      <Explain
        id="3-020"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 3: safeParse</>}
        body={<>ตรวจกับ schema โดยไม่ throw ได้ <C>success: true</C> พร้อม <C>data</C> หรือ <C>false</C> พร้อม <C>error</C></>}
        visual={<Tray step="check" highlight="checker" />}
      />
      <Code
        id="3-021"
        section={MODE}
        phase="parts"
        title={<>ชิ้นที่ 4: ผิดแล้วบอกให้อ่านง่าย</>}
        body={<><C>z.prettifyError</C> ทำ error เป็นข้อความทีละบรรทัด แล้วหยุดโปรแกรม</>}
        snippet="lesson"
        lines={[[56, 63]]}
        highlight={[[61, 61]]}
      />
      <Code
        id="3-022"
        section={MODE}
        phase="example"
        title={<>askJson ทั้งฟังก์ชัน</>}
        body={<>JSON mode และ JSON.parse อยู่ในฟังก์ชันเดียว</>}
        snippet="lesson"
        lines={[[37, 46], [52, 53]]}
        highlight={[[45, 45]]}
      />
      <Explain
        id="3-023"
        section={MODE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>3 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="3-024"
        section={MODE}
        phase="watchout"
        title={<>ไม่ใช้ JSON mode: มี ```json ครอบ</>}
        symptom={<><C>JSON.parse</C> พังด้วย SyntaxError</>}
        cause={<>โมเดลห่อคำตอบด้วย markdown</>}
        fix={<>ใส่ <C>response_format</C></>}
        visual={<Tray step="free" fences />}
      />
      <Output
        id="3-025"
        section={MODE}
        phase="watchout"
        title={<>ของจริงที่ parse ไม่ได้</>}
        body={<>ขึ้นต้นด้วย ```json <C>JSON.parse</C> จึงพังตั้งแต่ตัวแรก</>}
        notice={<>คำตอบจริงยาวมาก ตัดไว้ที่ …</>}
        snippet="fenced"
      />
      <Error
        id="3-026"
        section={MODE}
        phase="watchout"
        title={<>JSON mode แต่ไม่บอก schema: ได้ช่องอื่น</>}
        symptom={<><C>safeParse</C> ไม่ผ่าน</>}
        cause={<>โมเดลตั้งชื่อช่องเอง เช่นซ้อนไว้ใน <C>student</C></>}
        fix={<>แนบ schema ใน system หรือใช้ strict</>}
        visual={<Tray step="check" fails />}
      />
      <Output
        id="3-027"
        section={MODE}
        phase="watchout"
        title={<>zod บอกครบทุกช่องที่หาย</>}
        body={<>JSON parse ได้ แต่ไม่มี name age grade subjects ที่ชั้นบนสุด</>}
        snippet="wrongShape"
      />
      <Error
        id="3-028"
        section={MODE}
        phase="watchout"
        title={<>ไม่บอกในข้อความว่าเอา JSON: ได้ {'{}'}</>}
        symptom={<>ได้ <C>{'{}'}</C> ว่างเปล่า</>}
        cause={<>json_object ต้องมีข้อความสั่งให้ตอบ JSON ด้วย</>}
        fix={<>เขียนใน system หรือ user ว่าตอบเป็น JSON</>}
        visual={<Tray step="check" empty />}
      />

      {/* ---------------- Topic 3: strict ---------------- */}
      <Topic id="3-029" section={STRICT} topic="strict" title={<>json_schema strict: ส่งแม่พิมพ์ไปด้วย</>} body={<>ให้ครัวเทลงแม่พิมพ์</>} visual={<Tray step="mold" />} />
      <Explain
        id="3-030"
        section={STRICT}
        phase="know"
        title={<>แนบแม่พิมพ์ไปกับใบสั่ง</>}
        body={<>แทนการหวังให้โมเดลทำตาม prompt เราแนบ schema ไปกับ request ผู้ให้บริการจะบังคับให้ได้รูปนี้</>}
        visual={<Tray step="mold" highlight="edges" />}
      />
      <Output
        id="3-031"
        section={STRICT}
        phase="know"
        title={<>ผลจริงแบบ strict</>}
        body={<>ไม่มี system บอกรูปเลย แต่ได้ช่องครบตาม schema</>}
        notice={<>ตัดรายวิชาตรงกลางออก (…)</>}
        snippet="strict"
      />
      <Explain
        id="3-032"
        section={STRICT}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ strict</>}
        body={<>ส่วนของ response_format, เงื่อนไขของ schema และการตรวจซ้ำ</>}
        visual={<Stack steps={['1 json_schema', '2 required ครบ', '3 .parse()']} />}
      />
      <Anatomy
        id="3-033"
        section={STRICT}
        phase="parts"
        title={<>ชิ้นที่ 1: json_schema ใน response_format</>}
        pieces={[
          { text: '{ ' },
          { text: 'type: "json_schema"', n: 1 },
          { text: ', json_schema: { ' },
          { text: 'name', n: 2 },
          { text: ', ' },
          { text: 'strict: true', n: 3 },
          { text: ', ' },
          { text: 'schema', n: 4 },
          { text: ' } }' },
        ]}
        items={[<>แบบที่แนบ schema</>, <>ชื่อเรียก schema นี้</>, <>ขอให้ทำตามเคร่งครัด</>, <>JSON Schema จาก z.toJSONSchema</>]}
      />
      <Explain
        id="3-034"
        section={STRICT}
        phase="parts"
        title={<>ชิ้นที่ 2: เงื่อนไขของ strict</>}
        body={<>ทุกช่องต้องอยู่ใน <C>required</C> และห้ามมีช่องเกิน (<C>additionalProperties: false</C>) z.toJSONSchema ใส่ให้แล้ว</>}
        visual={<Tray step="mold" highlight="edges" />}
      />
      <Explain
        id="3-035"
        section={STRICT}
        phase="parts"
        title={<>ชิ้นที่ 3: ยังตรวจซ้ำด้วย parse</>}
        body={<>แม่พิมพ์จริงบังคับได้แน่ แต่ผู้ให้บริการบางเจ้าอาจไม่ทำตาม strict <C>.parse()</C> จะ throw ทันทีถ้าผิด</>}
        visual={<Tray step="mold" checker />}
      />
      <Code
        id="3-036"
        section={STRICT}
        phase="example"
        title={<>strict ในโค้ดจริง</>}
        body={<>request ที่แนบ schema แล้ว parse ผลอีกชั้น</>}
        snippet="lesson"
        lines={[[77, 85], [89, 91]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="3-037"
        section="Closing"
        title={<>ใช้แบบไหนดี</>}
        left={<><B>json_object</B>: schema ใน prompt แล้ว <C>safeParse</C></>}
        right={<><B>strict</B>: schema ไปกับ request แล้ว <C>.parse()</C></>}
        takeaway={<>ผู้ให้บริการรองรับ strict ก็ใช้ strict</>}
      />
      <Summary
        id="3-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน schema ด้วย zod</>,
          <>ขอ JSON ด้วย <C>response_format</C></>,
          <><C>JSON.parse</C> แล้ว <C>safeParse</C></>,
          <>ใช้ json_schema strict</>,
          <>ต่อไป Part 4: ให้โมเดลขอเรียก tool</>,
        ]}
      />
      <Sources
        id="3-039"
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
