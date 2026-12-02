import { reactive } from 'vue';
import heroImageDefault from '@/assets/landing/intro.webp';
import starterImageDefault from '@/assets/landing/playlearn.webp';
import explorerImageDefault from '@/assets/landing/roboticcamp.webp';
import masterImageDefault from '@/assets/landing/precompete.webp';
import certificateDefault from '@/assets/landing/cretificate.webp';
import promotionsPhotoDefault from '@/assets/landing/promotions.webp';
import happyPlayTimePhotoDefault from '@/assets/landing/happyplaytime.webp';
import exploringSpacePhotoDefault from '@/assets/landing/exploringspace.webp';
import takeawayMicrobitPhotoDefault from '@/assets/landing/takeaway.webp';
import takeawayPythonPhotoDefault from '@/assets/landing/takegreen.webp';
import precompetePhotoDefault from '@/assets/landing/precompete.webp';
import inside1PhotoDefault from '@/assets/landing/inside1.webp';
import botBuilder390Default from '@/assets/landing/bot-builder-390.webp';
import logoDefault from '@/assets/landing/logo.png';
import type {
  HeaderState,
  HeroState,
  BenefitsState,
  ActivityFormatsState,
  CourseMatcherState,
  LearningMethodState,
  StudentProjectsState,
  ParentProofState,
  DiscoveryClassState,
  FaqState,
  GalleryState,
  ActivityGalleryState,
  QuizState,
  BranchesState,
  CtaState,
  FooterState,
  PromotionsPageState,
  CoursesPageState,
  ResourcesPageState,
  AboutPageState,
  SectionNavItem,
  ImageSizeSpec,
  ActivePage,
  EditorLocale,
} from './types';

export const PAGE_ROUTE_MAP: Record<ActivePage, string> = {
  home: '/',
  promotions: '/promotions',
  courses: '/courses',
  resources: '/resources',
  about: '/about-us',
};

