'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ACTIVITIES, LEVELS, levelItems } from '@/data/curriculum';
import { NAV_SCREENS } from '@/config/constants';

import { getCurriculum } from '@/config/content';
import { playPraise, setWrongMuted } from '@/lib/audio';
import { DEFAULT_LANG, LangContext, dirOf, t as tr } from '@/lib/i18n';
import { miniLevel } from '@/lib/progress';
import { useProgress } from '@/hooks/useProgress';
import { TopBar } from '@/components/ui';
import { BottomNav } from '@/components/BottomNav';
import { HomeScreen } from '@/features/home/HomeScreen';
import {
  ArabicScreen,
  ArTraceScreen,
  LetterScreen,
  LettersScreen,
  MaddCardScreen,
  MaddScreen,
  NumberScreen,
  NumbersScreen,
  useHeardArabicLetters,
} from '@/features/curriculum/CurriculumScreens';
import {
  EnglishScreen,
  EnLetterScreen,
  EnTraceScreen,
  EnLettersScreen,
  EnNumberScreen,
  EnNumbersScreen,
  EnWordListScreen,
  EnWordsScreen,
  useHeardLetters,
} from '@/features/english/EnglishScreens';
import { enLetterLevel, enNumberLevel } from '@/data/english';
import {
  DoneScreen,
  LetterLesson,
  MaddLesson,
  MiniDoneScreen,
  NumberLesson,
  PathScreen,
  ProgressScreen,
} from '@/features/curriculum/PathScreens';
import { GamesScreen } from '@/features/games/GamesScreen';
import { Activity } from '@/features/games/dispatcher';
import { ParentsScreen } from '@/features/parents/ParentsScreen';
import { ColorCardScreen, ColoringScreen, ColorsScreen } from '@/features/colors/ColorsFeature';
import { AnimalCardScreen, AnimalsScreen } from '@/features/animals/AnimalsFeature';
import { StickerAlbum, StickerPopup } from '@/features/rewards/stickers';
import { CertificateScreen } from '@/features/rewards/certificate';
import { InstallButton, InstallSheet, useInstallUi } from '@/components/InstallSheet';

