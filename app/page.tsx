'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, SlideIn, Stagger, StaggerItem } from '@/components/animations';
import { SONGS, SONGS_PAGE_URL } from '@/lib/songs';

// 시학교가 걸어온 길 — 소개 페이지 연혁에서 홈에 맞게 줄임(기관·사업 이름은 홈에 쓰지 않음)
const JOURNEY = [
  { year: '2021', text: '엄마, 아빠, 아이들이 함께하는 마을학교로 시작' },
  { year: '2021–', text: '동요와 그림책으로 자연을 만나는 수업' },
  { year: '2024', text: '학교로 찾아가는 에너지전환교육' },
  { year: '2025', text: '소리탐사대, 소리로 만나는 생물다양성' },
  { year: '지금', text: '보령소리지도와 새 노래, 찾아가는 교육' },
];

// 이름에 담긴 뜻 — 시학교의 뿌리
const NAME_PARTS = [
  { word: '지구를 지키는', text: '기후위기 대응을 통해 지구를 살리자는 우리의 다짐입니다.' },
  { word: '시(詩)', text: '동요와 그림책에서 시작된 운문처럼, 감성적이고 다정한 방식으로 자연을 만납니다.' },
  { word: '학교', text: '2021년 시작된 마을학교처럼, 엄마, 아빠, 아이들이 함께 배우고 성장하는 공동체입니다.' },
];

// 지금 하고 있는 일
const WORKS = [
  {
    no: '01',
    title: '보령소리지도',
    text: '보령의 새·동물·곤충 소리를 시민과 학생이 직접 녹음해 지도에 남깁니다. 찾아가는 소리탐사대와 컬러링 엽서도 여기서 이어집니다.',
    href: '/activities',
    // 실제 운영 화면 (보령소리지도 앱 첫 화면)
    images: [{ src: '/materials/sound-map.webp', alt: '보령소리지도 앱 첫 화면', w: 390, h: 686 }],
  },
  {
    no: '02',
    title: '찾아가는 생태 교육',
    text: '학교와 기관으로 찾아가, 계절의 소리와 자연의 색으로 생물다양성을 배우는 수업을 엽니다.',
    href: '/education',
    images: [{ src: '/materials/worksheet-spring.webp', alt: '봄 소리 퀴즈 활동지', w: 640, h: 420 }],
  },
  {
    no: '03',
    title: '특별 교재',
    text: '소리로 배우는 생물다양성. 수업에서 다듬은 내용을 학교와 가정에서 쓸 수 있는 교재로 묶었습니다.',
    href: '/textbook',
    // 교재 속지 몇 장 — 표지를 받으면 맨 앞(마지막 항목)에 표지를 넣는다
    images: [
      { src: '/materials/booklet-3.webp', alt: '교재 속지 — 물총새', w: 300, h: 420 },
      { src: '/materials/booklet-2.webp', alt: '교재 속지 — 언어학 박사 박새', w: 300, h: 420 },
      { src: '/materials/booklet-1.webp', alt: '교재 속지 — 딱따구리', w: 300, h: 420 },
    ],
  },
];

// 손에 쥐는 자료 — 겹쳐 놓은 작은 섬네일
const MATERIALS = [
  {
    title: '컬러링 엽서',
    text: '보령의 새와 풍경을 색칠하고, 뒷면 QR로 그 소리를 듣습니다.',
    images: ['/materials/postcard-1.webp', '/materials/postcard-2.webp', '/materials/postcard-3.webp', '/materials/postcard-4.webp'],
  },
  {
    title: '새 노래 노트',
    text: '시학교 새 노래의 노랫말을 새 그림과 함께 담았습니다.',
    images: ['/materials/song-note-1.webp', '/materials/song-note-2.webp'],
  },
];

// 겹친 카드 하나하나의 기울기·위치 (가운데 기준으로 부채처럼)
const fanStyle = (i: number, n: number) => {
  const mid = (n - 1) / 2;
  const step = n > 3 ? 22 : 34; // 장수가 많으면 덜 벌려서 칸 밖으로 넘치지 않게
  return { transform: `translateX(${(i - mid) * step}%) rotate(${(i - mid) * 3}deg)`, zIndex: i };
};