export const createInitialState = () => ({
  header: reactive<HeaderState>({
    logo: logoDefault,
    nav: {
      home: 'หน้าหลัก',
      promotions: 'โปรโมชั่น',
      courses: 'คอร์สเรียน',
      resources: 'คลังความรู้',
      about: 'เกี่ยวกับเรา',
    },
  }),
  hero: reactive<HeroState>({
    kicker: 'สถาบันต่อหุ่นยนต์และโรงเรียนสอนเขียนโค้ดสำหรับเด็ก • บางแสน & ศรีราชา',
    image: heroImageDefault,
    imageAlt: 'เด็ก ๆ กำลังทดลองเรียนรู้หุ่นยนต์ที่ BotBuilder',
    imageCaption: 'พื้นที่ให้เด็กได้สร้าง ทดลอง และแก้ปัญหาด้วยตัวเอง',
    titleHighlight: 'คิดเอง',
    titleRest: 'สร้างเอง\nเขียนเอง\nอธิบายได้',
    paragraph:
      'BotBuilder เปลี่ยนการเรียนหุ่นยนต์จาก “ทำตามแบบ” ให้เป็นพื้นที่ที่เด็กได้สร้าง ทดลอง แก้ปัญหา และพัฒนาวิธีคิดของตัวเอง',
    skills: [
      'การคิดอย่างมีเหตุผล (Logical Thinking)',
      'การวางแผนการทำงาน (Planning)',
      'การวิเคราะห์และการแก้ไขปัญหา (Problem solving)',
      'งานโครงการและการนำเสนอ (Project based and Project presentation)',
    ],
    bookingNote:
      'จองรอบเข้ามาสัมผัสประสบการณ์กับการสร้างหุ่นยนต์กว่า 100 แบบได้ที่ BotBuilder เท่านั้น ผ่าน Line ID:',
    ctaLabel: 'จองรอบทดลองเรียนฟรี',
    ctaBangsaen: 'สาขาบางแสน',
    ctaSriracha: 'สาขาศรีราชา',
    highlights: [
      { title: 'Hands-on Learning', text: 'สร้าง ทดลอง และเรียนรู้จากของจริง' },
      { title: 'Age 3–16', text: 'เส้นทางการเรียนรู้ตามวัยและทักษะ' },
      { title: 'Build + Code', text: 'เชื่อมการสร้าง กลไก และการเขียนโปรแกรม' },
      { title: 'Think + Explain', text: 'ฝึกคิด แก้ปัญหา และอธิบายสิ่งที่ทำ' },
    ],
  }),
  benefits: reactive<BenefitsState>({
    heading: 'ทำไมต้องเรียนกับเรา?',
    items: [
      {
        icon: 'pan_tool',
        title: 'HANDS-ON LEARNING',
        text: 'เน้นการลงมือทำจริงมากกว่าแค่ทฤษฎี เด็ก ๆ จะได้สร้างหุ่นยนต์และโปรแกรมด้วยตัวเองตั้งแต่ชั่วโมงแรก',
      },
      {
        icon: 'school',
        title: 'CERTIFIED MENTORS',
        text: 'สอนโดยผู้เชี่ยวชาญด้านหุ่นยนต์และการศึกษา STEM ที่ได้รับการรับรอง มีประสบการณ์ตรงกับเด็ก',
      },
      {
        icon: 'rocket_launch',
        title: 'FUTURE SKILLS',
        text: 'เตรียมความพร้อมสู่ศตวรรษที่ 21 ด้วยทักษะการคิดเชิงวิพากษ์ และการแก้ไขปัญหาที่ซับซ้อน',
      },
    ],
  }),
  activityFormats: reactive<ActivityFormatsState>({
    kicker: 'WHAT LEARNING REALLY LOOKS LIKE',
    heading: 'ให้ภาพจริงเล่าแทนคำว่า “เรียนสนุกและสร้างสรรค์”',
    intro:
      'เด็กไม่ได้ถูกวางให้นั่งดูครูสาธิต แต่ได้ลงมือกับโมเดล สนาม ภารกิจ และโปรแกรมของตัวเอง ครูทำหน้าที่ช่วยตั้งคำถามและช่วยให้เด็กคิดต่อ',
    items: [
      {
        image: starterImageDefault,
        title: 'Mission-based learning',
        description: 'มีโจทย์ให้ลงมือและเห็นผลจริง',
      },
      {
        image: explorerImageDefault,
        title: 'Teacher as coach',
        description: 'ครูช่วยให้เด็กคิด ไม่ใช่บอกทุกคำตอบ',
      },
      {
        image: masterImageDefault,
        title: 'Hands-on',
        description: 'เด็กต้องจับ สร้าง ปรับ และทดลองด้วยตัวเอง',
      },
    ],
  }),
  courseMatcher: reactive<CourseMatcherState>({
    photo: inside1PhotoDefault,
    photoAlt: 'เด็ก ๆ กำลังเรียนรู้และสร้างหุ่นยนต์',
    kicker: 'COURSE MATCHER',
    heading: 'ลูกควรเริ่มตรงไหน?',
    lead: 'อายุเป็นเพียงจุดเริ่มต้น ระดับที่เหมาะจริงควรดูทั้งความสนใจ สมาธิ การสร้าง การแก้ปัญหา และประสบการณ์ Coding เดิม',
    ctaLabel: 'ให้ครูช่วยประเมินจากการทดลองจริง',
    options: [
      {
        id: 'little',
        age: '3–5 ปี',
        tag: 'LITTLE BUILDER',
        title: 'เริ่มคิดแบบ Coding โดยไม่ต้องรอให้อ่านคล่อง',
        description:
          'ฝึกสมาธิ กล้ามเนื้อมัดเล็ก ลำดับ รูปทรง ทิศทาง และความสัมพันธ์ระหว่างเหตุ–ผล ผ่านการสร้างและเล่นอย่างมีเป้าหมาย',
        skills: ['Fine Motor', 'Sequence', 'Focus', 'Cause & Effect'],
        path: 'Beginner → Intermediate',
      },
      {
        id: 'young',
        age: '6–9 ปี',
        tag: 'YOUNG CREATOR',
        title: 'จากเด็กที่ชอบต่อของ สู่เด็กที่ควบคุมสิ่งที่สร้างได้',
        description:
          'เพิ่มความคิดสร้างสรรค์ การแก้ปัญหา และ Coding ผ่านหุ่นยนต์ที่เคลื่อนไหว ตอบสนอง และทำภารกิจได้จริง',
        skills: ['Mechanism', 'Sensor', 'Block Coding', 'Creative Build'],
        path: 'Intermediate → Creator',
      },
      {
        id: 'challenge',
        age: '10–12 ปี',
        tag: 'ROBOT CHALLENGER',
        title: 'ไม่ใช่แค่สร้างเสร็จ แต่ต้องทำให้หุ่นยนต์แก้ Mission ได้',
        description:
          'ฝึก Coding ที่เป็นระบบ การ Debug กลยุทธ์ภารกิจ และการนำเสนอ เพื่อรับโจทย์ที่ซับซ้อนขึ้น',
        skills: ['Algorithm', 'Navigation', 'Automation', 'Presentation'],
        path: 'Creator → Challenge → Competition',
      },
      {
        id: 'future',
        age: '13–16 ปี',
        tag: 'FUTURE DEVELOPER',
        title: 'เชื่อมหุ่นยนต์กับ Computing และ Engineering จริง',
        description:
          'ต่อยอดสู่ Micro:bit, Sensor, Algorithm, Control, Python และ Project Portfolio ที่ซับซ้อนขึ้น',
        skills: ['Micro:bit', 'Sensor', 'Control', 'Python'],
        path: 'Challenge → Micro:bit → Python / Portfolio',
      },
    ],
  }),
  learningMethod: reactive<LearningMethodState>({
    kicker: 'HOW BOTBUILDER TEACHES',
    heading: 'Build. Code. Solve. Present.',
    lead: 'เป้าหมายของหนึ่งคลาสไม่ใช่ “ต่อเสร็จ” แต่คือเด็กเข้าใจว่าทำไมมันจึงทำงาน และรู้ว่าจะทำอย่างไรเมื่อครั้งแรกยังไม่สำเร็จ',
    photo: botBuilder390Default,
    photoAlt: 'กระบวนการเรียนรู้ของ BotBuilder',
    steps: [
      {
        number: '01',
        title: 'Build',
        description: 'เข้าใจโครงสร้าง กลไก เฟือง คาน ล้อ และการเคลื่อนไหวจากของจริง',
      },
      {
        number: '02',
        title: 'Code',
        description: 'ใช้ Event, Input, Decision และ Action เพื่อควบคุมสิ่งที่ตัวเองสร้าง',
      },
      {
        number: '03',
        title: 'Solve',
        description: 'Test → Fail → Fix เปลี่ยนทีละตัวแปร ทดลองซ้ำ และหาคำตอบจากผลจริง',
      },
      {
        number: '04',
        title: 'Present',
        description: 'อธิบายโจทย์ วิธีทำ ปัญหาที่เจอ และสิ่งที่ปรับแก้ด้วยเหตุผลของตัวเอง',
      },
    ],
  }),
  studentProjects: reactive<StudentProjectsState>({
    kicker: 'STUDENT WORK AS EVIDENCE',
    heading: 'ผลงานไม่ใช่แค่ “ของที่ทำเสร็จ” แต่คือหลักฐานของวิธีคิด',
    lead: 'ภาพเด็กและผลงานจริงควรเล่าโจทย์ การทดลอง และสิ่งที่เด็กแก้ไข มากกว่าการวางภาพโมเดลแบบ catalog',
    feature: {
      image: exploringSpacePhotoDefault,
      imageAlt: 'เด็กกำลังโชว์ผลงานหุ่นยนต์',
      tag: 'STUDENT PROJECT',
      title: 'Build something you can explain',
      description: 'เด็กควรรู้ว่าชิ้นส่วนแต่ละส่วนทำอะไร และอธิบายเหตุผลของวิธีสร้างตัวเองได้',
    },
    stack1: {
      image: starterImageDefault,
      imageAlt: 'เด็กกำลังประกอบโมเดล',
      tag: 'PROCESS',
      title: 'From parts to idea',
    },
    stack2: {
      image: explorerImageDefault,
      imageAlt: 'บรรยากาศสนามหุ่นยนต์',
      tag: 'MISSION',
      title: 'Make it work in the real field',
    },
  }),
  parentProof: reactive<ParentProofState>({
    photo1: inside1PhotoDefault,
    photo1Alt: 'ครูและนักเรียนในคลาส BotBuilder',
    photo2: exploringSpacePhotoDefault,
    photo2Alt: 'เด็กกับผลงานหุ่นยนต์',
    photo3: explorerImageDefault,
    photo3Alt: 'เด็กทดลองหุ่นยนต์บนสนาม',
    kicker: 'PROOF OVER CLAIMS',
    heading: 'สิ่งที่ผู้ปกครองควรเห็นหลังเรียน',
    lead: 'แทนคำว่า “พัฒนาความคิดสร้างสรรค์” เว็บไซต์ควรแสดงหลักฐานของพัฒนาการ เป็นเรื่องราวที่ดูได้จริง',
    items: [
      {
        number: '01',
        title: 'Student Project Case',
        description: 'โจทย์ → วิธีออกแบบ → ปัญหา → วิธีแก้ → ผลลัพธ์',
      },
      {
        number: '02',
        title: 'Progress Feedback',
        description: 'Focus · Sequence · Problem Solving · Creativity · Coding Level',
      },
      {
        number: '03',
        title: 'Before / After',
        description: 'เทียบผลงานแรกกับผลงานปัจจุบัน เพื่อให้เห็นพัฒนาการจริง',
      },
      {
        number: '04',
        title: 'Student Voice',
        description: 'ให้เด็กเป็นคนอธิบายผลงาน ไม่ใช่ให้แบรนด์พูดแทนทั้งหมด',
      },
    ],
  }),
  discoveryClass: reactive<DiscoveryClassState>({
    photo: starterImageDefault,
    photoAlt: 'เด็กกำลังทดลองเรียนหุ่นยนต์ที่ BotBuilder',
    photoTag: 'ROBOTICS DISCOVERY CLASS',
    photoCaption: 'ให้เด็กได้สร้าง ลอง และอธิบายด้วยตัวเอง',
    kicker: 'ROBOTICS DISCOVERY CLASS',
    heading: 'อย่าเดาว่าลูกเหมาะกับระดับไหน ให้เด็กได้ลองจริงก่อน',
    lead: 'หลังทดลอง ผู้ปกครองจะได้รับ Feedback สั้น ๆ ว่าน้องสนใจอะไร ทำงานแบบไหน และ Learning Path ใดเหมาะที่สุด',
    ctaLabel: 'รับคำแนะนำ + จอง Discovery Class',
    helperText: 'ทีมครูจะช่วยแนะนำจากสิ่งที่น้องได้ลองทำจริง',
  }),
  gallery: reactive<GalleryState>({
    heading: 'ผลงานและประกาศนียบัตร',
    paragraph:
      'เด็ก ๆ ได้สร้างผลงานที่เป็นเอกลักษณ์และภาคภูมิใจ พร้อมรับประกาศนียบัตรเพื่อยืนยันการเรียนรู้ในทุกระดับ',
    courseCertified: 'Course Certified',
    skillBadges: 'Skill Badges',
    imageAlt: 'ผลงานนักเรียน Bot Builder',
    certificateImage: certificateDefault,
  }),
  activityGallery: reactive<ActivityGalleryState>({
    heading: 'รวมภาพกิจกรรมใน BotBuilder',
    groups: [
      {
        title: 'กิจกรรมภายใน',
        photos: [
          { src: promotionsPhotoDefault, alt: 'กิจกรรมโปรโมชั่นของ BotBuilder' },
          { src: happyPlayTimePhotoDefault, alt: 'กิจกรรม Happy Play Time' },
          { src: precompetePhotoDefault, alt: 'เตรียมความพร้อมสู่การแข่งขันหุ่นยนต์' },
        ],
      },
      {
        title: 'กิจกรรมนอกสถานที่',
        photos: [
          { src: exploringSpacePhotoDefault, alt: 'ค่ายปิดเทอม: สำรวจอวกาศ' },
          { src: takeawayMicrobitPhotoDefault, alt: 'Robot Takeaway Course with Microbit' },
          { src: takeawayPythonPhotoDefault, alt: 'Robot Takeaway Course with Python' },
        ],
      },
    ],
  }),
  quiz: reactive<QuizState>({
    heading: 'ทดสอบความรู้หุ่นยนต์!',
    paragraph: 'ลองทำแบบทดสอบสนุก ๆ เพื่อดูว่าคุณรู้จัก LEGO Spike Prime ดีแค่ไหน',
    cta: 'TAKE THE QUIZ →',
    questions: [
      {
        question: 'LEGO Spike Prime ใช้ซอฟต์แวร์ภาษาอะไรในการเขียนโปรแกรมแบบบล็อก?',
        options: ['Scratch / Python', 'C++', 'HTML', 'Java'],
        correctIndex: 0,
      },
      {
        question: 'เซนเซอร์วัดระยะทาง (Distance Sensor) ใช้หลักการใดในการตรวจจับวัตถุ?',
        options: ['แสงอินฟราเรด', 'คลื่นอัลตราโซนิก (Ultrasonic)', 'คลื่นวิทยุ', 'แม่เหล็ก'],
        correctIndex: 1,
      },
      {
        question: 'มอเตอร์ของ LEGO Spike Prime มีเซนเซอร์ตรวจจับอะไรในตัว?',
        options: ['อุณหภูมิ', 'ความชื้น', 'มุมและการหมุน (Rotation Sensor)', 'ความดัน'],
        correctIndex: 2,
      },
      {
        question: 'ฮับ (Hub) ของ Spike Prime มีหน้าจอแสดงผลแบบใด?',
        options: ['LCD Color Screen', 'LED Grid 5x5', 'OLED Screen', 'ไม่มีหน้าจอ'],
        correctIndex: 1,
      },
      {
        question: 'เมื่อต้องการให้หุ่นยนต์หยุดทำงานทันทีเมื่อชนสิ่งกีดขวาง ควรใช้เซนเซอร์ใด?',
        options: ['Color Sensor', 'Distance Sensor', 'Force Sensor (เซนเซอร์แรงกด)', 'Gyro Sensor'],
        correctIndex: 2,
      },
    ],
  }),
  branches: reactive<BranchesState>({
    heading: 'สาขาของเรา',
    items: [
      {
        name: 'สาขาบางแสน',
        address: 'บางแสน จังหวัดชลบุรี',
        description:
          'สาขาหลักของ BotBuilder Thailand อยู่ติดกับโรงเรียนสาธิตพิบูลบำเพ็ญ มหาวิทยาลัยบูรพา ใกล้กับแหล่งท่องเที่ยวและร้านอาหารดัง ๆ มากมาย',
        hours: [
          { days: 'อังคาร - ศุกร์', time: '14.30 - 19.00 น.' },
          { days: 'เสาร์ - อาทิตย์', time: '8.00 - 18.00 น.' },
        ],
        phone: '082-459-5665',
        contactName: 'อุ๋ม',
        mapEmbedUrl:
          'https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d3884.930516016332!2d100.934786!3d13.166781!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDEwJzAwLjUiTiAxMDDCsDU2JzA1LjMiRQ!5e0!3m2!1sth!2sus!4v1785420473849!5m2!1sth!2sus',
      },
      {
        name: 'สาขาศรีราชา',
        address: 'ห้างอิออนศรีราชา ชั้น 3 (หน้าลิฟท์)',
        description: 'สาขาที่ 2 ของ BotBuilder ประจำอำเภอศรีราชา ด้านข้างโรงเรียนอัสสัมชัญศรีราชา',
        hours: [
          { days: 'อังคาร - ศุกร์', time: '14.30 - 19.00 น.' },
          { days: 'เสาร์ - อาทิตย์', time: '8.00 - 18.00 น.' },
        ],
        phone: '095-362-5366',
        contactName: 'กัน',
        mapEmbedUrl:
          'https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d3875.79482217073!2d100.9325961085095!3d13.167610042568008!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDEwJzAwLjUiTiAxMDDCsDU2JzA1LjMiRQ!5e0!3m2!1sth!2sus!4v1785420269794!5m2!1sth!2sus',
      },
    ],
  }),
  faq: reactive<FaqState>({
    kicker: 'PARENT FAQ',
    heading: 'คำถามที่พบบ่อยก่อนเริ่มเรียนต่อหุ่นยนต์และเขียนโค้ด',
    lead: 'เรื่องที่ผู้ปกครองมักสงสัยก่อนพาเด็ก ๆ มาลองสร้าง คิด และเขียนโค้ดจริงที่ BotBuilder',
    items: [
      {
        question: 'ลูกยังอ่านไม่คล่อง เริ่มเรียนต่อหุ่นยนต์และ Coding ได้ไหม?',
        answer:
          'ได้ครับ ระดับเริ่มต้น (อายุ 3–6 ปี) เรียนผ่านการสร้างกลไก การเรียงลำดับ และ visual block logic ก่อนค่อยเพิ่มความซับซ้อนของภาษาโปรแกรมเมื่อน้องพร้อม',
      },
      {
        question: 'ต้องเก่งคณิตศาสตร์หรือมีพื้นฐานเขียนโค้ดมาก่อนหรือไม่?',
        answer:
          'ไม่จำเป็นครับ เราเริ่มจากการฝึกคิดเป็นขั้นตอน ทดลอง ปรับแก้ และแก้ปัญหา แล้วจึงค่อยเชื่อมแนวคิด STEM และคณิตศาสตร์เข้ากับภารกิจหุ่นยนต์อย่างเป็นธรรมชาติ',
      },
      {
        question: 'เรียนที่สถาบันต่อหุ่นยนต์ ต่างจากการต่อ LEGO เล่นที่บ้านอย่างไร?',
        answer:
          'ทุกกิจกรรมมีโจทย์ภารกิจ การเขียนโปรแกรมควบคุมเซนเซอร์ การทดสอบจริง และการสะท้อนผล เด็กต้องทำให้หุ่นยนต์ที่สร้างทำงานได้ตามเป้าหมายและอธิบายเหตุผลของตัวเองได้',
      },
      {
        question: 'ต้องซื้อชุดหุ่นยนต์ LEGO หรืออุปกรณ์มาเองไหม?',
        answer:
          'ไม่ต้องซื้อมาเองครับ ทางสถาบัน BotBuilder มีชุด LEGO Education, เซนเซอร์, บอร์ด Micro:bit และคอมพิวเตอร์เตรียมพร้อมให้ครบทุกคนในห้องเรียน (ยกเว้นคอร์ส Takeaway ที่แถมชุดหุ่นยนต์ให้เอากลับไปฝึกต่อที่บ้าน)',
      },
      {
        question: 'ถ้าลูกเรียนรู้เร็วกว่าช่วงอายุ ครูจะปรับเนื้อหาให้ไหม?',
        answer:
          'ปรับให้ครับ ครูประเมินจากความสามารถจริงของน้องแต่ละคน หากเข้าใจเร็วจะเพิ่มระดับความยากของโจทย์ อัลกอริทึม โค้ด หรือฮาร์ดแวร์ รวมถึงต่อยอดสู่ทีมแข่งขัน FLL และ WRO',
      },
      {
        question: 'BotBuilder Thailand เปิดสอนที่สาขาไหนบ้าง และมีทดลองเรียนฟรีไหม?',
        answer:
          'เปิดสอน 2 สาขาในจังหวัดชลบุรี ได้แก่ สาขาบางแสน (ติด รร.สาธิตพิบูลบำเพ็ญ ม.บูรพา) และสาขาศรีราชา (ห้างอิออนศรีราชา ชั้น 3 ข้าง รร.อัสสัมชัญศรีราชา) และมีสิทธิ์จองทดลองเรียนฟรี 1 ครั้งผ่าน LINE @botbuilderthailand ครับ',
      },
    ],
  }),
  cta: reactive<CtaState>({
    heading: 'พร้อมเริ่มก้าวแรกไปกับเราหรือยัง?',
    paragraph:
      'ลงทะเบียนวันนี้เพื่อรับสิทธิ์เข้าทดลองเรียนฟรี 1 ครั้ง พร้อมคำแนะนำจากผู้เชี่ยวชาญเพื่อเลือกคอร์สที่เหมาะสมที่สุดสำหรับบุตรหลานของคุณ',
    button: 'ลงทะเบียนเรียนฟรี',
  }),
  footer: reactive<FooterState>({
    brandTitle: 'BOTBUILDER THAILAND',
    brandText:
      'สถาบันต่อหุ่นยนต์และโรงเรียนสอนเขียนโค้ดสำหรับเด็ก ที่เชื่อว่าการเรียนรู้ที่ดีที่สุดคือการสร้างสรรค์และลงมือทำด้วยตัวเอง',
    quickLinks: 'ลิงก์ด่วน',
    courses: 'คอร์สเรียน',
    bangsaenLabel: 'สาขาบางแสน ชลบุรี',
    srirachaLabel: 'สาขาศรีราชา ชลบุรี',
    aboutUs: 'เกี่ยวกับเรา',
    resources: 'คลังความรู้',
    support: 'ช่วยเหลือ',
    promotion: 'โปรโมชั่น',
    lineLabel: 'LINE OA: @botbuilderthailand',
    privacyLabel: 'นโยบายความเป็นส่วนตัว',
    copyright: '© 2026 BotBuilder Thailand. All rights reserved.',
  }),
  promotionsPage: reactive<PromotionsPageState>({
    eyebrow: 'PROMOTIONS',
    title: 'โปรโมชั่นคอร์สเรียนต่อหุ่นยนต์และเขียนโค้ดเด็ก',
    subtitle: 'สิทธิพิเศษ คอร์สปิดเทอม และรอบทดลองเรียนฟรีจาก BotBuilder Thailand',
    listHeading: 'โปรโมชั่นและกิจกรรม',
    items: [
      {
        label: 'สิทธิพิเศษ',
        title: 'Promotion สำหรับสมาชิก Bot Builder',
        description: ['ซื้อชั่วโมงเรียน 30 ชม.', 'แถมฟรีทันที 6 ชม.'],
        details: ['หรือ เลือกรับส่วนลดค่าเรียน 10%'],
        price: 'ราคา 15,000 บาท',
        note: '*เงื่อนไขเป็นไปตามที่บริษัทฯ กำหนด',
        likeText: 'ชอบโปรโมชั่นนี้ กดไลก์เพจได้ที่',
        likeLabel: 'BotBuilderThailand',
        likeUrl: 'https://www.facebook.com/BotBuilderThailand/',
        image: promotionsPhotoDefault,
      },
      {
        label: 'กิจกรรมพิเศษ',
        title: 'Happy Play Time',
        description: [
          'กิจกรรมต้อนรับปิดเทอม ชวนน้อง ๆ มาสนุกกับการต่อเลโก้และฝึกเขียนโปรแกรมควบคุมหุ่นยนต์',
          'สร้างทักษะความคิดสร้างสรรค์และการแก้ปัญหาผ่านภารกิจสนุก ๆ',
        ],
        details: ['สำหรับน้อง ๆ อายุ 4 - 12 ปี', 'รอบละ 2 ชั่วโมง (จำกัดจำนวนผู้เรียนต่อรอบ)'],
        price: 'ราคา 890 บาท / รอบ',
        note: '*รวมอุปกรณ์และชีทกิจกรรมเรียบร้อยแล้ว',
        image: happyPlayTimePhotoDefault,
      },
      {
        label: 'Holiday Camp',
        title: 'Exploring Space with LEGO Robotics',
        description: [
          'ค่ายหุ่นยนต์ตะลุยอวกาศ 3 วันเต็ม! เรียนรู้การสร้างหุ่นยนต์สปายแวร์ หุ่นยนต์สำรวจดาวอังคาร และฐานปล่อยจรวด',
        ],
        details: [
          'จัดช่วงปิดเทอม 3 วันเต็ม',
          'เวลา 09:00 - 15:30 น.',
          'รับเกียรติบัตรเข้าร่วมกิจกรรมพร้อมผลงานสะสม',
        ],
        price: 'ราคา 4,500 บาท (รวมอาหารกลางวัน)',
        image: exploringSpacePhotoDefault,
      },
      {
        label: 'Takeaway Course',
        title: 'Takeaway Robot Course (Micro:bit)',
        description: [
          'คอร์สเรียนพิเศษที่น้อง ๆ จะได้ประกอบหุ่นยนต์และเขียนโค้ดควบคุมด้วยบอร์ด Micro:bit',
          'เมื่อเรียนจบสามารถนำหุ่นยนต์กลับบ้านไปฝึกต่อได้ทันที!',
        ],
        details: ['เหมาะสำหรับน้อง ๆ อายุ 8 ปีขึ้นไป', 'เรียน 4 ครั้ง ครั้งละ 2 ชั่วโมง'],
        price: 'ราคา 6,900 บาท (ฟรีชุดหุ่นยนต์กลับบ้าน)',
        image: takeawayMicrobitPhotoDefault,
      },
      {
        label: 'Takeaway Course',
        title: 'Python Robotics Takeaway',
        description: [
          'ต่อยอดการเขียนโปรแกรมด้วยภาษา Python ควบคุมเซนเซอร์และมอเตอร์หุ่นยนต์ระดับสูง',
        ],
        details: ['สำหรับน้อง ๆ ที่มีพื้นฐานการเขียนโปรแกรมบล็อก', 'รวมอุปกรณ์ฮาร์ดแวร์กลับบ้าน'],
        price: 'ราคา 7,900 บาท',
        image: takeawayPythonPhotoDefault,
      },
    ],
    cta: {
      eyebrow: 'สอบถามรายละเอียดเพิ่มเติม',
      heading: 'ทักแชตเพจเพื่อรับสิทธิ์และจองรอบเรียน',
      button: 'ส่งข้อความทาง Facebook',
    },
  }),
  coursesPage: reactive<CoursesPageState>({
    eyebrow: 'BOT BUILDER COURSES',
    title: 'หลักสูตรเรียนต่อหุ่นยนต์และเขียนโค้ดสำหรับเด็กแต่ละช่วงวัย',
    paragraph:
      'เลือกเส้นทางการเรียนรู้ต่อหุ่นยนต์ LEGO Education, Scratch, Micro:bit และ Python ที่เหมาะกับวัยและทักษะของบุตรหลาน',
    buttonText: 'จองทดลองเรียน / สอบถามคอร์ส',
    items: [
      {
        badge: 'อายุ 4 - 6 ปี',
        title: 'Starter Coders (รุ่นเยาว์)',
        description: [
          'เรียนรู้พื้นฐานกลไกอย่างง่ายผ่าน LEGO Education (WeDo & Spike Essential)',
          'ฝึกทักษะการสังเกต มิติสัมพันธ์ และลำดับขั้นตอนการทำงานอย่างเป็นระบบ',
        ],
        image: starterImageDefault,
      },
      {
        badge: 'อายุ 7 - 10 ปี',
        title: 'Explorer Bots (นักสำรวจ)',
        description: [
          'สร้างและเขียนโปรแกรมควบคุมหุ่นยนต์ด้วย Scratch & Block-based coding',
          'เรียนรู้การทำงานของเซนเซอร์ตรวจจับแสง เสียง และระยะทางผ่านภารกิจสนุก ๆ',
        ],
        image: explorerImageDefault,
      },
      {
        badge: 'อายุ 11 - 16 ปี',
        title: 'Master Engineers (วิศวกรน้อย)',
        description: [
          'ออกแบบหุ่นยนต์ระดับสูงด้วย LEGO Spike Prime และการเขียนโค้ดด้วย Python',
          'เตรียมความพร้อมก้าวสู่การแข่งขันหุ่นยนต์ระดับประเทศและนานาชาติ (FLL / WRO)',
        ],
        image: masterImageDefault,
      },
    ],
  }),
  resourcesPage: reactive<ResourcesPageState>({
    eyebrow: 'LEARN & EXPLORE',
    title: 'แหล่งเรียนรู้สำหรับนักสร้างตัวน้อย',
    paragraph: 'บทความ กิจกรรม และโจทย์สนุก ๆ ที่ช่วยต่อยอดการเรียนรู้ด้านหุ่นยนต์',
    items: [
      {
        icon: 'checklist',
        slug: 'how-to-choose-robotics-coding-school',
        path: '/resources/how-to-choose-robotics-coding-school',
        category: 'คู่มือผู้ปกครอง',
        readingMinutes: 5,
        title: 'วิธีเลือกสถาบันต่อหุ่นยนต์และโรงเรียนสอนเขียนโค้ดสำหรับเด็ก (เช็กลิสต์ 6 ข้อ)',
        text: 'เกณฑ์สำคัญ 6 ข้อที่ผู้ปกครองควรสังเกตก่อนเลือกโรงเรียนสอนต่อหุ่นยนต์และเขียนโค้ด เพื่อให้ลูกได้ฝึกคิด แก้ปัญหา และต่อยอดได้จริงในระยะยาว',
      },
      {
        icon: 'school',
        slug: 'robotics-coding-by-age-3-to-16',
        path: '/resources/robotics-coding-by-age-3-to-16',
        category: 'เส้นทางการเรียนรู้',
        readingMinutes: 5,
        title:
          'เด็กอายุเท่าไหร่เริ่มเรียนต่อหุ่นยนต์และเขียนโค้ดได้? คู่มือเลือกคอร์สตามวัย 3–16 ปี',
        text: 'เจาะลึกพัฒนาการและหลักสูตรเรียนต่อหุ่นยนต์-เขียนโค้ดที่เหมาะสมในแต่ละช่วงวัย ตั้งแต่อนุบาล 3 ขวบ จนถึงมัธยม 16 ปี',
      },
      {
        icon: 'article',
        slug: 'lego-spike-prime-guide',
        path: '/resources/lego-spike-prime-guide',
        category: 'คู่มืออุปกรณ์ STEM',
        readingMinutes: 4,
        title:
          'คู่มือ LEGO Education & Spike Prime เบื้องต้น: ต่างจากการต่อเลโก้เล่นที่บ้านอย่างไร',
        text: 'รวมโครงสร้างพื้นฐาน เซนเซอร์สำคัญ และหลักการทำงานของ LEGO Spike Prime ที่น้องๆ ควรรู้ก่อนสร้างหุ่นยนต์ตัวแรก',
      },
      {
        icon: 'extension',
        slug: 'scratch-to-python-for-kids',
        path: '/resources/scratch-to-python-for-kids',
        category: 'การเขียนโค้ดเด็ก',
        readingMinutes: 5,
        title: 'เส้นทางเรียนเขียนโค้ดเด็ก จาก Block Coding / Scratch สู่ Micro:bit และ Python',
        text: 'อธิบายลำดับการเรียนเขียนโปรแกรมสำหรับเด็ก ตั้งแต่ลากบล็อกคำสั่งจนถึงเขียนโค้ด Python ควบคุมหุ่นยนต์และเซนเซอร์จริง',
      },
      {
        icon: 'emoji_events',
        slug: 'fll-wro-robotics-competition-guide',
        path: '/resources/fll-wro-robotics-competition-guide',
        category: 'การแข่งขันหุ่นยนต์',
        readingMinutes: 5,
        title: 'เตรียมความพร้อมลูกสู่สนามแข่งหุ่นยนต์ FLL และ WRO ตั้งแต่พื้นฐาน',
        text: 'รู้จักความต่างระหว่างสนามแข่ง FLL กับ WRO และ 4 ทักษะสำคัญที่เด็กควรฝึกก่อนลงสนามแข่งหุ่นยนต์จริง',
      },
    ],
  }),
  aboutPage: reactive<AboutPageState>({
    eyebrow: 'ABOUT BOTBUILDER THAILAND',
    title: 'เกี่ยวกับ BotBuilder Thailand — สถาบันสอนต่อหุ่นยนต์และเขียนโค้ดเด็ก ชลบุรี',
    intro:
      'BotBuilder Thailand สร้างพื้นที่การเรียนรู้ด้านหุ่นยนต์และ Coding ที่เด็ก ๆ ได้ทดลอง สร้าง คิด วิเคราะห์ และอธิบายผลงานด้วยตัวเอง',
    missionHeading: 'พันธกิจของเรา',
    missionText:
      'เราพัฒนาทักษะแห่งอนาคตผ่านการเรียนรู้ด้านวิทยาศาสตร์ เทคโนโลยี วิศวกรรมศาสตร์ และคณิตศาสตร์อย่างสนุกสนาน',
    image: heroImageDefault,
    imageAlt: 'เกี่ยวกับ BotBuilder',
  }),
});