export function KidsApp() {
  const [lang, setLang] = useState(DEFAULT_LANG);
  const C = useMemo(() => getCurriculum(lang), [lang]);
  const strings = useMemo(
    () => ({ lang, dir: dirOf(lang), setLang, t: (key, vars) => tr(lang, key, vars) }),
    [lang]
  );

  const [screen, setScreen] = useState('home');

  /* لينك مباشر لشاشة: /#enLetters يفتح الحروف الإنجليزية مثلاً.
     الافتراضي دايماً الرئيسية، والقراءة بعد التحميل عشان مفيش اختلاف مع السيرفر. */
  useEffect(() => {
    const hash = (window.location.hash || '').replace('#', '');
    if (hash && NAV_SCREENS.includes(hash)) setScreen(hash);
  }, []);
  const [levelIndex, setLevelIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [earned, setEarned] = useState(0);
  const [letterId, setLetterId] = useState(1);
  const [numberN, setNumberN] = useState(0);
  const [maddId, setMaddId] = useState(1);
  const [colorIndex, setColorIndex] = useState(0);
  const [animalIndex, setAnimalIndex] = useState(0);
  const [enLetterId, setEnLetterId] = useState(1);
  const [enNumberN, setEnNumberN] = useState(1);
  const [enWordGroup, setEnWordGroup] = useState('colors');
  const { heard, markHeard, count: heardCount } = useHeardLetters();
  const { markHeard: markArHeard, count: arHeardCount } = useHeardArabicLetters();
  const [session, setSession] = useState(null);
  const [sessionStars, setSessionStars] = useState(0);
  const [sessionKey, setSessionKey] = useState(0);
  const [stickersBack, setStickersBack] = useState('home');

  /* تثبيت التطبيق: منبثق مرة واحدة بعد ما الطفل يخلص أول حاجة، وشريط قابل للإغلاق في الرئيسية */
  const install = useInstallUi();
  const [installArmed, setInstallArmed] = useState(false);
  const [homeSeconds, setHomeSeconds] = useState(0);
  const [installBannerHidden, setInstallBannerHidden] = useState(false);

  const {
    progress,
    today,
    newSticker,
    addStar: incrementStars,
    recordGameComplete,
    setLevelPos,
    markLevelComplete,
    setChildName,
    resetProgress,
    dismissSticker,
  } = useProgress(screen);

  useEffect(() => {
    if (progress.stars > 0) setInstallArmed(true);
  }, [progress.stars]);

  useEffect(() => {
    if (screen === 'miniDone' || screen === 'done') setInstallArmed(true);
  }, [screen]);

  /* في مسار الإنجليزي الغلط هادي: مفيش صوت خطأ، اللمسة الحمرا والرجوع بس */
  useEffect(() => {
    const english = session && session.level && String(session.level.kind).startsWith('en');
    setWrongMuted(Boolean(english));
    return () => setWrongMuted(false);
  }, [session]);

  useEffect(() => {
    if (screen !== 'home') return undefined;
    const timer = setInterval(() => setHomeSeconds((s) => s + 5), 5000);
    return () => clearInterval(timer);
  }, [screen]);

  useEffect(() => {
    if (
      install.ready &&
      install.canInstall &&
      !install.dismissed &&
      !install.shown &&
      screen === 'home' &&
      (installArmed || homeSeconds >= 60)
    ) {
      install.markShown();
      install.openSheet();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [install.ready, install.canInstall, install.dismissed, install.shown, screen, installArmed, homeSeconds]);

  const level = LEVELS[levelIndex];
  const items = useMemo(() => (level ? levelItems(level) : []), [level]);
  const total = items.length;

  /* opts.silent: النجمة تتحسب من غير صوت مدح — للأنشطة اللي صوتها هو الدرس نفسه
     (الآلة الموسيقية)، عشان المدح ميقاطعش صوت المحتوى. */
  const addStar = useCallback((opts) => {
    if (!(opts && opts.silent)) playPraise();
    setEarned((e) => e + 1);
    incrementStars();
  }, [incrementStars]);

  const addSessionStar = useCallback((opts) => {
    if (!(opts && opts.silent)) playPraise();
    setSessionStars((s) => s + 1);
    incrementStars();
  }, [incrementStars]);

  /* نهاية لعبة مستقلة: نسجّل إنها اتلعبت عشان تقرير الأهل يبان فيه */
  const finishGame = useCallback(() => {
    setScreen('miniDone');
    const activity = session ? session.level.activity : null;
    recordGameComplete(activity);
  }, [session, recordGameComplete]);

  const openLevel = useCallback(
    (index) => {
      const target = LEVELS[index];
      if (!target) return;
      const resume = progress.pos[target.id] || 0;
      setLevelIndex(index);
      setStep(Math.min(resume, levelItems(target).length - 1));
      setEarned(0);
      setScreen('lesson');
    },
    [progress.pos]
  );

  const startGame = useCallback((activity, seed = 0, back = 'games') => {
    setSession({ level: miniLevel(activity, seed), back });
    setSessionStars(0);
    setSessionKey((k) => k + 1);
    setScreen('session');
  }, []);

  /* نفس محرّك الألعاب، بس بمحتوى إنجليزي */
  const startEnGame = useCallback((activity, seed = 0, back = 'english', kind = 'letters') => {
    setSession({ level: kind === 'numbers' ? enNumberLevel(activity, seed) : enLetterLevel(activity, seed), back });
    setSessionStars(0);
    setSessionKey((k) => k + 1);
    setScreen('session');
  }, []);

  const nextLesson = () => {
    if (step + 1 >= total) {
      setLevelPos(level.id, 0);
      setScreen('activity');
      return;
    }
    setStep((s) => s + 1);
    setLevelPos(level.id, step + 1);
  };

  const leaveLesson = () => {
    setLevelPos(level.id, step);
    setScreen('path');
  };

  const finishLevel = () => {
    markLevelComplete(level.id);
    setScreen('done');
  };

  return (
    <LangContext.Provider value={strings}>
      <main
        dir={strings.dir}
        className="flex min-h-screen min-h-[100dvh] flex-col bg-night bg-dots md:px-3 md:pb-6 md:pt-3"
      >
        {/* موبايل: التطبيق بياخد الشاشة كلها (كريمي لآخر بكسل). ديسكتوب: كارت في النص زي ما هو */}
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col bg-cream md:rounded-[26px] md:border-[3px] md:border-ink md:p-3 md:shadow-hardlg">
          <div className="no-print sticky top-0 z-30 border-b-[2px] border-ink/10 bg-cream/95 px-3 pb-2.5 pt-[calc(0.65rem+env(safe-area-inset-top))] backdrop-blur md:static md:border-0 md:bg-transparent md:px-0 md:pb-1 md:pt-0">
            <TopBar onParents={() => setScreen('parents')} />
          </div>
          <div className="mt-2 px-3 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:mt-3 md:px-0 md:pb-0">
            {screen === 'home' && (
              <HomeScreen
                progress={progress}
                onLetters={() => setScreen('letters')}
                onGames={() => setScreen('games')}
                onPath={() => setScreen('path')}
                onEnglish={() => setScreen('english')}
                onQuick={(game) => startGame(game, 0, 'home')}
                today={today}
                onDaily={() => today && startGame(today.activity, 0, 'home')}
                installSlot={
                  install.canInstall && !installBannerHidden ? (
                    <InstallButton
                      ios={install.ios}
                      onClick={install.openSheet}
                      onDismiss={() => setInstallBannerHidden(true)}
                    />
                  ) : null
                }
              />
            )}

            {screen === 'arabic' && (
              <ArabicScreen
                letters={C.letters}
                numbers={C.numbers}
                madd={C.madd}
                colors={C.colors}
                animals={C.animals}
                heardCount={arHeardCount}
                onLetters={() => setScreen('letters')}
                onNumbers={() => setScreen('numbers')}
                onMadd={() => setScreen('madd')}
                onColors={() => setScreen('colors')}
                onAnimals={() => setScreen('animals')}
                onGames={() => setScreen('games')}
                onPath={() => setScreen('path')}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'colors' && (
              <ColorsScreen
                colors={C.colors}
                onPick={(color) => {
                  const found = C.colors.findIndex((c) => c.key === color.key);
                  setColorIndex(found < 0 ? 0 : found);
                  setScreen('color');
                }}
                onColoring={() => setScreen('coloring')}
                onBack={() => setScreen('arabic')}
              />
            )}

            {screen === 'color' && (
              <ColorCardScreen
                colors={C.colors}
                index={colorIndex}
                onStep={setColorIndex}
                onPlay={(game) => startGame(game, 0, 'color')}
                onColoring={() => setScreen('coloring')}
                onBack={() => setScreen('colors')}
              />
            )}

            {screen === 'coloring' && <ColoringScreen onBack={() => setScreen('colors')} />}

            {screen === 'animals' && (
              <AnimalsScreen
                animals={C.animals}
                onPick={(animal) => {
                  const found = C.animals.findIndex((a) => a.slug === animal.slug);
                  setAnimalIndex(found < 0 ? 0 : found);
                  setScreen('animal');
                }}
                onBack={() => setScreen('arabic')}
              />
            )}

            {screen === 'animal' && (
              <AnimalCardScreen
                animals={C.animals}
                index={animalIndex}
                onStep={setAnimalIndex}
                onPlay={(game) => startGame(game, 0, 'animal')}
                onBack={() => setScreen('animals')}
              />
            )}

            {screen === 'english' && (
              <EnglishScreen
                heardCount={heardCount}
                onLetters={() => setScreen('enLetters')}
                onNumbers={() => setScreen('enNumbers')}
                onWords={() => setScreen('enWords')}
                onPath={() => setScreen('path')}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'enLetters' && (
              <EnLettersScreen
                heard={heard}
                onHear={markHeard}
                onPick={(id) => {
                  setEnLetterId(id);
                  setScreen('enLetter');
                }}
                onBack={() => setScreen('english')}
              />
            )}

            {screen === 'enLetter' && (
              <EnLetterScreen
                letterId={enLetterId}
                heard={heard}
                onHear={markHeard}
                onStar={() => addStar({ silent: true })}
                onStep={setEnLetterId}
                onPlay={(game, seed) => startEnGame(game, seed, 'enLetter')}
                onTrace={() => setScreen('enTrace')}
                onBack={() => setScreen('enLetters')}
              />
            )}

            {screen === 'enTrace' && (
              <EnTraceScreen
                letterId={enLetterId}
                onStep={setEnLetterId}
                onStar={() => addStar({ silent: true })}
                onBack={() => setScreen('enLetter')}
              />
            )}

            {screen === 'enNumbers' && (
              <EnNumbersScreen
                onPick={(n) => {
                  setEnNumberN(n);
                  setScreen('enNumber');
                }}
                onBack={() => setScreen('english')}
              />
            )}

            {screen === 'enNumber' && (
              <EnNumberScreen
                n={enNumberN}
                onStep={setEnNumberN}
                onPlay={(game, seed) => startEnGame(game, seed, 'enNumber', 'numbers')}
                onBack={() => setScreen('enNumbers')}
              />
            )}

            {screen === 'enWords' && (
              <EnWordsScreen
                onPick={(key) => {
                  setEnWordGroup(key);
                  setScreen('enWordList');
                }}
                onBack={() => setScreen('english')}
              />
            )}

            {screen === 'enWordList' && (
              <EnWordListScreen groupKey={enWordGroup} onBack={() => setScreen('enWords')} />
            )}

            {screen === 'letters' && (
              <LettersScreen
                letters={C.letters}
                levels={C.levels}
                onPick={(id) => {
                  setLetterId(id);
                  setScreen('letter');
                }}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'letter' && (
              <LetterScreen
                letterId={letterId}
                onHear={markArHeard}
                onPlay={(game, seed) => startGame(game, seed, 'letter')}
                onStep={(id) => setLetterId(id)}
                onTrace={() => setScreen('arTrace')}
                onBack={() => setScreen('letters')}
              />
            )}

            {screen === 'arTrace' && (
              <ArTraceScreen
                letterId={letterId}
                onStep={setLetterId}
                onStar={addStar}
                onBack={() => setScreen('letter')}
              />
            )}

            {screen === 'numbers' && (
              <NumbersScreen
                numbers={C.numbers}
                onPick={(n) => {
                  setNumberN(n);
                  setScreen('number');
                }}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'number' && (
              <NumberScreen
                n={numberN}
                onStep={setNumberN}
                onPlay={(game, seed) => startGame(game, seed, 'number')}
                onBack={() => setScreen('numbers')}
              />
            )}

            {screen === 'madd' && (
              <MaddScreen
                madd={C.madd}
                onPick={(id) => {
                  setMaddId(id);
                  setScreen('maddCard');
                }}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'maddCard' && (
              <MaddCardScreen
                maddId={maddId}
                onPlay={(game, seed) => startGame(game, seed, 'maddCard')}
                onBack={() => setScreen('madd')}
              />
            )}

            {screen === 'games' && (
              <GamesScreen
                progress={progress}
                onPlay={(game) => startGame(game, 0, 'games')}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'session' && session && (
              <Activity
                key={`${session.level.id}-${sessionKey}`}
                level={session.level}
                onStar={addSessionStar}
                onComplete={finishGame}
                onBack={() => setScreen(session.back)}
              />
            )}

            {screen === 'miniDone' && session && (
              <MiniDoneScreen
                title={ACTIVITIES[session.level.activity].name}
                earned={sessionStars}
                onAgain={() => startGame(session.level.activity, 0, session.back)}
                onBack={() => setScreen(session.back)}
              />
            )}

            {screen === 'stickers' && (
              <StickerAlbum progress={progress} onBack={() => setScreen(stickersBack)} />
            )}

            {screen === 'parents' && (
              <ParentsScreen
                progress={progress}
                levels={LEVELS}
                onBack={() => setScreen('home')}
                onReset={resetProgress}
                onCertificate={() => setScreen('certificate')}
              />
            )}

            {screen === 'certificate' && (
              <CertificateScreen
                progress={progress}
                levels={C.levels}
                onBack={() => setScreen('parents')}
                onName={setChildName}
              />
            )}

            {screen === 'path' && (
              <PathScreen
                progress={progress}
                levels={C.levels}
                onOpen={openLevel}
                onStickers={() => {
                  setStickersBack('path');
                  setScreen('stickers');
                }}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'progress' && (
              <ProgressScreen progress={progress} levels={C.levels} onBack={() => setScreen('home')} onOpen={openLevel} />
            )}

            {screen === 'lesson' && level && (
              <>
                {level.kind === 'letters' && (
                  <LetterLesson
                    key={`l-${items[step].id}`}
                    item={items[step]}
                    color={level.color}
                    step={step + 1}
                    total={total}
                    onNext={nextLesson}
                    onBack={leaveLesson}
                  />
                )}
                {level.kind === 'numbers' && (
                  <NumberLesson
                    key={`n-${items[step].n}`}
                    item={items[step]}
                    color={level.color}
                    step={step + 1}
                    total={total}
                    onNext={nextLesson}
                    onBack={leaveLesson}
                  />
                )}
                {level.kind === 'madd' && (
                  <MaddLesson
                    key={`m-${items[step].id}`}
                    item={items[step]}
                    color={level.color}
                    step={step + 1}
                    total={total}
                    onNext={nextLesson}
                    onBack={leaveLesson}
                  />
                )}
              </>
            )}

            {screen === 'activity' && level && (
              <Activity
                key={level.id}
                level={level}
                onStar={addStar}
                onComplete={finishLevel}
                onBack={() => setScreen('path')}
              />
            )}

            {screen === 'done' && level && (
              <DoneScreen
                level={level}
                earned={earned}
                nextLevel={LEVELS[levelIndex + 1] || null}
                onNext={() => openLevel(levelIndex + 1)}
                onPath={() => setScreen('path')}
              />
            )}
          </div>
        </div>
        <div className="no-print">
          <BottomNav screen={screen} onGo={setScreen} />
        </div>
        {newSticker && newSticker.sticker ? (
          <StickerPopup
            sticker={newSticker.sticker}
            extra={newSticker.extra}
            onClose={dismissSticker}
          />
        ) : null}
        <InstallSheet
          open={install.open}
          ios={install.ios}
          mode={install.mode}
          onInstall={install.runInstall}
          onClose={install.closeSheet}
        />
      </main>
    </LangContext.Provider>
  );
}
