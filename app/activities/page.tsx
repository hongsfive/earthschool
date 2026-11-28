'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Link from 'next/link';
import { HiVolumeUp, HiColorSwatch, HiMap, HiPuzzle, HiMusicNote } from 'react-icons/hi';
import { SONGS_PAGE_URL } from '@/lib/songs';

export default function Activities() {
  const projects = [
    {
      icon: <HiMap className="text-6xl text-accent" />,
      title: '마을학교',
      subtitle: '2021년부터의 활동 아카이브',
      description: '시학교의 시작이었던 마을학교. 2021년부터 엄마, 아빠, 아이들이 함께 모여 자연을 배우고 경험하며 성장해왔습니다. 이 경험들이 오늘날 시학교의 모든 프로그램의 기반이 되었습니다.',
      features: [
        '기후위기와 생물다양성 배우기',
        '기후위기 대응 캠페인',
        '가족 단위 생태 교육',
        '플로깅',
      ],
      bgColor: 'from-primary/10 to-secondary',
    },
    {
      icon: <HiVolumeUp className="text-6xl text-accent" />,
      title: '보령소리지도',
      subtitle: '보령의 소리를 지도에 남기고 함께 듣다',
      description: '보령의 새, 동물, 곤충, 환경음을 시민과 학생이 스마트폰으로 직접 녹음하고, 녹음한 장소를 지도 위에 기록해 함께 나누는 환경교육 서비스입니다. 2025년부터 운영하고 있습니다.',
      features: [
        '위치(GPS 또는 지도에서 고른 곳)와 함께 소리·영상 올리기',
        '올린 소리를 카드로 모아 듣는 소리창고(공개·비공개 선택)',
        '\'보령의 소리\': 새·동물·곤충·양서류 소리 정보',
        '웹에서 열고 홈 화면에 추가해 앱처럼 쓰기',
      ],
      bgColor: 'from-primary/5 to-accent/10',
      link: { href: 'https://br-sound.web.app/map', label: '보령소리지도 열어보기', external: true },
    },
    {
      icon: <HiPuzzle className="text-6xl text-accent" />,
      title: '찾아가는 소리탐사대',
      subtitle: '학교로 찾아가는 소리 방탈출',
      description: '태블릿과 NFC 카드를 들고 봄·여름·가을·겨울 네 개의 방을 돌며, 새소리를 단서로 미션을 풀어 가는 체험 프로그램입니다. 보령소리지도에 모인 지역의 소리와 이어집니다. 지금은 첫 현장 운영을 준비하고 있으며, 도입 문의를 받고 있습니다.',
      features: [
        '학교 등 현장으로 찾아가는 이동형 프로그램',
        '팀별 카드로 함께 푸는 네 개의 방',
        '초등 4학년 이상 눈높이로 기획',
        '시간·인원은 문의 시 현장에 맞게 안내',
      ],
      bgColor: 'from-accent/10 to-primary/5',
      link: { href: '/education#contact', label: '소리탐사대 문의하기', external: false },
    },
    {
      icon: <HiColorSwatch className="text-6xl text-accent" />,
      title: '소리로 만나는 생물다양성',
      subtitle: '소리와 생물다양성의 만남',
      description: '소리를 통해 다양한 생명을 만나며 생물다양성을 일깨우는 교육을 실시하고 교재를 제작합니다.',
      features: [
        '사운드워킹(보령에서 사용권을 받은 프로그램): 소리를 통해 자연을 만나다',
        '컬러헌팅: 자연 속 색을 발견하고 기록하기',
        '감각 기반 생태 교육 프로그램',
        '지역별 맞춤형 자연 탐사 활동',
      ],
      bgColor: 'from-accent/10 to-primary/5',
    },
    {
      icon: <HiColorSwatch className="text-6xl text-accent" />,
      title: '컬러링 엽서',
      subtitle: '칠하고, QR로 소리를 듣는 엽서',
      description: '손으로 칠하는 컬러링 엽서에 QR 코드를 넣어, 스캔하면 보령소리지도에 올라온 소리와 영상이 나오도록 만들고 있습니다. 사운드워킹(보령에서 사용권을 받은 프로그램)과 함께 쓰는 엽서입니다.',
      features: [
        '엽서마다 전용 주소가 있는 소리 페이지',
        '이미 인쇄한 엽서도 소리·영상은 나중에 바꿔 끼울 수 있게 설계',
        '엽서 전용의 밝은 종이 톤 화면',
      ],
      bgColor: 'from-primary/5 to-accent/10',
    },
    {
      icon: <HiMusicNote className="text-6xl text-accent" />,
      title: '시학교 새 노래',
      subtitle: '보령에서 만나는 새들의 노래',
      description: '보령에서 만나는 새들을 소재로 만든 시학교 노래입니다. 가족이 함께 듣고 따라 부를 수 있도록 곡마다 그림책 영상과 따라 부르기 영상을 유튜브에 공개했습니다. 지금까지 12곡입니다.',
      features: [
        '곡마다 새 한 종을 소재로 한 그림책 영상',
        '가락을 작게 줄여 따라 부르기 쉽게 만든 영상',
        '보령소리지도의 노래 페이지에서 따라 부르기',
      ],
      bgColor: 'from-accent/10 to-primary/5',
      link: { href: SONGS_PAGE_URL, label: '따라 부르러 가기', external: true },
    },
  ];

  return (
    <>
      <Hero
        title="주요 활동"
        subtitle="Our Activities"
        description="시학교가 걸어온 길, 우리가 기록한 지구의 목소리"
      />

      {/* 프로젝트 상세 */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`bg-gradient-to-br ${project.bgColor} rounded-3xl p-8 md:p-12 shadow-xl`}
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      {project.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xl text-primary/70 mb-6 font-semibold">
                      {project.subtitle}
                    </p>
                    <p className="text-lg text-text leading-relaxed mb-8">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 bg-white/60 rounded-lg p-4"
                        >
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-text">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {'link' in project && project.link && (
                      <div className="mt-6">
                        {project.link.external ? (
                          <a
                            href={project.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-3 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-colors duration-300"
                          >
                            {project.link.label}
                          </a>
                        ) : (
                          <Link
                            href={project.link.href}
                            className="inline-block px-6 py-3 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-colors duration-300"
                          >
                            {project.link.label}
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 보령소리지도 앱 특별 소개 */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <HiVolumeUp className="text-8xl text-accent mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              보령소리지도
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              보령 곳곳에서 시민과 학생이 녹음한 소리를 지도에서 만나 보세요.
              내 주변의 소리를 직접 녹음해 올릴 수도 있습니다.
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 mt-12">
              <h3 className="text-2xl font-bold mb-6">주요 기능</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div>
                  <h4 className="text-accent font-bold text-lg mb-2">소리 지도</h4>
                  <p className="text-white/80">보령의 생명 소리를 지도에서 확인하고 듣기</p>
                </div>
                <div>
                  <h4 className="text-accent font-bold text-lg mb-2">소리 수집</h4>
                  <p className="text-white/80">내 주변의 소리를 녹음해서 공유하기</p>
                </div>
                <div>
                  <h4 className="text-accent font-bold text-lg mb-2">소리 창고</h4>
                  <p className="text-white/80">보령의 소리들이 모인 소리 창고</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://br-sound.web.app/map"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-accent text-text rounded-full font-semibold hover:bg-accent/90 transition-all duration-300 text-lg"
              >
                소리지도 열어보기
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12">
              우리의 성과
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: '5+', label: '년간 활동' },
                { number: '100+', label: '참여 가족' },
                { number: '50+', label: '채집한 소리' },
                { number: '20+', label: '교육 프로그램' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-2xl p-8"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-text/70 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}