export const createInitialEnState = () => ({
  header: reactive<HeaderState>({
    logo: logoDefault,
    nav: {
      home: 'Home',
      promotions: 'Promotions',
      courses: 'Courses',
      resources: 'Resources',
      about: 'About Us',
    },
  }),
  hero: reactive<HeroState>({
    kicker: 'Robotics & Coding Academy for Kids • Bangsaen & Sriracha',
    image: heroImageDefault,
    imageAlt: 'Children experimenting with robotics at BotBuilder',
    imageCaption: 'A space where kids build, experiment, and solve problems on their own',
    titleHighlight: 'Think.',
    titleRest: 'Build.\nCode.\nExplain.',
    paragraph:
      'BotBuilder turns robotics learning from following instructions into a space where children build, experiment, solve problems, and develop their own way of thinking.',
    skills: [
      'Logical Thinking',
      'Planning & Organization',
      'Problem Solving & Analysis',
      'Project-Based Learning & Presentation',
    ],
    bookingNote:
      'Book a trial session to build over 100 robot models only at BotBuilder via Line ID:',
    ctaLabel: 'Book Free Trial Class',
    ctaBangsaen: 'Bangsaen Branch',
    ctaSriracha: 'Sriracha Branch',
    highlights: [
      { title: 'Hands-on Learning', text: 'Build, test, and learn from real hardware' },
      { title: 'Age 3–16', text: 'Progressive learning paths by age and skill' },
      { title: 'Build + Code', text: 'Connect mechanics, sensors, and programming' },
      { title: 'Think + Explain', text: 'Practice reasoning, debugging, and presentation' },
    ],
  }),
  benefits: reactive<BenefitsState>({
    heading: 'Why Learn With Us?',
    items: [
      {
        icon: 'pan_tool',
        title: 'HANDS-ON LEARNING',
        text: 'Focus on actual practice over theory. Kids build and program robots from their very first hour.',
      },
      {
        icon: 'school',
        title: 'CERTIFIED MENTORS',
        text: 'Taught by certified STEM and robotics experts with direct experience working with children.',
      },
      {
        icon: 'rocket_launch',
        title: 'FUTURE SKILLS',
        text: 'Prepare for the 21st century with critical thinking and complex problem-solving skills.',
      },
    ],
  }),
  activityFormats: reactive<ActivityFormatsState>({
    kicker: 'WHAT LEARNING REALLY LOOKS LIKE',
    heading: 'Let real moments tell the story of fun, creative learning',
    intro:
      'Children do not sit and watch demonstrations. They work hands-on with models, fields, missions, and their own code while coaches ask guiding questions.',
    items: [
      {
        image: starterImageDefault,
        title: 'Mission-based learning',
        description: 'Hands-on challenges with real, visible results.',
      },
      {
        image: explorerImageDefault,
        title: 'Teacher as coach',
        description: 'Teachers help children think rather than provide every answer.',
      },
      {
        image: masterImageDefault,
        title: 'Hands-on',
        description: 'Children build, adjust, and experiment for themselves.',
      },
    ],
  }),
  courseMatcher: reactive<CourseMatcherState>({
    photo: inside1PhotoDefault,
    photoAlt: 'Children building and learning robotics',
    kicker: 'COURSE MATCHER',
    heading: 'Where should your child start?',
    lead: 'Age is only the starting point. The right level depends on curiosity, focus, building habits, problem-solving, and coding background.',
    ctaLabel: 'Get a coach assessment in a real trial class',
    options: [
      {
        id: 'little',
        age: 'Ages 3–5',
        tag: 'LITTLE BUILDER',
        title: 'Start thinking like a coder before reading fluently',
        description:
          'Build focus, fine motor skills, sequencing, spatial awareness, and cause-and-effect reasoning through purposeful building.',
        skills: ['Fine Motor', 'Sequence', 'Focus', 'Cause & Effect'],
        path: 'Beginner → Intermediate',
      },
      {
        id: 'young',
        age: 'Ages 6–9',
        tag: 'YOUNG CREATOR',
        title: 'From loving to build to controlling what they create',
        description:
          'Grow creativity, problem solving, and block coding through robots that move, sense, and complete real missions.',
        skills: ['Mechanism', 'Sensor', 'Block Coding', 'Creative Build'],
        path: 'Intermediate → Creator',
      },
      {
        id: 'challenge',
        age: 'Ages 10–12',
        tag: 'ROBOT CHALLENGER',
        title: 'Not just finishing a build, but solving real missions',
        description:
          'Develop structured coding, systematic debugging, mission strategy, and presentations for complex challenges.',
        skills: ['Algorithm', 'Navigation', 'Automation', 'Presentation'],
        path: 'Creator → Challenge → Competition',
      },
      {
        id: 'future',
        age: 'Ages 13–16',
        tag: 'FUTURE DEVELOPER',
        title: 'Connect robotics with real computing and engineering',
        description:
          'Advance to Micro:bit, sensors, algorithms, control systems, Python, and real engineering portfolios.',
        skills: ['Micro:bit', 'Sensor', 'Control', 'Python'],
        path: 'Challenge → Micro:bit → Python / Portfolio',
      },
    ],
  }),
  learningMethod: reactive<LearningMethodState>({
    kicker: 'HOW BOTBUILDER TEACHES',
    heading: 'Build. Code. Solve. Present.',
    lead: 'The goal of a class is not just finishing a model, but understanding why it works and knowing how to debug when the first try fails.',
    photo: botBuilder390Default,
    photoAlt: 'BotBuilder learning process',
    steps: [
      {
        number: '01',
        title: 'Build',
        description: 'Understand structures, gears, levers, wheels, and real motion.',
      },
      {
        number: '02',
        title: 'Code',
        description: 'Use events, inputs, decisions, and actions to control their robot.',
      },
      {
        number: '03',
        title: 'Solve',
        description:
          'Test → Fail → Fix: change one variable at a time and learn from real results.',
      },
      {
        number: '04',
        title: 'Present',
        description:
          'Explain the mission, design choices, challenges, and fixes in their own words.',
      },
    ],
  }),
  studentProjects: reactive<StudentProjectsState>({
    kicker: 'STUDENT WORK AS EVIDENCE',
    heading: 'Projects are not just finished models — they are proof of thinking',
    lead: 'Real student projects tell the story of the challenge, experiments, and fixes rather than a catalog model.',
    feature: {
      image: exploringSpacePhotoDefault,
      imageAlt: 'Student showcasing robotics project',
      tag: 'STUDENT PROJECT',
      title: 'Build something you can explain',
      description:
        'Students understand what every part does and explain the reasoning behind their own design.',
    },
    stack1: {
      image: starterImageDefault,
      imageAlt: 'Student assembling robot model',
      tag: 'PROCESS',
      title: 'From parts to idea',
    },
    stack2: {
      image: explorerImageDefault,
      imageAlt: 'Robotics mission field',
      tag: 'MISSION',
      title: 'Make it work in the real field',
    },
  }),
  parentProof: reactive<ParentProofState>({
    photo1: inside1PhotoDefault,
    photo1Alt: 'Coach and students in BotBuilder class',
    photo2: exploringSpacePhotoDefault,
    photo2Alt: 'Student with robotics creation',
    photo3: explorerImageDefault,
    photo3Alt: 'Student testing robot on field',
    kicker: 'PROOF OVER CLAIMS',
    heading: 'What parents should see after class',
    lead: 'Instead of vague claims about creativity, we show real evidence of growth through documented projects and feedback.',
    items: [
      {
        number: '01',
        title: 'Student Project Case',
        description: 'Challenge → Design → Problem → Fix → Result',
      },
      {
        number: '02',
        title: 'Progress Feedback',
        description: 'Focus · Sequence · Problem Solving · Creativity · Coding Level',
      },
      {
        number: '03',
        title: 'Before / After',
        description: 'Compare early builds with current projects to see real growth.',
      },
      {
        number: '04',
        title: 'Student Voice',
        description:
          'Children explain their own work rather than letting the brand speak for them.',
      },
    ],
  }),
  discoveryClass: reactive<DiscoveryClassState>({
    photo: starterImageDefault,
    photoAlt: 'Child trying a robotics discovery class at BotBuilder',
    photoTag: 'ROBOTICS DISCOVERY CLASS',
    photoCaption: 'Let your child build, test, and explain in their own words',
    kicker: 'ROBOTICS DISCOVERY CLASS',
    heading: 'Do not guess the right level — let your child try first',
    lead: 'After the session, parents receive clear feedback on interests, work style, and the best learning path.',
    ctaLabel: 'Get Advice + Book Discovery Class',
    helperText: 'Our coaches recommend the next step from real hands-on observation.',
  }),
  gallery: reactive<GalleryState>({
    heading: 'Student Works & Certificates',
    paragraph:
      'Children create unique projects they are proud of, earning certificates at every level.',
    courseCertified: 'Course Certified',
    skillBadges: 'Skill Badges',
    imageAlt: 'BotBuilder Student Project',
    certificateImage: certificateDefault,
  }),
  activityGallery: reactive<ActivityGalleryState>({
    heading: 'BotBuilder Activity Gallery',
    groups: [
      {
        title: 'Internal Activities',
        photos: [
          { src: promotionsPhotoDefault, alt: 'BotBuilder Promotional Activity' },
          { src: happyPlayTimePhotoDefault, alt: 'Happy Play Time Activity' },
          { src: precompetePhotoDefault, alt: 'Robotics Competition Preparation' },
        ],
      },
      {
        title: 'Outdoor Camps',
        photos: [
          { src: exploringSpacePhotoDefault, alt: 'Holiday Camp: Space Exploration' },
          { src: takeawayMicrobitPhotoDefault, alt: 'Robot Takeaway Course with Microbit' },
          { src: takeawayPythonPhotoDefault, alt: 'Robot Takeaway Course with Python' },
        ],
      },
    ],
  }),
  quiz: reactive<QuizState>({
    heading: 'Test Your Robotics Knowledge!',
    paragraph: 'Take a fun quiz to see how well you know LEGO Spike Prime.',
    cta: 'TAKE THE QUIZ →',
    questions: [
      {
        question: 'What programming language is LEGO Spike Prime block coding based on?',
        options: ['Scratch / Python', 'C++', 'HTML', 'Java'],
        correctIndex: 0,
      },
      {
        question: 'What technology does the Distance Sensor use to detect objects?',
        options: ['Infrared Light', 'Ultrasonic Waves', 'Radio Waves', 'Magnetic Fields'],
        correctIndex: 1,
      },
      {
        question: 'What built-in sensor is integrated inside LEGO Spike Prime motors?',
        options: [
          'Temperature Sensor',
          'Humidity Sensor',
          'Rotation / Angle Sensor',
          'Pressure Sensor',
        ],
        correctIndex: 2,
      },
      {
        question: 'What type of display screen does the Spike Prime Hub feature?',
        options: ['LCD Color Screen', '5x5 LED Matrix Grid', 'OLED Screen', 'No Screen'],
        correctIndex: 1,
      },
      {
        question: 'Which sensor detects physical contact/pushing to trigger actions?',
        options: ['Color Sensor', 'Distance Sensor', 'Force Sensor', 'Gyro Sensor'],
        correctIndex: 2,
      },
    ],
  }),
  branches: reactive<BranchesState>({
    heading: 'Our Branches',
    items: [
      {
        name: 'Bangsaen Branch',
        address: 'Bangsaen, Chonburi',
        description:
          'Main branch next to Demonstration School of Burapha University, near major attractions and popular restaurants.',
        hours: [
          { days: 'Tue - Fri', time: '14:30 - 19:00' },
          { days: 'Sat - Sun', time: '08:00 - 18:00' },
        ],
        phone: '082-459-5665',
        contactName: 'Oum',
        mapEmbedUrl:
          'https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d3884.930516016332!2d100.934786!3d13.166781!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDEwJzAwLjUiTiAxMDDCsDU2JzA1LjMiRQ!5e0!3m2!1sth!2sus!4v1785420473849!5m2!1sth!2sus',
      },
      {
        name: 'Sriracha Branch',
        address: 'AEON Sriracha 3rd Floor (Front of Elevator)',
        description: 'Second branch in Sriracha, located next to Assumption College Sriracha.',
        hours: [
          { days: 'Tue - Fri', time: '14:30 - 19:00' },
          { days: 'Sat - Sun', time: '08:00 - 18:00' },
        ],
        phone: '095-362-5366',
        contactName: 'Gun',
        mapEmbedUrl:
          'https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d3875.79482217073!2d100.9325961085095!3d13.167610042568008!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDEwJzAwLjUiTiAxMDDCsDU2JzA1LjMiRQ!5e0!3m2!1sth!2sus!4v1785420269794!5m2!1sth!2sus',
      },
    ],
  }),
  faq: reactive<FaqState>({
    kicker: 'PARENT FAQ',
    heading: 'Frequently asked questions before starting robotics & coding',
    lead: 'Common questions parents ask before bringing their children to build, think, and code at BotBuilder.',
    items: [
      {
        question: 'Can my child start coding if they cannot read fluently yet?',
        answer:
          'Yes. Beginners (ages 3–6) learn through mechanical building, sequencing, and visual block logic before moving to text-based languages.',
      },
      {
        question: 'Does my child need to be strong in math or have prior coding experience?',
        answer:
          'No prior experience is needed. We start with step-by-step thinking, testing, and problem solving, then connect STEM and math naturally.',
      },
      {
        question: 'How is learning at a robotics academy different from playing LEGO at home?',
        answer:
          'Every session has missions, sensor programming, real field tests, and reflection so children make their designs work and explain why.',
      },
      {
        question: 'Do we need to buy LEGO kits or laptops?',
        answer:
          'No. BotBuilder provides LEGO Education kits, sensors, Micro:bit boards, and computers for every student in class.',
      },
      {
        question: 'What if my child learns faster than their age group?',
        answer:
          'Coaches assess each child individually and increase challenge depth in algorithms, coding, hardware, or FLL/WRO competition prep.',
      },
      {
        question: 'Where are BotBuilder Thailand branches located and is there a free trial?',
        answer:
          'We have 2 branches in Chonburi: Bangsaen and Sriracha (AEON 3rd Floor), with 1 free trial class bookable via LINE @botbuilderthailand.',
      },
    ],
  }),
  cta: reactive<CtaState>({
    heading: 'Ready to Take the First Step?',
    paragraph:
      'Register today for a free 1-session trial class with expert consultation to choose the best course for your child.',
    button: 'REGISTER NOW',
  }),
  footer: reactive<FooterState>({
    brandTitle: 'BOTBUILDER THAILAND',
    brandText:
      'Robotics and coding academy for kids, believing the best learning comes from creating and building hands-on.',
    quickLinks: 'QUICK LINKS',
    courses: 'Courses',
    bangsaenLabel: 'Bangsaen Branch, Chonburi',
    srirachaLabel: 'Sriracha Branch, Chonburi',
    aboutUs: 'About Us',
    resources: 'Resources',
    support: 'SUPPORT',
    promotion: 'Promotion',
    lineLabel: 'LINE OA: @botbuilderthailand',
    privacyLabel: 'Privacy Policy',
    copyright: '© 2026 BotBuilder Thailand. All rights reserved.',
  }),
  promotionsPage: reactive<PromotionsPageState>({
    eyebrow: 'PROMOTIONS',
    title: 'Promotions',
    subtitle: 'Special privileges and fun courses from Bot Builder',
    listHeading: 'Promotions & Activities',
    items: [
      {
        label: 'Special Offer',
        title: 'Bot Builder Member Promotion',
        description: ['Buy 30 learning hours', 'Get 6 hours free instantly!'],
        details: ['Or choose a 10% tuition discount'],
        price: '15,000 THB',
        note: '*Terms & conditions apply',
        likeText: 'Like this deal? Visit our Facebook page at',
        likeLabel: 'BotBuilderThailand',
        likeUrl: 'https://www.facebook.com/BotBuilderThailand/',
        image: promotionsPhotoDefault,
      },
      {
        label: 'Special Activity',
        title: 'Happy Play Time',
        description: [
          'School break activity inviting kids to enjoy LEGO building and robot coding!',
          'Boost creativity and problem-solving through fun missions.',
        ],
        details: ['For kids aged 4 - 12 years', '2 hours per session (Limited seats)'],
        price: '890 THB / session',
        note: '*Equipment and activity sheets included',
        image: happyPlayTimePhotoDefault,
      },
      {
        label: 'Holiday Camp',
        title: 'Exploring Space with LEGO Robotics',
        description: [
          '3-day space robotics camp! Learn to build rover bots, Mars explorers, and launch pads.',
        ],
        details: [
          'School break 3-day camp',
          '09:00 - 15:30',
          'Certificate of completion & portfolio items included',
        ],
        price: '4,500 THB (Includes lunch)',
        image: exploringSpacePhotoDefault,
      },
      {
        label: 'Takeaway Course',
        title: 'Takeaway Robot Course (Micro:bit)',
        description: [
          'Special course where students assemble robots and code with Micro:bit controller.',
          'Take the robot home upon course completion to keep practicing!',
        ],
        details: ['Suitable for ages 8+', '4 sessions, 2 hours each'],
        price: '6,900 THB (Includes takeaway robot kit)',
        image: takeawayMicrobitPhotoDefault,
      },
      {
        label: 'Takeaway Course',
        title: 'Python Robotics Takeaway',
        description: ['Advanced programming with Python controlling sensors and motors.'],
        details: [
          'For students with block-coding background',
          'Hardware kit included to take home',
        ],
        price: '7,900 THB',
        image: takeawayPythonPhotoDefault,
      },
    ],
    cta: {
      eyebrow: 'Inquire For Details',
      heading: 'Message our Facebook page to claim promotion and book classes',
      button: 'Send Message on Facebook',
    },
  }),
  coursesPage: reactive<CoursesPageState>({
    eyebrow: 'BOT BUILDER COURSES',
    title: 'Courses Designed for Every Age Group',
    paragraph: 'Choose the learning pathway that fits your child’s interests and skill level.',
    buttonText: 'Book Trial / Inquire Course',
    items: [
      {
        badge: 'Ages 4 - 6 Years',
        title: 'Starter Coders',
        description: [
          'Learn basic mechanics with LEGO Education (WeDo & Spike Essential)',
          'Develop spatial awareness, observation, and step-by-step logical thinking',
        ],
        image: starterImageDefault,
      },
      {
        badge: 'Ages 7 - 10 Years',
        title: 'Explorer Bots',
        description: [
          'Build and program robots using Scratch & Block-based coding',
          'Explore sensors (light, sound, distance) through exciting hands-on challenges',
        ],
        image: explorerImageDefault,
      },
      {
        badge: 'Ages 11 - 16 Years',
        title: 'Master Engineers',
        description: [
          'Design advanced robots with LEGO Spike Prime and Python programming',
          'Prepare for national and international robotics competitions (FLL / WRO)',
        ],
        image: masterImageDefault,
      },
    ],
  }),
  resourcesPage: reactive<ResourcesPageState>({
    eyebrow: 'LEARN & EXPLORE',
    title: 'Resources for Young Creators',
    paragraph: 'Articles, activity sheets, and fun challenges to boost robotics learning.',
    items: [
      {
        icon: 'checklist',
        slug: 'how-to-choose-robotics-coding-school',
        path: '/resources/how-to-choose-robotics-coding-school',
        category: 'Parent Guide',
        readingMinutes: 5,
        title: 'How to Choose a Robotics & Coding Academy for Kids (6-Point Checklist)',
        text: 'Six practical criteria parents can check before choosing a robotics and coding school.',
      },
      {
        icon: 'school',
        slug: 'robotics-coding-by-age-3-to-16',
        path: '/resources/robotics-coding-by-age-3-to-16',
        category: 'Learning Path',
        readingMinutes: 5,
        title: 'What Age Can Kids Start Robotics & Coding? Guide for Ages 3–16',
        text: 'Developmental milestones and ideal robotics-coding pathways from kindergarten through high school.',
      },
      {
        icon: 'article',
        slug: 'lego-spike-prime-guide',
        path: '/resources/lego-spike-prime-guide',
        category: 'STEM Equipment',
        readingMinutes: 4,
        title: 'Getting Started with LEGO Education & Spike Prime',
        text: 'Essential structural assembly techniques, hubs, motors, and sensor guides before building your first robot.',
      },
      {
        icon: 'extension',
        slug: 'scratch-to-python-for-kids',
        path: '/resources/scratch-to-python-for-kids',
        category: 'Kids Coding',
        readingMinutes: 5,
        title: 'Kids Coding Roadmap: From Block Coding & Scratch to Micro:bit and Python',
        text: 'Step-by-step transition from visual blocks to text-based Python controlling real sensors and robots.',
      },
      {
        icon: 'emoji_events',
        slug: 'fll-wro-robotics-competition-guide',
        path: '/resources/fll-wro-robotics-competition-guide',
        category: 'Competitions',
        readingMinutes: 5,
        title: 'Preparing for FLL & WRO Robotics Competitions from the Basics',
        text: 'Key differences between FLL and WRO and four core skills to build before competition day.',
      },
    ],
  }),
  aboutPage: reactive<AboutPageState>({
    eyebrow: 'ABOUT BOTBUILDER THAILAND',
    title: 'We Believe the Best Learning Happens by Building',
    intro:
      'BotBuilder Thailand creates a learning environment where children experiment, think, analyze, and explain their creations.',
    missionHeading: 'Our Mission',
    missionText:
      'We develop future-ready skills through joyful hands-on learning in Science, Technology, Engineering, and Mathematics.',
    image: heroImageDefault,
    imageAlt: 'About BotBuilder',
  }),
});

