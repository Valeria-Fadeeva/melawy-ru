(() => {
  const THEME_KEY = 'melawy-theme';
  const LANG_KEY = 'melawy-lang';
  const root = document.documentElement;
  const themeBtns = document.querySelectorAll('.theme-switcher button');
  const langBtns = document.querySelectorAll('.lang-switcher button');
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const i18n = {
    ru: {
      nav_features: 'Архитектура',
      nav_editions: 'Редакции',
      nav_download: 'Скачать',
      nav_verify: 'Проверка PGP',
      hero_badge: 'Melawy Linux • Arch-Based Rolling Release',
      hero_lead: 'Дериватив Arch Linux по принципу «установил и работай». Оптимизированное ядро Xanmod с поддержкой Waydroid, модульный Dracut с UKIFY и Secure Boot, снапшоты Btrfs + Snapper и готовая среда для разработки и локальных нейросетей.',
      btn_download: 'Скачать LiveISO →',
      btn_support: 'Pro →',
      sec_features: 'Архитектура системы',
      feat1_title: 'Ядро и производительность',
      feat1_1: 'Сборка с LLVM ThinLTO, планировщиком sched_ext (SCX) и TCP BBRv3.',
      feat1_2: 'Встроенный модуль binder_linux для запуска Android-приложений через Waydroid.',
      feat1_3: 'Оптимизации под современное железо AMD (3D V-Cache, ROCm) и NVIDIA.',
      feat2_title: 'Загрузка и безопасность',
      feat2_1: 'Установщик Calamares с выбором загрузчика (rEFInd, systemd-boot, GRUB2).',
      feat2_2: 'Шифрование дисковых разделов LUKS2 (Argon2id) и подпись образов под Secure Boot.',
      feat2_3: 'Автоматические снапшоты файловой системы Btrfs через Snapper для мгновенного отката.',
      feat3_title: 'Чистая база Arch Linux',
      feat3_1: 'Собственные репозитории пакетов без навязанных утилит других дистрибутивов.',
      feat3_2: 'Единый визуальный стиль для rEFInd, Plymouth, SDDM и KDE Plasma.',
      feat3_3: 'Графический менеджер пакетов Pamac и автообновление зеркал через Rate-Mirrors.',
      sec_editions: 'Две редакции сборки',
      ed1_tag: 'Бесплатно • Для повседневных задач',
      ed1_desc: 'Лёгкая, полностью настроенная система для дома и офиса без лишних инструментов разработки.',
      ed1_1: 'KDE Plasma Wayland, PipeWire, Firefox, Telegram, LibreOffice.',
      ed1_2: 'Графика и медиа: GIMP, Inkscape, Krita, OBS Studio, VLC, MPV, Audacity.',
      ed1_3: 'Поддержка принтеров, Btrfs + Snapper, Pamac и апплет обновлений.',
      ed1_btn: 'Перейти к загрузке →',
      ed2_tag: 'Платно • Для разработки и локального ИИ',
      ed2_desc: 'Максимальная рабочая станция «из коробки» с поддержкой сохранения сессии LiveISO на раздел data_flash.',
      ed2_1: 'Языки и SDK: Rust, Python (uv, FastAPI), C/C++, Go, Kotlin, Flutter, Android SDK/NDK.',
      ed2_2: 'IDE и инструменты: Zed, VS Code, IntelliJ IDEA CE, Android Studio, Git, Docker, KVM/QEMU.',
      ed2_3: 'Окружение под локальные LLM, Waydroid, DBeaver, SQLiteBrowser и поддержка сканеров.',
      ed2_btn: 'Получить доступ →',
      sec_download: 'Системные требования и зеркала',
      req_min: 'Минимальные',
      req_rec: 'Рекомендуемые',
      req_opt: 'Оптимальные (Dev / AI)',
      req_sys: 'Система (Btrfs): 100 GB',
      req_swap0: 'Swap: 0 GB (без гибернации)',
      mirrors_title: 'Зеркала загрузки LiveISO (логин: liveuser, пароль: 123)',
      mirrors_sub: 'После загрузки обязательно проверьте контрольную сумму и PGP-подпись образа.',
      sec_verify: 'Верификация ISO и PGP-ключи',
      verify_desc: 'Все официальные образы Melawy Linux подписаны ключами автора (Valeria Fadeeva <valeria@fadeeva.me>). Для проверки выполните bash ./verify.sh в папке с образом после импорта ключей:',
      btn_copy: 'Копировать',
      sec_comm: 'Сообщество, обновления и автор',
      comm_text: 'Следите за выходом сборок Melawy Linux в Telegram-канале, задавайте вопросы в чате сообщества или загляните на страницу автора.',
      btn_author: 'Об авторе (fadeeva.me) →',
      footer_sub: 'Открытый дистрибутив на базе Arch Linux • Автор: Валерия Фадеева'
    },
    en: {
      nav_features: 'Architecture',
      nav_editions: 'Editions',
      nav_download: 'Download',
      nav_verify: 'PGP Verify',
      hero_badge: 'Melawy Linux • Arch-Based Rolling Release',
      hero_lead: 'An Arch Linux derivative built on the "install and work" principle. Optimized Xanmod kernel with Waydroid support, modular Dracut with UKIFY and Secure Boot, Btrfs + Snapper snapshots, and a ready-to-use environment for development and local AI.',
      btn_download: 'Download LiveISO →',
      btn_support: 'Pro →',
      sec_features: 'System Architecture',
      feat1_title: 'Kernel & Performance',
      feat1_1: 'Built with LLVM ThinLTO, sched_ext (SCX) scheduler, and TCP BBRv3 congestion control.',
      feat1_2: 'Built-in binder_linux module for running Android apps natively via Waydroid.',
      feat1_3: 'Tuned for modern AMD (3D V-Cache, ROCm) and NVIDIA hardware.',
      feat2_title: 'Boot & Security',
      feat2_1: 'Calamares installer with bootloader choice (rEFInd, systemd-boot, GRUB2).',
      feat2_2: 'LUKS2 disk partition encryption (Argon2id) and image signing for Secure Boot.',
      feat2_3: 'Automated Btrfs filesystem snapshots via Snapper for instant system rollback.',
      feat3_title: 'Pure Arch Linux Base',
      feat3_1: 'Dedicated package repositories without bloated third-party distro wrappers.',
      feat3_2: 'Unified visual theme across rEFInd, Plymouth, SDDM, and KDE Plasma.',
      feat3_3: 'Graphical Pamac package manager and automatic mirror ranking via Rate-Mirrors.',
      sec_editions: 'Two Build Editions',
      ed1_tag: 'Free • For Everyday Desktop Use',
      ed1_desc: 'A lightweight, pre-configured desktop system for home and office without heavy developer toolchains.',
      ed1_1: 'KDE Plasma Wayland, PipeWire, Firefox, Telegram, LibreOffice.',
      ed1_2: 'Graphics & media: GIMP, Inkscape, Krita, OBS Studio, VLC, MPV, Audacity.',
      ed1_3: 'Printer support, Btrfs + Snapper, Pamac, and a non-intrusive update applet.',
      ed1_btn: 'Go to Downloads →',
      ed2_tag: 'Paid • For Developers & Local AI',
      ed2_desc: 'Complete workstation out of the box with persistent LiveISO session support via the data_flash partition.',
      ed2_1: 'Languages & SDKs: Rust, Python (uv, FastAPI), C/C++, Go, Kotlin, Flutter, Android SDK/NDK.',
      ed2_2: 'IDEs & tools: Zed, VS Code, IntelliJ IDEA CE, Android Studio, Git, Docker, KVM/QEMU.',
      ed2_3: 'Local LLM environment, Waydroid, DBeaver, SQLiteBrowser, and scanner support.',
      ed2_btn: 'Get Access →',
      sec_download: 'System Requirements & Mirrors',
      req_min: 'Minimum',
      req_rec: 'Recommended',
      req_opt: 'Optimal (Dev / AI)',
      req_sys: 'System (Btrfs): 100 GB',
      req_swap0: 'Swap: 0 GB (no hibernation)',
      mirrors_title: 'LiveISO Download Mirrors (user: liveuser, password: 123)',
      mirrors_sub: 'Always verify the checksum and PGP signature after downloading.',
      sec_verify: 'ISO Verification & PGP Keys',
      verify_desc: 'All official Melawy Linux images are signed by the author (Valeria Fadeeva <valeria@fadeeva.me>). Import the keys below and run bash ./verify.sh in the ISO directory:',
      btn_copy: 'Copy',
      sec_comm: 'Community, Updates & Author',
      comm_text: 'Follow Melawy Linux releases on Telegram, join the community chat, or visit the author portfolio.',
      btn_author: 'About Author (fadeeva.me) →',
      footer_sub: 'Open-source Arch Linux derivative • Author: Valeria Fadeeva'
    }
  };

  function resolveTheme(mode) {
    if (mode === 'auto') {
      return mediaQuery.matches ? 'dark' : 'light';
    }
    return mode;
  }

  function applyTheme(mode) {
    root.setAttribute('data-theme', resolveTheme(mode));
    themeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeVal === mode);
    });
  }

  function applyLang(lang) {
    const dict = i18n[lang] || i18n.ru;
    root.setAttribute('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langVal === lang);
    });
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  const savedLang = localStorage.getItem(LANG_KEY) || 'ru';
  applyTheme(savedTheme);
  applyLang(savedLang);

  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.themeVal;
      localStorage.setItem(THEME_KEY, mode);
      applyTheme(mode);
    });
  });

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langVal;
      localStorage.setItem(LANG_KEY, lang);
      applyLang(lang);
    });
  });

  mediaQuery.addEventListener('change', () => {
    if ((localStorage.getItem(THEME_KEY) || 'dark') === 'auto') {
      applyTheme('auto');
    }
  });

  const copyBtn = document.getElementById('copyPgpBtn');
  const pgpCommands = document.getElementById('pgpCommands');
  if (copyBtn && pgpCommands) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pgpCommands.innerText.trim());
        const currentLang = localStorage.getItem(LANG_KEY) || 'ru';
        copyBtn.textContent = currentLang === 'en' ? 'Copied!' : 'Скопировано!';
        setTimeout(() => {
          copyBtn.textContent = i18n[currentLang].btn_copy;
        }, 1800);
      } catch (err) {
        console.error('Copy failed', err);
      }
    });
  }
})();
