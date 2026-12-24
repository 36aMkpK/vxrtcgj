export const TRANSLATIONS = {
  hy: {
    legal: 'Նախազգուշացում. խաղին մասնակցելով՝ կարող եք կրել նյութական վնասներ։ Ոչ սթափ կամ հոգեճնշող վիճակում խաղալն անթույլատրելի է։ Քսանմեկ տարին չլրացած ֆիզիկական անձանց ինտերնետ շահումով խաղերին մասնակցելն արգելվում է։',
    gate_title: 'Մուտքը սահմանափակ է',
    gate_desc: 'Այս էջը բացվում է միայն վավեր տոկենային հղումով։',
    win_title: 'Շնորհավորում ենք',
    win_sub: 'Քո բոնուսը',
    prize_num: '+40%',
    prize_unit: 'բոնուս',
    prize_plus: '+40% բոնուս առաջին դեպոզիտի համար',
    claim: 'Ստանալ բոնուսը',
    steps: '<span><b>1</b>Գրանցում</span><span><b>2</b>Բոնուս</span><span><b>3</b>Խաղ</span>',
    terms: 'Բոնուսների պայմանները՝ կայքում։',
    close: 'Փակել',
    title: 'Gates of Olympus · Հավաքիր 3 Զևս',
    h1a: 'Հավաքի՛ր 3 Զևս',
    h1b: 'ու ստացի՛ր բոնուսը',
    marquee: 'Օլիմպոսի պտույտ',
    spin: 'Պտտել',
    hint: 'Քեզ հասանելի է <b>1</b> անվճար պտույտ'
  },
  ru: {
    legal: 'Предупреждение: участвуя в игре, вы можете понести материальные потери. Играть в нетрезвом или подавленном состоянии недопустимо. Лицам, не достигшим 21 года, участие в азартных интернет-играх запрещено.',
    gate_title: 'Доступ ограничен',
    gate_desc: 'Эта страница открывается только по действующей ссылке с токеном.',
    win_title: 'Поздравляем!',
    win_sub: 'Твой бонус',
    prize_num: '+40%',
    prize_unit: 'бонус',
    prize_plus: '+40% бонус на первый депозит',
    claim: 'Забрать бонус',
    steps: '<span><b>1</b>Регистрация</span><span><b>2</b>Бонус</span><span><b>3</b>Игра</span>',
    terms: 'Условия бонусов — на сайте.',
    close: 'Закрыть',
    title: 'Gates of Olympus · Собери 3 Зевса',
    h1a: 'Собери 3 Зевса',
    h1b: 'и забери бонус',
    marquee: 'Спин Олимпа',
    spin: 'Крутить',
    hint: 'Тебе доступен <b>1</b> бесплатный спин'
  }
};

export function createI18n(defaultLang = 'hy') {
  let lang = defaultLang === 'ru' ? 'ru' : 'hy';

  function t(key) {
    const dict = TRANSLATIONS[lang] || {};
    if (dict[key] != null) return dict[key];
    return (TRANSLATIONS.hy || {})[key] ?? '';
  }

  function apply(nextLang) {
    lang = nextLang === 'ru' ? 'ru' : 'hy';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('.lang button').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('on', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const pageTitle = t('title');
    if (pageTitle) document.title = pageTitle;
    try { sessionStorage.setItem('olympus_lang', lang); } catch {}
  }

  return { t, apply, getLang: () => lang };
}