export const INITIAL_NAV_SECTIONS: SectionNavItem[] = [
  { id: 'header', title: 'ส่วนหัวเว็บไซต์', icon: 'web_asset', color: 'green' },
  { id: 'hero', title: 'ส่วนต้อนรับหลัก', icon: 'auto_awesome', color: 'green' },
  { id: 'activityFormats', title: 'รูปแบบกิจกรรม', icon: 'dashboard_customize', color: 'green' },
  { id: 'courseMatcher', title: 'เลือกจุดเริ่มต้น', icon: 'psychology', color: 'green' },
  { id: 'learningMethod', title: 'กระบวนการเรียนรู้', icon: 'engineering', color: 'green' },
  { id: 'studentProjects', title: 'ผลงานเด็ก', icon: 'emoji_events', color: 'green' },
  { id: 'parentProof', title: 'ผลลัพธ์ที่ผู้ปกครองเห็น', icon: 'visibility', color: 'green' },
  { id: 'discoveryClass', title: 'ทดลองเรียนจริง', icon: 'science', color: 'red' },
  { id: 'quiz', title: 'แบบทดสอบสั้น', icon: 'quiz', color: 'green' },
  { id: 'branches', title: 'สาขาของเรา', icon: 'storefront', color: 'green' },
  { id: 'faq', title: 'คำถามที่พบบ่อย', icon: 'help_outline', color: 'green' },
  { id: 'cta', title: 'ส่วนลงทะเบียน', icon: 'app_registration', color: 'green' },
  { id: 'footer', title: 'ส่วนท้ายเว็บไซต์', icon: 'vertical_align_bottom', color: 'green' },
];

