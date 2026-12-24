export const TRANSLATIONS = {
  hy: {
    legal: 'Նախազգուշացում. խաղին մասնակցելով՝ կարող եք կրել նյութական վնասներ։ Ոչ սթափ կամ հոգեճնշող վիճակում խաղալն անթույլատրելի է։ Քսանմեկ տարին չլրացած ֆիզիկական անձանց ինտերնետ շահումով խաղերին մասնակցելն արգելվում է։',
    gate_title: 'Մուտքը սահմանափակ է',
    gate_desc: 'Այս էջը բացվում է միայն վավեր տոկենային հղումով։',
    banner_top: '<b>4× SCATTER</b> ՀԱՂԹՈՒՄ Է ԲՈՆՈՒՍ',
    side_sub: 'Հավաքիր 4 Զևս · ստացիր +40%',
    spin: 'Պտտել',
    hint: 'Քեզ հասանելի է <b>1</b> անվճար պտույտ',
    win_title: 'Շնորհավորում ենք',
    win_sub: 'Քո բոնուսը պատրաստ է',
    prize_num: '+40%',
    prize_unit: 'ԲՈՆՈՒՍ',
    prize_plus: '+40% բոնուս առաջին դեպոզիտի համար',
    claim: 'Ստանալ բոնուսը',
    terms: 'Բոնուսների պայմանները՝ կայքում։',
    close: 'Փակել',
    title: 'Gates of Olympus · +40% Բոնուս'
  },
  ru: {
    legal: 'Предупреждение: участвуя в игре, вы можете понести материальные потери. Играть в нетрезвом или подавленном состоянии недопустимо. Лицам, не достигшим 21 года, участие в азартных интернет-играх запрещено.',
    gate_title: 'Доступ ограничен',
    gate_desc: 'Эта страница открывается только по действующей ссылке с токеном.',
    banner_top: '<b>4× SCATTER</b> ДАЁТ БОНУС',
    side_sub: 'Собери 4 Зевса · получи +40%',
    spin: 'Крутить',
    hint: 'Тебе доступен <b>1</b> бесплатный спин',
    win_title: 'Поздравляем!',
    win_sub: 'Твой бонус готов',
    prize_num: '+40%',
    prize_unit: 'БОНУС',
    prize_plus: '+40% бонус на первый депозит',
    claim: 'Забрать бонус',
    terms: 'Условия бонусов — на сайте.',
    close: 'Закрыть',
    title: 'Gates of Olympus · +40% Бонус'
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
    if (t('title')) document.title = t('title');
    try { sessionStorage.setItem('olympus_lang', lang); } catch {}
  }

  return { t, apply, getLang: () => lang };
}