// 세로로 긴 자료를 부채처럼 겹쳐 보이기
function Fan({ images, alt, width }: { images: string[]; alt: string; width: string }) {
  return (
    <div className="relative mx-auto flex h-full items-center justify-center">
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute ${width} overflow-hidden rounded-[3px] bg-white shadow-[0_6px_18px_-6px_rgba(30,51,38,0.35)] ring-1 ring-ink/10`}
          style={fanStyle(i, images.length)}
        >
          <Image src={src} alt={i === images.length - 1 ? alt : ''} width={300} height={422} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}

// 유튜브 주소에서 영상 id 꺼내기 (https://youtu.be/<id>)
const videoId = (url: string) => url.split('/').pop() ?? '';

// 새 노래 듣기: 목록에서 고르면 그 자리에서 재생(누르기 전에는 유튜브를 불러오지 않음)
function SongPlayer() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const song = SONGS[current];
  const id = videoId(song.picturebook);

  const choose = (index: number) => {
    setCurrent(index);
    setPlaying(true);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7">
        <div className="relative aspect-video overflow-hidden rounded-lg bg-black/40 ring-1 ring-white/10">
          {playing ? (
            <iframe
              key={id}
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={`${song.title} 그림책 영상`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full"
              aria-label={`${song.title} 재생`}
            >
              <Image
                src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
                alt=""
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-full bg-paper px-5 py-2.5 font-body text-sm font-medium text-ink shadow-sm">
                <span aria-hidden className="text-xs">▶</span>
                {song.title} 듣기
              </span>
            </button>
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/15 pt-6">
          <div>
            <p className="font-body text-xs tracking-[0.2em] text-white/50">
              {String(current + 1).padStart(2, '0')} / {SONGS.length}
            </p>
            <p className="mt-2 font-serif text-2xl md:text-3xl">{song.title}</p>
          </div>
          <a
            href={song.picturebook}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-white/70 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white hover:decoration-white"
          >
            유튜브에서 보기 ↗
          </a>
        </div>
      </div>

      <ol className="lg:col-span-5 border-t border-white/15">
        {SONGS.map((s, index) => {
          const active = index === current;
          return (
            <li key={s.title} className="border-b border-white/15">
              <button
                type="button"
                onClick={() => choose(index)}
                aria-current={active ? 'true' : undefined}
                className={`flex w-full items-baseline gap-5 py-2.5 text-left transition-colors duration-200 ${
                  active ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <span className="w-6 shrink-0 font-body text-xs tabular-nums text-white/40">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-serif text-lg">{s.title}</span>
                {active && playing && (
                  <span className="font-body text-xs text-sprout">재생 중</span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Home() {
  return (
    <div className="break-keep bg-paper text-ink">
      {/* 첫 화면: 학교의 정체성과 걸어온 길 */}
      <section className="pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <FadeIn className="lg:col-span-7">
            <p className="font-body text-sm tracking-wide text-primary">
              지구를 지키는 시학교 · 2021년부터, 마을에서
            </p>
            <h1 className="mt-6 font-serif text-[2.15rem] font-bold leading-[1.3] sm:text-[2.6rem] tracking-tight text-ink md:text-[4rem]">
              세상의 소리를 듣는 학교,
              <br />
              지구의 마음을 읽는 우리
            </h1>
            <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-ink/75">
              기후위기 시대, 아이와 부모가 함께 자연의 소리에 귀 기울이며
              생명의 소중함을 배웁니다. 동요와 그림책으로 시작한 마을학교가
              이제 소리로 생물다양성을 만납니다.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/about"
                className="rounded-full bg-ink px-7 py-3.5 font-body font-medium text-paper transition-colors duration-300 hover:bg-primary"
              >
                시학교 이야기
              </Link>
              <Link
                href="/education"
                className="font-body font-medium text-ink underline decoration-ink/30 underline-offset-8 transition-colors hover:decoration-ink"
              >
                교육 프로그램 보기 →
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-5 lg:pt-3">
            <div className="rounded-lg bg-white/70 p-7 ring-1 ring-ink/10 md:p-9">
              <p className="font-body text-xs font-medium tracking-[0.2em] text-ink/50">
                걸어온 길
              </p>
              <ol className="mt-5">
                {JOURNEY.map((item) => (
                  <li
                    key={item.text}
                    className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-ink/10 py-4 first:border-t-0 first:pt-1"
                  >
                    <span className="font-serif text-base text-primary">{item.year}</span>
                    <span className="font-body text-[0.95rem] leading-relaxed text-ink/80">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 이름에 담긴 뜻 */}
      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SlideIn direction="up">
            <h2 className="font-serif text-3xl font-bold md:text-[2.5rem]">
              왜 &lsquo;시학교&rsquo;인가요?
            </h2>
          </SlideIn>
          <Stagger staggerDelay={0.12} className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {NAME_PARTS.map((part) => (
              <StaggerItem key={part.word}>
                <div className="border-t-2 border-primary pt-6">
                  <h3 className="font-serif text-2xl font-bold text-primary">{part.word}</h3>
                  <p className="mt-4 font-body leading-relaxed text-ink/75">{part.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 시학교의 한 문장 */}
      <section className="bg-primary py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn>
            <p className="font-serif text-[1.7rem] leading-snug sm:text-[1.9rem] md:text-[3rem]">
              사라져가는 자연의 소리를 듣고,
              <br />
              색을 찾아, 마음에 담다
            </p>
            <p className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-white/80">
              다섯 해 동안 부모와 아이가 함께 백 번이 넘는 수업을 열었습니다.
              자연의 언어인 소리와 색으로 배우는 일은 처음부터 지금까지 같습니다.
            </p>
            <Link
              href="/about"
              className="mt-10 inline-block font-body font-medium text-white underline decoration-white/40 underline-offset-8 transition-colors hover:decoration-white"
            >
              시학교 이야기 더 보기 →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 지금 하고 있는 일 */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SlideIn direction="up">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-3xl font-bold md:text-[2.5rem]">지금 하고 있는 일</h2>
              <p className="font-body text-ink/60">
                듣지 못했던 소리를 듣게 될 때, 세상은 다르게 보입니다
              </p>
            </div>
          </SlideIn>
          <Stagger staggerDelay={0.1} className="mt-12 border-t border-ink/15">
            {WORKS.map((work) => (
              <StaggerItem key={work.no}>
                <Link
                  href={work.href}
                  className="group grid gap-3 border-b border-ink/15 py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10"
                >
                  <span className="font-body text-sm tabular-nums text-ink/40 md:col-span-1">
                    {work.no}
                  </span>
                  <h3 className="font-serif text-2xl font-bold transition-colors group-hover:text-primary md:col-span-3 md:text-[1.75rem]">
                    {work.title}
                  </h3>
                  <p className="font-body leading-relaxed text-ink/70 md:col-span-5">{work.text}</p>
                  {/* 실제 자료 섬네일 */}
                  <div className="mt-3 h-32 w-40 md:col-span-3 md:mt-0 md:h-36 md:w-auto">
                    {work.images.length > 1 ? (
                      <Fan images={work.images.map((im) => im.src)} alt={work.images[work.images.length - 1].alt} width="w-[4.5rem] md:w-20" />
                    ) : (
                      <div className="flex h-full items-center md:justify-end">
                        <Image
                          src={work.images[0].src}
                          alt={work.images[0].alt}
                          width={work.images[0].w}
                          height={work.images[0].h}
                          className={`h-full w-auto rounded-[4px] shadow-[0_6px_18px_-8px_rgba(30,51,38,0.35)] ring-1 ring-ink/10 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                            work.images[0].h > work.images[0].w ? 'object-cover object-top' : ''
                          }`}
                        />
                      </div>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          {/* 손에 쥐는 자료 */}
          <FadeIn>
            <div className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-20 md:gap-16">
              {MATERIALS.map((m) => (
                <div key={m.title} className="flex items-center gap-6">
                  <div className="h-40 w-40 shrink-0 md:h-44 md:w-48">
                    <Fan images={m.images} alt={m.title} width="w-20 md:w-24" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold">{m.title}</h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-ink/65">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 새 노래: 동요로 시작한 학교의 노래 — 곡 목록은 lib/songs.ts */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SlideIn direction="up">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-body text-sm tracking-wide text-sprout">노래로 만나는 동네 친구들</p>
                <h2 className="mt-3 font-serif text-3xl font-bold md:text-[2.5rem]">시학교 새 노래</h2>
                <p className="mt-4 max-w-xl font-body leading-relaxed text-white/70">
                  동요로 시작한 학교답게, 보령에서 만나는 새들을 노래로 만들었습니다.
                  가족이 함께 듣고 따라 불러 보세요.
                </p>
              </div>
              <a
                href={SONGS_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body font-medium text-white underline decoration-white/40 underline-offset-8 transition-colors hover:decoration-white"
              >
                따라 부르러 가기 ↗
              </a>
            </div>
          </SlideIn>
          <SongPlayer />
        </div>
      </section>

      {/* 마무리: 문의 — 주황은 이 버튼에만 */}
      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:items-end">
          <SlideIn direction="up" className="md:col-span-7">
            <h2 className="font-serif text-3xl font-bold md:text-[2.75rem]">함께 지구를 지켜요</h2>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-ink/70">
              시학교의 교육 프로그램과 교재로 아이들에게 생태 감수성을 선물하세요.
            </p>
          </SlideIn>
          <FadeIn delay={0.1} className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end">
              <Link
                href="/education#contact"
                className="rounded-full bg-accent px-8 py-4 font-body font-semibold text-ink shadow-sm transition-colors duration-300 hover:bg-[#F5A04E]"
              >
                문의하기
              </Link>
              <Link
                href="/textbook"
                className="font-body font-medium text-ink underline decoration-ink/30 underline-offset-8 transition-colors hover:decoration-ink"
              >
                교재 소개 보기 →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