export const SECTION_TITLE_MAP: Record<string, string> = {
  header: 'ส่วนหัวเว็บไซต์ (Header)',
  hero: 'ส่วนต้อนรับหลัก (Hero)',
  activityFormats: 'รูปแบบกิจกรรม (Activity Formats)',
  courseMatcher: 'เลือกจุดเริ่มต้น (Course Matcher)',
  learningMethod: 'กระบวนการเรียนรู้ (Learning Method)',
  studentProjects: 'ผลงานเด็ก (Student Projects)',
  parentProof: 'ผลลัพธ์ที่ผู้ปกครองเห็น (Parent Proof)',
  discoveryClass: 'ทดลองเรียนจริง (Discovery Class)',
  quiz: 'แบบทดสอบสั้น (Quiz)',
  branches: 'สาขาของเรา (Branches)',
  faq: 'คำถามที่พบบ่อย (FAQ)',
  cta: 'ส่วนลงทะเบียน (CTA)',
  footer: 'ส่วนท้ายเว็บไซต์ (Footer)',
};

export const IMAGE_BLOCK_SIZES: Record<string, ImageSizeSpec> = {
  'header.logo': { width: 200, height: 80, label: 'โลโก้เว็บไซต์' },
  'hero.image': { width: 1200, height: 800, label: 'รูปภาพหลัก (Hero)' },
  'activityFormats.item': { width: 800, height: 600, label: 'รูปแบบกิจกรรม' },
  'courseMatcher.photo': { width: 800, height: 600, label: 'รูปภาพ Course Matcher' },
  'learningMethod.photo': { width: 800, height: 600, label: 'รูปภาพ Learning Method' },
  'studentProjects.feature': { width: 800, height: 600, label: 'รูปภาพ Student Projects (หลัก)' },
  'studentProjects.stack1': { width: 600, height: 400, label: 'รูปภาพ Student Projects 1' },
  'studentProjects.stack2': { width: 600, height: 400, label: 'รูปภาพ Student Projects 2' },
  'parentProof.photo1': { width: 800, height: 500, label: 'รูปภาพ Parent Proof 1' },
  'parentProof.photo2': { width: 500, height: 400, label: 'รูปภาพ Parent Proof 2' },
  'parentProof.photo3': { width: 500, height: 400, label: 'รูปภาพ Parent Proof 3' },
  'discoveryClass.photo': { width: 800, height: 600, label: 'รูปภาพ Discovery Class' },
  'promotionsPage.item': { width: 800, height: 600, label: 'รูปโปรโมชั่น' },
  'coursesPage.item': { width: 600, height: 400, label: 'รูปคอร์สเรียน' },
  'aboutPage.image': { width: 800, height: 600, label: 'รูปเกี่ยวกับเรา' },
};

