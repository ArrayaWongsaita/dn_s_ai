import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Ledger, Stack, TwoJobs, Vanishing } from '../visuals/part-28';
import { listings, meta, outputs, topics } from './part-28.data';

const MODEL = 'หน้าในสมุด: model Expense';
const MIGRATE = 'จากแบบฟอร์มเป็นตารางจริง';
const CLIENT = 'PrismaClient: เขียน อ่าน นับ ลบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part28() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="28-001"
        section="Opening"
        title={<>เก็บรายจ่ายลงฐานข้อมูลด้วย Prisma</>}
        body={<>จบ Part นี้ คุณสร้างตาราง Expense ใน SQLite ด้วย Prisma และเขียน อ่าน นับ ลบรายการได้จริง</>}
      />
      <Explain
        id="28-002"
        section="Opening"
        title={<>รายการที่พิมพ์ในเทอร์มินัลหายไปกับโปรเซส</>}
        body={<>ที่ผ่านมาข้อมูลอยู่ในตัวแปรของโปรเซส พอโปรแกรมจบก็หาย เหลือแค่ข้อความบนจอ</>}
        visual={<Vanishing />}
      />
      <Explain
        id="28-003"
        section="Opening"
        title={<>เก็บลงไฟล์เดียวบนดิสก์: dev.db</>}
        body={<>ตู้หลังร้านใน Part 21 เก็บความจำของ agent ที่นี่เก็บรายการของแอปเอง SQLite เก็บทุกอย่างในไฟล์เดียว ปิดโปรแกรมแล้วยังอยู่</>}
        visual={<Ledger step="shelf" />}
      />

      {/* ---------------- Topic 1: model ---------------- */}
      <Topic
        id="28-004"
        section={MODEL}
        topic="model"
        title={<>หน้าในสมุด: model Expense</>}
        body={<>แบบฟอร์มที่บอกว่าหน้านี้มีช่องอะไร</>}
        visual={<Ledger step="page" />}
      />
      <Explain
        id="28-005"
        section={MODEL}
        phase="know"
        title={<>model คือแบบของหน้าหนึ่งหน้า</>}
        body={<>Prisma เป็นตัวกลางที่อ่านแบบฟอร์มนี้แล้วสร้างตารางกับโค้ดให้ ประกาศครั้งเดียวว่ามี 6 ช่อง ชื่ออะไร เก็บอะไร</>}
        visual={<Ledger step="columns" />}
      />
      <Code
        id="28-006"
        section={MODEL}
        phase="know"
        title={<>แบบฟอร์มอยู่ที่ prisma/schema.prisma</>}
        body={<>บรรทัดใน <C>model</C> คือรายชื่อช่องของตาราง <C>Expense</C></>}
        snippet="schema"
        lines={[[10, 17]]}
      />
      <Explain
        id="28-007"
        section={MODEL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของหัวข้อนี้</>}
        body={<>อีก 4 สไลด์: สองกล่องบนสุด ชนิดของช่อง ค่าที่ฐานข้อมูลเติมเอง และเงินที่เก็บเป็นสตางค์</>}
        visual={<Stack steps={['1 สองกล่องบนสุด', '2 ชนิดของช่อง', '3 ค่าเริ่มต้น', '4 สตางค์']} />}
      />
      <Code
        id="28-008"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 1: สองกล่องบนสุดบอกว่าจะได้อะไร</>}
        body={<><C>generator</C> บอกว่าโค้ดที่ generate ไปอยู่ไหน <C>datasource</C> บอกว่าใช้ฐานข้อมูลอะไร</>}
        snippet="schema"
        lines={[[1, 8]]}
      />
      <Explain
        id="28-009"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 2: ชนิดของช่อง</>}
        body={<><C>Int</C> จำนวนเต็ม <C>String</C> ข้อความ <C>DateTime</C> วันเวลา และ <C>?</C> แปลว่าเว้นว่างได้</>}
        visual={<Ledger step="types" />}
      />
      <Explain
        id="28-010"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 3: ค่าที่ฐานข้อมูลเติมเอง</>}
        body={<><C>id</C> เพิ่มทีละหนึ่งด้วย <C>autoincrement</C> ส่วน <C>spentAt</C> กับ <C>createdAt</C> ใส่เวลาปัจจุบันให้</>}
        visual={<Ledger step="defaults" highlight="id" />}
      />
      <Explain
        id="28-011"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 4: เงินเก็บเป็นจำนวนเต็มสตางค์</>}
        body={<>65 บาท เก็บเป็น 6500 เพราะเลขทศนิยมบวกกันไม่แม่น <C>0.1 + 0.2</C> ได้ 0.30000000000000004</>}
        visual={<Ledger step="row" highlight="amount" />}
      />
      <Explain
        id="28-012"
        section={MODEL}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดตอนเขียน schema</>}
        body={<>2 สไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="28-013"
        section={MODEL}
        phase="watchout"
        title={<>ใส่ชื่อช่องที่ schema ไม่มี</>}
        symptom={<>create พังก่อนถึงฐานข้อมูล</>}
        cause={<>ชื่อช่องมาจาก model ไม่ใช่ตั้งเอง</>}
        fix={<>ใช้ <C>amountSatang</C> หรือแก้ schema แล้ว migrate ใหม่</>}
        visual={<Ledger step="types" wrong highlight="amount" />}
      />
      <Output
        id="28-014"
        section={MODEL}
        phase="watchout"
        title={<>ผลจริง: Prisma บอกช่องที่ขาด</>}
        body={<>แถวที่ใส่ <C>amountBaht</C> ไม่ถูกบันทึก และ error เสนอชื่อช่องที่ถูกให้</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · ตัด stack trace (…)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: migrate + generate ---------------- */}
      <Topic
        id="28-015"
        section={MIGRATE}
        topic="migrate"
        title={<>จากแบบฟอร์มเป็นตารางจริง</>}
        body={<>สองคำสั่งที่ทำให้แบบฟอร์มกลายเป็นของจริง</>}
        visual={<TwoJobs />}
      />
      <Explain
        id="28-016"
        section={MIGRATE}
        phase="know"
        title={<>migrate แก้ฐานข้อมูล generate แก้โค้ด</>}
        body={<><C>migrate</C> สร้างตารางจริงและจดไว้เป็น migration หนึ่งไฟล์ <C>generate</C> แปลง model เป็นโค้ด client</>}
        visual={<TwoJobs highlight="both" />}
      />
      <Output
        id="28-017"
        section={MIGRATE}
        phase="know"
        title={<>ผลจริง: prisma migrate dev --name init</>}
        body={<>ฐานข้อมูลกับตารางถูกสร้างในคำสั่งเดียว</>}
        notice={<>ผลจริงจากโปรเจกต์ทดลอง · ที่อยู่ไฟล์ฐานข้อมูลแทนด้วย …</>}
        snippet="migrateDev"
      />
      <Explain
        id="28-018"
        section={MIGRATE}
        phase="parts"
        title={<>ต่อไป: 3 สิ่งที่ได้จากสองคำสั่ง</>}
        body={<>ไฟล์ SQL, โฟลเดอร์ประวัติ และโค้ด client</>}
        visual={<Stack steps={['1 migration.sql', '2 prisma/migrations', '3 generated/prisma']} />}
      />
      <Code
        id="28-019"
        section={MIGRATE}
        phase="parts"
        title={<>ชิ้นที่ 1: migration.sql ที่ Prisma เขียนให้</>}
        body={<><C>CREATE TABLE</C> ตรงกับ model ทุกช่อง <C>String?</C> ออกมาเป็น TEXT ที่ไม่บังคับ</>}
        snippet="migration"
        lines={[[1, 9]]}
      />
      <Explain
        id="28-020"
        section={MIGRATE}
        phase="parts"
        title={<>ชิ้นที่ 2: prisma/migrations คือประวัติ</>}
        body={<>หนึ่งโฟลเดอร์ต่อหนึ่งครั้ง ชื่อขึ้นต้นด้วยเวลาแล้วตามด้วยชื่อที่เราตั้ง แก้มือไม่ได้</>}
        visual={<TwoJobs highlight="migrations" />}
      />
      <Output
        id="28-021"
        section={MIGRATE}
        phase="parts"
        title={<>ชิ้นที่ 3: generate สร้างโค้ด client</>}
        body={<>ไฟล์ที่ได้คือโค้ดที่เราจะ import ไปใช้ในหัวข้อถัดไป</>}
        notice={<>ผลจริงจากโปรเจกต์ทดลอง · ตัดเส้นทางโฟลเดอร์ด้วย …</>}
        snippet="generate"
      />
      <Output
        id="28-022"
        section={MIGRATE}
        phase="example"
        title={<>รัน migrate ซ้ำ: ไม่มีอะไรเปลี่ยน</>}
        body={<>เรียกคำสั่งเดิมอีกครั้งได้ ไม่พัง และไม่สร้างตารางซ้ำ</>}
        snippet="alreadySync"
      />
      <Error
        id="28-023"
        section={MIGRATE}
        phase="watchout"
        title={<>ลืม migrate: ยังไม่มีตาราง</>}
        symptom={<>create พังด้วย P2021</>}
        cause={<>generate สร้างแค่โค้ด ไม่ได้สร้างตาราง</>}
        fix={<>รัน migrate ก่อน แล้วค่อย generate</>}
        visual={<TwoJobs fails />}
      />
      <Output
        id="28-024"
        section={MIGRATE}
        phase="watchout"
        title={<>ผลจริง: The table does not exist</>}
        body={<>query ถูกส่งถึงฐานข้อมูล แต่ในไฟล์ dev.db ยังไม่มีตาราง Expense</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · ตัด stack trace (…)</>}
        snippet="probeA"
      />

      {/* ---------------- Topic 3: client + CRUD ---------------- */}
      <Topic
        id="28-025"
        section={CLIENT}
        topic="client"
        title={<>PrismaClient: เขียน อ่าน นับ ลบ</>}
        body={<>เสมียนที่ถือสมุดให้เรา</>}
        visual={<Ledger step="client" />}
      />
      <Explain
        id="28-026"
        section={CLIENT}
        phase="know"
        title={<>client คือเสมียนที่ถือสมุด</>}
        body={<>Part 21 ต่อ Postgres ด้วย connection string เดียว ที่นี่ Prisma 7 ต้องมี <C>adapter</C> ต่อ SQLite ไม่ใส่ = สร้างไม่ขึ้น</>}
        visual={<Ledger step="client" highlight="adapter" />}
      />
      <Code
        id="28-027"
        section={CLIENT}
        phase="know"
        title={<>ต่อ client ครั้งเดียวใน prisma.config.ts</>}
        body={<>เสมียนอ่านที่อยู่จากตัวแปร <C>EXPENSE_DATABASE_URL</C> ใน <C>.env</C></>}
        snippet="prismaConfig"
        lines={[[1, 3], [11, 13]]}
      />
      <Explain
        id="28-028"
        section={CLIENT}
        phase="parts"
        title={<>ต่อไป: 4 คำสั่งที่ใช้จริง</>}
        body={<><C>create</C> เขียน <C>findMany</C> อ่าน <C>count</C> นับ <C>delete</C> ลบ</>}
        visual={<Stack steps={['1 create', '2 findMany', '3 count', '4 delete']} />}
      />
      <Explain
        id="28-029"
        section={CLIENT}
        phase="parts"
        title={<>create: เขียนหนึ่งแถว</>}
        body={<>ส่ง <C>data</C> ตามชื่อช่อง แล้วได้แถวที่กรอกครบกลับมา พร้อม id กับวันที่</>}
        visual={<Ledger step="client" highlight="create" />}
      />
      <Explain
        id="28-030"
        section={CLIENT}
        phase="parts"
        title={<>findMany: อ่านหลายแถว</>}
        body={<><C>orderBy: {'{ id: "desc" }'}</C> เอาใหม่ก่อน <C>take: 5</C> เอาแค่ 5 แถว</>}
        visual={<Ledger step="client" highlight="find" />}
      />
      <Explain
        id="28-031"
        section={CLIENT}
        phase="parts"
        title={<>count: นับว่ามีกี่แถว</>}
        body={<>ได้ตัวเลขกลับมา ไม่ได้แถวกลับมา ใช้ตอบว่ามีกี่รายการ</>}
        visual={<Ledger step="client" highlight="count" />}
      />
      <Explain
        id="28-032"
        section={CLIENT}
        phase="parts"
        title={<>delete: ลบตาม id</>}
        body={<><C>where: {'{ id }'}</C> ต้องมีแถวนั้นจริง สมุดจริงขีดฆ่าแล้วขีดกลับได้ ที่นี่ลบแล้วหายเลย</>}
        visual={<Ledger step="client" highlight="delete" />}
      />
      <Code
        id="28-033"
        section={CLIENT}
        phase="example"
        title={<>ขั้นที่ 1: เขียนหนึ่งแถว</>}
        body={<><C>prisma</C> ที่ export จาก <C>prisma.config.ts</C> · create ครั้งเดียว ได้แถวที่เติม id กับวันที่ให้แล้ว</>}
        snippet="lesson31"
        lines={[[19, 25], [27, 27]]}
      />
      <Code
        id="28-034"
        section={CLIENT}
        phase="example"
        title={<>ขั้นที่ 2: อ่านกลับ นับ แล้วลบ</>}
        body={<>findMany เอา 5 แถวล่าสุด count นับ แล้ว delete ด้วย id ที่เพิ่งได้</>}
        snippet="lesson31"
        lines={[[30, 33], [35, 36], [39, 40]]}
      />
      <Output
        id="28-035"
        section={CLIENT}
        phase="example"
        title={<>ผลจริงของทั้งไฟล์</>}
        body={<>แถวถูกเขียนจริง อ่านกลับได้ นับได้ 1 แล้วลบจนเหลือศูนย์</>}
        notice={<>ตัดฟิลด์วันที่กับบล็อก rows ที่ซ้ำกัน (…)</>}
        snippet="lesson31"
      />
      <Error
        id="28-036"
        section={CLIENT}
        phase="watchout"
        title={<>ลบ id ที่ไม่มีอยู่</>}
        symptom={<>P2025: No record was found for a delete</>}
        cause={<>delete ต้องเจอแถวก่อน</>}
        fix={<>ตรวจว่ามีก่อน หรือใช้ deleteMany ถ้าลบซ้ำได้</>}
        visual={<Ledger step="client" highlight="delete" fails />}
      />
      <Output
        id="28-037"
        section={CLIENT}
        phase="watchout"
        title={<>ผลจริง: ลบครั้งแรกผ่าน ครั้งที่สองพัง</>}
        body={<>ลบได้ครั้งเดียว ครั้งที่สอง error บอกว่าไม่พบแถว</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · ตัด stack trace · พับบรรทัดข้อความยาว</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="28-038"
        section="Closing"
        title={<>เก็บในตัวแปร หรือเก็บในตาราง</>}
        left={<><B>ตัวแปรในโปรเซส</B>: เร็ว ไม่ต้อง setup</>}
        right={<><B>ตารางจริง</B>: อยู่ข้ามวัน ต้อง migrate ก่อน</>}
        takeaway={<>ข้ามวัน → ตาราง, รอบเดียว → ตัวแปร</>}
        visual={<Ledger step="shelf" />}
      />
      <Summary
        id="28-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้างตารางด้วย <C>migrate</C> + <C>generate</C></>,
          <>ต่อ client ด้วย adapter</>,
          <>ใช้ <C>create</C> <C>findMany</C> <C>count</C> <C>delete</C></>,
          <>ต่อไป Part 29: ห่อเป็น service + tool</>,
        ]}
      />
      <Sources
        id="28-040"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.prisma.io/docs/orm/v7/prisma-migrate/getting-started">Prisma Docs v7: Getting started with Prisma Migrate (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/cli/v7/migrate/dev">Prisma CLI v7: prisma migrate dev (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/generating-prisma-client">Prisma Docs v7: Generating Prisma Client (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/database-drivers">Prisma Docs v7: Database drivers (driver adapters) (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/sqlite">Prisma Docs v7: SQLite (better-sqlite3) (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/reference/error-reference">Prisma Docs v7: Error Reference (P2021, P2025) (prisma.io)</A>,
        ]}
      />
    </Deck>
  );
}
