export const TRANSLATIONS = {
  hy: {
    title: 'Բոնուս Բոքս · 1,000,000 դրամ Ամանորին',
    pill: 'Ամանորյա Հատուկ Ակցիա',
    headline: 'Բացիր բոնուս բոքսը և շահիր 1,000,000 դրամ ամանորին',
    subline: 'Ընտրիր 3 նվերի տուփերից մեկը և տես քո անակնկալը',
    festive_note: 'Շնորհավոր Ամանոր · 2027',
    box_aria: 'Բացել բոնուս բոքսը',
    box_1: 'Բոքս 1',
    box_2: 'Բոքս 2',
    box_3: 'Բոքս 3',
    cta_label: 'Ծանոթանալ մանրամասներին',
    win_badge: 'Շնորհավոր Ամանոր',
    win_title: 'Քո բոքսը բացվեց',
    prize_num: '1,000,000',
    prize_unit: 'ԴՐԱՄ · ԱՄԱՆՈՐԻՆ',
    win_desc: 'Սեղմիր՝ մանրամասներին ծանոթանալու համար։',
    terms: 'Մասնակցության մանրամասները՝ հաջորդ էջում։',
    close: 'Փակել',
    legal: 'Նախազգուշացում. խաղին մասնակցելով՝ կարող եք կրել նյութական վնասներ։ Ոչ սթափ կամ հոգեճնշող վիճակում խաղալն անթույլատրելի է։ Քսանմեկ տարին չլրացած ֆիզիկական անձանց ինտերնետ շահումով խաղերին մասնակցելն արգելվում է։'
  },
  ru: {
    title: 'Бонус Бокс · 1,000,000 драм к Новому году',
    pill: 'Новогодняя Специальная Акция',
    headline: 'Открой бонус-бокс и выиграй 1,000,000 драм к Новому году',
    subline: 'Выбери одну из 3 подарочных коробок и открой свой сюрприз',
    festive_note: 'С Новым годом · 2027',
    box_aria: 'Открыть бонус-бокс',
    box_1: 'Бокс 1',
    box_2: 'Бокс 2',
    box_3: 'Бокс 3',
    cta_label: 'Узнать подробности',
    win_badge: 'С Новым годом',
    win_title: 'Твой бокс открыт',
    prize_num: '1,000,000',
    prize_unit: 'ДРАМ · К НОВОМУ ГОДУ',
    win_desc: 'Нажми, чтобы ознакомиться с подробностями.',
    terms: 'Подробности участия — на следующей странице.',
    close: 'Закрыть',
    legal: 'Предупреждение: участвуя в игре, вы можете понести материальные потери. Играть в нетрезвом или подавленном состоянии недопустимо. Лицам, не достигшим 21 года, участие в азартных интернет-играх запрещено.'
  }
};

export function createI18n(defaultLang = 'hy') {
  let lang = defaultLang === 'ru' ? 'ru' : 'hy';

  function t(key) {
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.hy[key] || '';
  }

  function apply(nextLang) {
    lang = nextLang === 'ru' ? 'ru' : 'hy';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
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
    try { sessionStorage.setItem('nybox_lang', lang); } catch {}
  }

  return { t, apply, getLang: () => lang };
}