export function getDefaultImageSrcs(): Record<string, string> {
  const fresh = createInitialState();
  return {
    'header.logo': fresh.header.logo,
    'hero.image': fresh.hero.image,
    'courseMatcher.photo': fresh.courseMatcher.photo,
    'learningMethod.photo': fresh.learningMethod.photo,
    'studentProjects.feature': fresh.studentProjects.feature.image,
    'studentProjects.stack1': fresh.studentProjects.stack1.image,
    'studentProjects.stack2': fresh.studentProjects.stack2.image,
    'parentProof.photo1': fresh.parentProof.photo1,
    'parentProof.photo2': fresh.parentProof.photo2,
    'parentProof.photo3': fresh.parentProof.photo3,
    'discoveryClass.photo': fresh.discoveryClass.photo,
    'aboutPage.image': fresh.aboutPage.image,
  };
}

export const AVAILABLE_ICONS = [
  'star',
  'favorite',
  'thumb_up',
  'verified',
  'check_circle',
  'restart_alt',
  'web_asset',
  'bolt',
  'rocket_launch',
  'local_fire_department',
  'workspace_premium',
  'emoji_events',
  'school',
  'lightbulb',
  'auto_awesome',
  'dashboard_customize',
  'photo_library',
  'smart_toy',
  'code',
  'palette',
  'psychology',
  'groups',
  'person',
  'face',
  'phone',
  'email',
  'location_on',
  'store',
  'storefront',
  'app_registration',
  'vertical_align_bottom',
  'quiz',
  'build',
  'extension',
  'help_outline',
  'info',
  'notifications',
  'schedule',
  'campaign',
  'speed',
  'engineering',
  'checklist',
  'article',
];

