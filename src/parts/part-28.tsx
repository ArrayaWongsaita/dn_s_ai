import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { Clerk, Folder, OnDisk, Page, Satang, TwoJobs, Vanishing } from '../visuals/part-28';
import { listings, meta, outputs, topics } from './part-28.data';

const MODEL = 'หน้าในสมุด: model Expense';
const MIGRATE = 'จากแบบฟอร์มเป็นตารางจริง';
const CLIENT = 'PrismaClient: เขียน อ่าน นับ ลบ';

export default function Part28() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="28-001"
        section="Opening"
        title={<>เก็บรายจ่ายลงฐานข้อมูลด้วย Prisma</>}
        body={<>จบ Part นี้ คุณมีตาราง Expense ใน SQLite และเขียน อ่าน นับ ลบรายการได้จริง</>}
      />
      <Explain
        id="28-002"
        section="Opening"
        title={<>รายการที่อยู่ในตัวแปรหายไปกับโปรเซส</>}
        body={<>ที่ผ่านมา รายการอยู่ในตัวแปรของโปรเซส พอโปรแกรมจบก็หายหมด เหลือแค่ข้อความบนจอ</>}
        visual={<Vanishing />}
      />
      <Explain
        id="28-003"
        section="Opening"
        title={<>ฐานข้อมูลเก็บของลงดิสก์ ปิดโปรแกรมแล้วยังอยู่</>}
        body={<>SQLite เก็บทั้งฐานข้อมูลในไฟล์เดียว dev.db ไม่ต้องเปิดเซิร์ฟเวอร์แยกเหมือน Postgres (Part 21)</>}
        visual={<OnDisk />}
      />

      {/* ---------------- Topic 1: the model ---------------- */}
      <Topic
        id="28-004"
        section={MODEL}
        topic="model"
        title={<>หน้าในสมุด: model Expense</>}
        body={<>แบบฟอร์มที่บอกว่าหน้ารายการหนึ่งมีช่องอะไร</>}
        visual={<Page step="page" />}
      />
      <Explain
        id="28-005"
        section={MODEL}
        phase="know"
        title={<>model คือแบบฟอร์มของตาราง</>}
        body={<>Prisma อ่าน model แล้วสร้างตารางกับโค้ดให้ ตารางคือรายการที่เรียงเป็นแถว แต่ละแถวมีช่องตามที่ model บอก</>}
        visual={<Page step="fields" />}
      />
      <Code
        id="28-006"
        section={MODEL}
        phase="know"
        title={<>แบบฟอร์มอยู่ที่ prisma/schema.prisma</>}
        body={<>6 ช่องใน model Expense — บรรทัดหนึ่งคือหนึ่งช่อง ตั้งแต่ id ถึง createdAt</>}
        snippet="schema"
        lines={[[10, 17]]}
      />
      <Code
        id="28-007"
        section={MODEL}
        phase="parts"
        title={<>สองกล่องบนสุด: generator กับ datasource</>}
        body={<>generator บอกว่าโค้ดที่จะ import ไปอยู่โฟลเดอร์ไหน datasource บอกว่าใช้ฐานข้อมูลอะไร — sqlite</>}
        snippet="schema"
        lines={[[1, 8]]}
      />
      <Explain
        id="28-008"
        section={MODEL}
        phase="parts"
        title={<>ชนิดของช่องบอกว่าข้างในเก็บอะไร</>}
        body={<>Int จำนวนเต็ม String ข้อความ DateTime วันเวลา และ ? ต่อท้ายชื่อช่องแปลว่าเว้นว่างได้</>}
        visual={<Page step="types" />}
      />
      <Code
        id="28-009"
        section={MODEL}
        phase="parts"
        title={<>id กับวันที่ ฐานข้อมูลเติมให้เอง</>}
        body={<>id ใช้ @default(autoincrement()) เพิ่มทีละหนึ่ง ส่วน @default(now()) ใส่เวลาตอนเขียนให้</>}
        snippet="schema"
        lines={[[11, 11], [15, 16]]}
      />
      <Explain
        id="28-010"
        section={MODEL}
        phase="parts"
        title={<>เงินเก็บเป็นจำนวนเต็มสตางค์</>}
        body={<>65 บาท เก็บเป็น 6500 สตางค์ เพราะทศนิยมเก็บไม่ลงตัว: 0.1 + 0.2 ได้ 0.30000000000000004 ไม่ใช่ 0.3</>}
        visual={<Satang />}
      />

      {/* ---------------- Topic 2: migrate and generate ---------------- */}
      <Topic
        id="28-011"
        section={MIGRATE}
        topic="migrate"
        title={<>จากแบบฟอร์มเป็นตารางจริง</>}
        body={<>สองคำสั่ง คนละงาน: สร้างตารางกับสร้างโค้ด</>}
        visual={<TwoJobs />}
      />
      <Explain
        id="28-012"
        section={MIGRATE}
        phase="know"
        title={<>migrate แก้ฐานข้อมูล generate แก้โค้ด</>}
        body={<><C>migrate dev</C> สร้างตารางใน dev.db จริง ส่วน <C>generate</C> แปลง model เป็นโค้ดที่เราเรียกใช้</>}
      />
      <Output
        id="28-013"
        section={MIGRATE}
        phase="know"
        title={<>ผลจริง: prisma migrate dev --name init</>}
        body={<>ตารางกับไฟล์ฐานข้อมูลถูกสร้างในคำสั่งเดียว</>}
        notice={<>ผลจริงจากโปรเจกต์ทดลอง · ที่อยู่ไฟล์แทนด้วย …</>}
        snippet="migrateDev"
      />
      <Code
        id="28-014"
        section={MIGRATE}
        phase="parts"
        title={<>migrate เขียน SQL ให้ในไฟล์ migration</>}
        body={<>SQL คือภาษาของฐานข้อมูล CREATE TABLE นี้ตรงกับ model ทุกช่อง String? ออกมาเป็น TEXT ที่ไม่บังคับ</>}
        snippet="migration"
        lines={[[1, 9]]}
      />
      <Explain
        id="28-015"
        section={MIGRATE}
        phase="parts"
        title={<>prisma/migrations คือประวัติการแก้</>}
        body={<>หนึ่งโฟลเดอร์ต่อหนึ่งครั้ง ชื่อขึ้นต้นด้วยเวลาแล้วตามด้วยชื่อที่ตั้งไว้ (init) เก็บไว้รันซ้ำบนเครื่องอื่น</>}
        visual={<Folder />}
      />
      <Output
        id="28-016"
        section={MIGRATE}
        phase="example"
        title={<>generate สร้างโค้ด PrismaClient</>}
        body={<>ได้โค้ด PrismaClient ที่ import ไปเรียกตาราง — Prisma 7 ไม่รัน generate ให้เองหลัง migrate</>}
        notice={<>ผลจริง · ตัดเส้นทางโฟลเดอร์ด้วย …</>}
        snippet="generate"
      />
      <Output
        id="28-017"
        section={MIGRATE}
        phase="example"
        title={<>รัน migrate ซ้ำได้ ไม่พัง</>}
        body={<>ถ้า schema ไม่เปลี่ยน Prisma บอกว่า already in sync และไม่สร้างตารางซ้ำ</>}
        snippet="alreadySync"
      />
      <Error
        id="28-018"
        section={MIGRATE}
        phase="watchout"
        title={<>ลืม migrate: ฐานข้อมูลยังไม่มีตาราง</>}
        symptom={<>เพิ่มรายการแล้วพังด้วย P2021</>}
        cause={<>generate สร้างแค่โค้ด ไม่ได้สร้างตาราง</>}
        fix={<>รัน <C>migrate</C> ให้จบก่อน แล้วค่อย <C>generate</C></>}
        visual={<TwoJobs step="fails" />}
      />
      <Output
        id="28-019"
        section={MIGRATE}
        phase="watchout"
        title={<>ผลจริง: The table `main.Expense` does not exist</>}
        body={<>คำสั่งถึงฐานข้อมูลแล้ว แต่ใน dev.db ยังไม่มีตาราง Expense</>}
        snippet="probeA"
      />

      {/* ---------------- Topic 3: PrismaClient ---------------- */}
      <Topic
        id="28-020"
        section={CLIENT}
        topic="client"
        title={<>PrismaClient: เขียน อ่าน นับ ลบ</>}
        body={<>เสมียนที่ถือสมุดแทนเรา</>}
        visual={<Clerk />}
      />
      <Explain
        id="28-021"
        section={CLIENT}
        phase="know"
        title={<>PrismaClient แปลงคำสั่งเป็น SQL ให้</>}
        body={<>เราเรียก <C>prisma.expense.create(...)</C> แล้ว PrismaClient เขียน SQL ให้ — เราไม่ต้องพิมพ์เองสักบรรทัด</>}
        visual={<Clerk step="create" />}
      />
      <Code
        id="28-022"
        section={CLIENT}
        phase="know"
        title={<>ต่อ PrismaClient ครั้งเดียว</>}
        body={<>ไฟล์ src/configs/prisma.config.ts ประกาศครั้งเดียว ใช้ทั้งโปรเจกต์; Prisma 7 ต่อ SQLite ผ่าน adapter (better-sqlite3)</>}
        snippet="prismaConfig"
        lines={[[1, 3], [11, 13]]}
        highlight={[[11, 11]]}
      />
      <Code
        id="28-023"
        section={CLIENT}
        phase="parts"
        title={<>create: เขียนหนึ่งแถว</>}
        body={<>ส่ง <C>data</C> ตามชื่อช่อง ได้แถวที่กรอกครบกลับมา พร้อม id กับเวลาที่ฐานข้อมูลเติมให้</>}
        snippet="lesson31"
        lines={[[19, 25]]}
      />
      <Code
        id="28-024"
        section={CLIENT}
        phase="parts"
        title={<>findMany: อ่านหลายแถว</>}
        body={<><C>orderBy: {'{ id: "desc" }'}</C> เอาใหม่ก่อน <C>take: 5</C> เอาแค่ 5 แถว</>}
        snippet="lesson31"
        lines={[[30, 33]]}
      />
      <Code
        id="28-025"
        section={CLIENT}
        phase="parts"
        title={<>count: นับว่ามีกี่แถว</>}
        body={<>ได้ตัวเลขกลับมา ไม่ได้แถว — <C>prisma.expense.count()</C> ใช้ตอบว่า "มีกี่รายการ"</>}
        snippet="lesson31"
        lines={[[36, 36]]}
      />
      <Code
        id="28-026"
        section={CLIENT}
        phase="parts"
        title={<>delete: ลบตาม id</>}
        body={<>where: {'{ id }'} ต้องชี้แถวที่มีจริง ลบแล้วหายเลย ไม่มีขีดฆ่าให้กู้</>}
        snippet="lesson31"
        lines={[[39, 39]]}
      />
      <Output
        id="28-027"
        section={CLIENT}
        phase="example"
        title={<>ผลจริงของทั้งไฟล์</>}
        body={<>เขียน อ่าน นับได้ 1 แล้วลบ</>}
        notice={<>created กับ rows ย่อด้วย …</>}
        snippet="lesson31"
      />
      <Error
        id="28-028"
        section={CLIENT}
        phase="watchout"
        title={<>ใส่ชื่อช่องที่ model ไม่มี</>}
        symptom={<>create พังก่อนถึงฐานข้อมูล</>}
        cause={<>ชื่อช่องต้องตรงกับ model ไม่ใช่คิดเอง</>}
        fix={<>ใช้ <C>amountSatang</C> หรือแก้ schema แล้ว migrate ใหม่</>}
        visual={<Page step="wrong" />}
      />
      <Output
        id="28-029"
        section={CLIENT}
        phase="watchout"
        title={<>ผลจริง: Argument `amountSatang` is missing</>}
        body={<>Prisma ไม่ได้ส่งคำสั่งถึงฐานข้อมูลด้วยซ้ำ — แถวไม่ถูกบันทึก</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · ตัด stack trace (…)</>}
        snippet="probeB"
      />
      <Error
        id="28-030"
        section={CLIENT}
        phase="watchout"
        title={<>ลบ id เดิมครั้งที่สอง</>}
        symptom={<>P2025: No record was found for a delete</>}
        cause={<>delete ต้องเจอแถวก่อน ครั้งแรกแถวหายไปแล้ว</>}
        fix={<>ตรวจว่ามีแถวก่อน หรือใช้ <C>deleteMany</C></>}
        visual={<Clerk step="missing" />}
      />
      <Output
        id="28-031"
        section={CLIENT}
        phase="watchout"
        title={<>ผลจริง: ครั้งแรกผ่าน ครั้งที่สองพัง</>}
        body={<>ลบได้ครั้งเดียว ครั้งที่สอง error บอกว่าไม่พบแถว</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · ตัด stack trace (…)</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="28-032"
        section="Closing"
        title={<>เก็บในตัวแปร หรือเก็บในตาราง</>}
        left={<><B>ตัวแปรในโปรเซส</B> — เร็ว ไม่ต้องตั้งอะไร</>}
        right={<><B>ตารางจริง</B> — อยู่ข้ามวัน แต่ต้อง migrate ก่อน</>}
        takeaway={<>ข้ามวัน → ตาราง · รอบเดียว → ตัวแปร</>}
      />
      <Summary
        id="28-033"
        section="Closing"
        title={<>คุณทำได้แล้ว</>}
        items={[
          <><C>model</C> → <C>migrate</C> → <C>generate</C> → CRUD</>,
          <>ต่อ <C>PrismaClient</C> ด้วย adapter</>,
          <>เงินเก็บเป็นจำนวนเต็มสตางค์</>,
          <>ต่อไป Part 29: ห่อให้ agent เรียก</>,
        ]}
      />
      <Sources
        id="28-034"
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