export const PAGE_SECTIONS: Record<ActivePage, SectionNavItem[]> = {
  home: INITIAL_NAV_SECTIONS,
  promotions: [
    { id: 'header', title: 'ส่วนหัวเว็บไซต์', icon: 'web_asset', color: 'green' },
    { id: 'promotionsHero', title: 'หัวข้อโปรโมชั่น', icon: 'local_offer', color: 'green' },
    { id: 'promotionsList', title: 'รายการโปรโมชั่น', icon: 'view_list', color: 'green' },
    { id: 'promotionsCta', title: 'ส่วนติดต่อโปรโมชั่น', icon: 'campaign', color: 'green' },
    { id: 'footer', title: 'ส่วนท้ายเว็บไซต์', icon: 'vertical_align_bottom', color: 'green' },
  ],
  courses: [
    { id: 'header', title: 'ส่วนหัวเว็บไซต์', icon: 'web_asset', color: 'green' },
    { id: 'coursesHero', title: 'หัวข้อคอร์สเรียน', icon: 'school', color: 'green' },
    { id: 'coursesList', title: 'รายการคอร์สเรียน', icon: 'grid_view', color: 'green' },
    { id: 'footer', title: 'ส่วนท้ายเว็บไซต์', icon: 'vertical_align_bottom', color: 'green' },
  ],
  resources: [
    { id: 'header', title: 'ส่วนหัวเว็บไซต์', icon: 'web_asset', color: 'green' },
    { id: 'resourcesHero', title: 'หัวข้อคลังความรู้', icon: 'menu_book', color: 'green' },
    { id: 'resourcesList', title: 'รายการบทความ', icon: 'article', color: 'green' },
    { id: 'footer', title: 'ส่วนท้ายเว็บไซต์', icon: 'vertical_align_bottom', color: 'green' },
  ],
  about: [
    { id: 'header', title: 'ส่วนหัวเว็บไซต์', icon: 'web_asset', color: 'green' },
    { id: 'aboutHero', title: 'หัวข้อเกี่ยวกับเรา', icon: 'info', color: 'green' },
    { id: 'aboutMission', title: 'เป้าหมายและวิสัยทัศน์', icon: 'flag', color: 'green' },
    { id: 'footer', title: 'ส่วนท้ายเว็บไซต์', icon: 'vertical_align_bottom', color: 'green' },
  ],
};

export const PAGE_SECTIONS_EN: Record<ActivePage, SectionNavItem[]> = {
  home: [
    { id: 'header', title: 'Header', icon: 'web_asset', color: 'green' },
    { id: 'hero', title: 'Hero', icon: 'auto_awesome', color: 'green' },
    {
      id: 'activityFormats',
      title: 'Activity Formats',
      icon: 'dashboard_customize',
      color: 'green',
    },
    { id: 'courseMatcher', title: 'Find the Right Start', icon: 'psychology', color: 'green' },
    { id: 'learningMethod', title: 'Learning Method', icon: 'engineering', color: 'green' },
    { id: 'studentProjects', title: 'Student Projects', icon: 'emoji_events', color: 'green' },
    { id: 'parentProof', title: 'Parent Outcomes', icon: 'visibility', color: 'green' },
    { id: 'discoveryClass', title: 'Discovery Class', icon: 'science', color: 'red' },
    { id: 'quiz', title: 'Quiz', icon: 'quiz', color: 'green' },
    { id: 'branches', title: 'Our Branches', icon: 'storefront', color: 'green' },
    { id: 'faq', title: 'FAQ', icon: 'help_outline', color: 'green' },
    { id: 'cta', title: 'CTA Registration', icon: 'app_registration', color: 'green' },
    { id: 'footer', title: 'Footer', icon: 'vertical_align_bottom', color: 'green' },
  ],
  promotions: [
    { id: 'header', title: 'Header', icon: 'web_asset', color: 'green' },
    { id: 'promotionsHero', title: 'Promotions Hero', icon: 'local_offer', color: 'green' },
    { id: 'promotionsList', title: 'Promotions List', icon: 'view_list', color: 'green' },
    { id: 'promotionsCta', title: 'Promotions Contact', icon: 'campaign', color: 'green' },
    { id: 'footer', title: 'Footer', icon: 'vertical_align_bottom', color: 'green' },
  ],
  courses: [
    { id: 'header', title: 'Header', icon: 'web_asset', color: 'green' },
    { id: 'coursesHero', title: 'Courses Hero', icon: 'school', color: 'green' },
    { id: 'coursesList', title: 'Courses List', icon: 'grid_view', color: 'green' },
    { id: 'footer', title: 'Footer', icon: 'vertical_align_bottom', color: 'green' },
  ],
  resources: [
    { id: 'header', title: 'Header', icon: 'web_asset', color: 'green' },
    { id: 'resourcesHero', title: 'Resources Hero', icon: 'menu_book', color: 'green' },
    { id: 'resourcesList', title: 'Resources List', icon: 'article', color: 'green' },
    { id: 'footer', title: 'Footer', icon: 'vertical_align_bottom', color: 'green' },
  ],
  about: [
    { id: 'header', title: 'Header', icon: 'web_asset', color: 'green' },
    { id: 'aboutHero', title: 'About Hero', icon: 'info', color: 'green' },
    { id: 'aboutMission', title: 'Mission & Vision', icon: 'flag', color: 'green' },
    { id: 'footer', title: 'Footer', icon: 'vertical_align_bottom', color: 'green' },
  ],
};

export function getFallbackNavSections(
  page: ActivePage,
  locale: EditorLocale = 'th-TH',
): SectionNavItem[] {
  const source = locale === 'en-US' ? PAGE_SECTIONS_EN : PAGE_SECTIONS;
  const sections = source[page] || source.home;
  return sections.map((s) => ({ ...s }));
}
