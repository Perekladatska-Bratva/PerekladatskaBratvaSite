import { PROJECTS, MYSTERY_PROJECTS } from '../data/projects';
import { TEAM_MEMBERS, formatRole, type RoleKey } from '../data/team';
import { MOD_FAQ } from '../data/faq';
import { SUPPORT_METHODS } from '../data/support';
import { SUPPORTERS } from '../data/supporters';
import { ISSUE_TYPES } from '../data/report';

export type Lang = 'uk' | 'en';

export interface BiText {
  uk: string;
  en: string;
}

/**
 * Unified UI translation table.
 * Edit texts here without touching page logic or templates.
 */
export const UI_DICT: Record<string, BiText> = {
  'brand.first': { uk: 'Перекладацька', en: 'Perekladatska' },
  'brand.second': { uk: 'Братва', en: 'Bratva' },
  'brand.full': { uk: 'Перекладацька Братва', en: 'Perekladatska Bratva' },
  'brand.homeAria': { uk: 'Перекладацька Братва - Головна', en: 'Perekladatska Bratva - Home' },
  'brand.logoAlt': { uk: 'Логотип Перекладацької Братви', en: 'Perekladatska Bratva logo' },
  'a11y.skipLink': { uk: 'Перейти до основного вмісту', en: 'Skip to main content' },

  'nav.home': { uk: 'Головна', en: 'Home' },
  'nav.projects': { uk: 'Проєкти', en: 'Projects' },
  'nav.report': { uk: 'Помилки', en: 'Report' },
  'nav.reportFull': { uk: 'Повідомити про помилку', en: 'Report an issue' },
  'nav.team': { uk: 'Команда', en: 'Team' },
  'nav.support': { uk: 'Підтримати', en: 'Support' },
  'nav.ariaMain': { uk: 'Основна навігація', en: 'Main navigation' },
  'nav.ariaMobile': { uk: 'Мобільна навігація', en: 'Mobile navigation' },
  'nav.openMenu': { uk: 'Відкрити меню навігації', en: 'Open navigation menu' },
  'nav.closeMenu': { uk: 'Закрити меню навігації', en: 'Close navigation menu' },
  'nav.switchLang': { uk: 'Switch to English', en: 'Перемкнути на українську' },
  'nav.otherLangCode': { uk: 'EN', en: 'UA' },
  'nav.themeLight': { uk: 'Увімкнути світлу тему', en: 'Switch to light theme' },
  'nav.themeDark': { uk: 'Увімкнути темну тему', en: 'Switch to dark theme' },

  'meta.homeTitle': {
    uk: 'Перекладацька Братва | Українські Локалізації Відеоігор',
    en: 'Perekladatska Bratva | Ukrainian Video Game Localizations',
  },
  'meta.defaultDesc': {
    uk: 'Незалежне обʼєднання ентузіастів «Перекладацька Братва»: українські локалізації відеоігор.',
    en: 'Perekladatska Bratva: independent Ukrainian video game localization collective. Full text, Cyrillic fonts, UI textures and custom tools.',
  },
  'meta.projectsTitle': {
    uk: 'Проєкти | Перекладацька Братва',
    en: 'Projects | Perekladatska Bratva',
  },
  'meta.projectsDesc': {
    uk: 'Портфоліо завершених, активних та майбутніх українських локалізацій спілки «Перекладацька Братва».',
    en: 'Portfolio of completed, active and upcoming Ukrainian video game localizations by Perekladatska Bratva.',
  },
  'meta.teamTitle': {
    uk: 'Склад команди | Перекладацька Братва',
    en: 'Team | Perekladatska Bratva',
  },
  'meta.teamDesc': {
    uk: 'Учасники перекладацької спілки «Перекладацька Братва», їхні ролі, портфоліо та анкета для вступу до команди.',
    en: 'Meet the translators, editors, artists, programmers and testers of Perekladatska Bratva.',
  },
  'meta.supportTitle': {
    uk: 'Підтримка | Перекладацька Братва',
    en: 'Support | Perekladatska Bratva',
  },
  'meta.supportDesc': {
    uk: 'Як підтримати українську перекладацьку спілку «Перекладацька Братва» фінансово або участю в проєктах.',
    en: 'Support Perekladatska Bratva financially or join our Ukrainian game localization collective.',
  },
  'meta.reportTitle': {
    uk: 'Повідомити про помилку | Перекладацька Братва',
    en: 'Report an Issue | Perekladatska Bratva',
  },
  'meta.reportDesc': {
    uk: 'Форма зворотного звʼязку для повідомлень про одруки, текстури, технічні баги та пропозиції щодо перекладів.',
    en: 'Send typo reports, texture issues, technical bugs or localization suggestions directly to our team.',
  },

  'footer.about': {
    uk: 'Незалежна спілка ентузіастів, які у вільний час перекладають відеоігри українською мовою.',
    en: 'An independent collective translating video games into Ukrainian in our free time.',
  },
  'footer.colSections': { uk: 'Розділи', en: 'Sections' },
  'footer.colGames': { uk: 'Ігри', en: 'Games' },
  'footer.colCommunity': { uk: 'Спільнота', en: 'Community' },
  'footer.analyticsPrefix': {
    uk: 'Базова анонімна статистика відвідувань збирається через',
    en: 'Basic anonymous visit analytics is collected via',
  },
  'footer.analyticsSuffix': {
    uk: 'без cookies та персональних даних.',
    en: 'without cookies or personal data.',
  },
  'footer.motionOn': { uk: 'Анімації: Увімк.', en: 'Animations: On' },
  'footer.motionOff': { uk: 'Анімації: Вимк.', en: 'Animations: Off' },
  'footer.motionAriaOn': { uk: 'Вимкнути анімації (зменшити рух)', en: 'Disable animations (reduce motion)' },
  'footer.motionAriaOff': { uk: 'Увімкнути анімації', en: 'Enable animations' },

  'status.completed': { uk: 'Завершено', en: 'Completed' },
  'status.in-progress': { uk: 'У розробці', en: 'In progress' },
  'status.upcoming': { uk: 'У планах', en: 'Planned' },

  'home.kicker': { uk: 'Незалежна перекладацька спілка', en: 'Independent localization collective' },
  'home.h1': { uk: 'Українські локалізації відеоігор', en: 'Ukrainian video game localizations' },
  'home.lead': {
    uk: 'Українська перекладацька банда, яка вчить улюблені ігри говорити живою українською.',
    en: 'A fan-driven Ukrainian localization crew teaching our favorite games to speak natural Ukrainian.',
  },
  'home.ctaPrimary': { uk: 'Обрати гру', en: 'Browse games' },
  'home.ctaSecondary': { uk: 'Підтримати спілку', en: 'Partner with us' },
  'home.statCompleted': { uk: 'Завершений реліз', en: 'Completed release' },
  'home.statActive': { uk: 'Ігор у розробці', en: 'In development' },
  'home.statUpcoming': { uk: 'Проєктів у планах', en: 'Upcoming titles' },
  'home.projectsTitle': { uk: 'Наші локалізації', en: 'Our localizations' },
  'home.projectsSubtitle': {
    uk: 'Готові українізатори для завантаження та ігри, над якими команда працює просто зараз.',
    en: 'Completed Ukrainian releases ready to play and games we are working on right now.',
  },
  'home.allProjects': { uk: 'Усі проєкти', en: 'All projects' },
  'home.readinessLabel': { uk: 'Готовність перекладу', en: 'Translation completion' },
  'home.progressLabel': { uk: 'Прогрес перекладу', en: 'Translation progress' },
  'home.downloadCta': { uk: 'Завантажити українізатор', en: 'Download localization' },
  'home.openProjectCta': { uk: 'Відкрити сторінку проєкту', en: 'Open project page' },
  'home.newsTitle': { uk: 'Останні оновлення', en: 'Latest updates' },
  'home.newsSubtitle': {
    uk: 'Оновлення та анонси з нашого Telegram-каналу.',
    en: 'Updates and announcements from our Telegram channel.',
  },
  'home.newsMore': { uk: 'Уся стрічка в Telegram', en: 'Full feed on Telegram' },
  'home.partnerKicker': { uk: 'Для розробників та видавців', en: 'For developers & publishers' },
  'home.partnerTitle': {
    uk: 'Шукаєте українську локалізацію для своєї гри?',
    en: 'Looking for Ukrainian localization for your game?',
  },
  'home.partnerDesc': {
    uk: 'Ми відкриті до співпраці з інді-розробниками та видавцями для створення офіційних українських локалізацій.',
    en: 'We are open to partnering with indie developers and publishers to bring official Ukrainian localizations to Steam and other platforms: full text translation, editorial QA, Cyrillic typography, texture redrawing and technical integration.',
  },
  'home.partnerEmailCta': { uk: 'Написати на пошту', en: 'Contact us by email' },
  'home.partnerProjectsCta': { uk: 'Переглянути портфоліо', en: 'View our portfolio' },
  'home.faqTitle': { uk: 'Часті питання', en: 'Frequently asked questions' },
  'home.faqSubtitle': {
    uk: 'Відповіді щодо запуску українізаторів у Steam, Epic Games, на Linux та Steam Deck.',
    en: 'Common questions about our Ukrainian localizations, platform support, and bug reports.',
  },
  'home.faqReportLink': { uk: 'Повідомити про помилку', en: 'Report an issue' },
  'home.supportTitle': { uk: 'Усі наші переклади безкоштовні', en: 'All our localizations are free' },
  'home.supportDesc': {
    uk: 'Ви можете підтримати спілку донатом або долучитися до команди як перекладач, редактор, художник або програміст.',
    en: 'You can support the collective with a donation or join our team as a translator, editor, artist or programmer.',
  },
  'home.supportCta': { uk: 'Підтримати спілку', en: 'Support the collective' },
  'home.joinCta': { uk: 'Долучитися до команди', en: 'Join the team' },
  'home.thanksTitle': { uk: 'Подяки спільноті', en: 'Community thanks' },
  'home.thanksSubtitle': {
    uk: 'Люди та проєкти, які підтримали нас фінансово або допомогли з розробкою. Наведіть курсор або натисніть паузу, щоб зупинити прокрутку.',
    en: 'People and projects who supported us financially or contributed to our work. Hover or press pause to stop scrolling.',
  },
  'home.thanksFinancial': { uk: 'Фінансова підтримка', en: 'Financial supporters' },
  'home.thanksContribution': { uk: 'Внесок та допомога проєктам', en: 'Contributors & helpers' },
  'home.marqueePause': { uk: 'Пауза', en: 'Pause' },
  'home.marqueePlay': { uk: 'Продовжити', en: 'Resume' },
  'home.marqueePauseAria': { uk: 'Призупинити прокрутку подяк', en: 'Pause supporters marquee' },
  'home.marqueePlayAria': { uk: 'Відновити прокрутку подяк', en: 'Resume supporters marquee' },

  'projects.title': { uk: 'Проєкти', en: 'Projects' },
  'projects.subtitle': {
    uk: 'Оберіть гру, щоб переглянути скриншоти локалізації, поступ перекладу, інструкцію встановлення та команду проєкту.',
    en: 'Select a game to view localization screenshots, translation progress, installation guides and project credits.',
  },
  'projects.filterAll': { uk: 'Усі', en: 'All' },
  'projects.filterCompleted': { uk: 'Завершені', en: 'Completed' },
  'projects.filterActive': { uk: 'У розробці', en: 'In progress' },
  'projects.filterUpcoming': { uk: 'У планах', en: 'Planned' },
  'projects.openCard': { uk: 'Відкрити проєкт', en: 'Open project' },
  'projects.followTg': { uk: 'Слідкувати в Telegram', en: 'Follow on Telegram' },

  'detail.back': { uk: 'Усі проєкти', en: 'All projects' },
  'detail.titleSuffix': { uk: 'українською', en: 'in Ukrainian' },
  'detail.seoTitleSuffix': {
    uk: 'українізатор - переклад українською',
    en: 'Ukrainian localization',
  },
  'detail.developer': { uk: 'Розробник', en: 'Developer' },
  'detail.publisher': { uk: 'Видавець', en: 'Publisher' },
  'detail.releaseYear': { uk: 'Рік виходу гри', en: 'Game release year' },
  'detail.translationType': { uk: 'Тип перекладу', en: 'Localization type' },
  'detail.translationTypeFan': { uk: 'Фанатський', en: 'Fan-made' },
  'detail.translationTypeOfficial': { uk: 'Офіційний', en: 'Official' },
  'detail.translationBadgeFan': { uk: 'Фанатський переклад', en: 'Fan-made localization' },
  'detail.translationBadgeOfficial': { uk: 'Офіційний переклад', en: 'Official localization' },
  'detail.startDate': { uk: 'Старт локалізації', en: 'Localization started' },
  'detail.releaseDate': { uk: 'Дата релізу локалізації', en: 'Localization released' },
  'detail.genre': { uk: 'Жанр', en: 'Genre' },
  'detail.platforms': { uk: 'Платформи', en: 'Platforms' },
  'detail.downloadBtn': { uk: 'Завантажити українізатор', en: 'Download localization' },
  'detail.reportBtn': { uk: 'Повідомити про помилку', en: 'Report an issue' },
  'detail.tgNewsBtn': { uk: 'Новини в Telegram', en: 'Updates on Telegram' },
  'detail.watchVideo': { uk: 'Дивитися відео', en: 'Watch video' },
  'detail.closeBtn': { uk: 'Закрити', en: 'Close' },
  'detail.prevShotAria': { uk: 'Попередній скриншот', en: 'Previous screenshot' },
  'detail.nextShotAria': { uk: 'Наступний скриншот', en: 'Next screenshot' },
  'detail.progressTitle': { uk: 'Прогрес перекладу', en: 'Localization progress' },
  'detail.updated': { uk: 'Оновлено', en: 'Updated' },
  'detail.sourceCrowdin': { uk: 'Crowdin API', en: 'Crowdin API' },
  'detail.sourceManual': { uk: 'ручні дані', en: 'manual data' },
  'detail.barTranslation': { uk: 'Переклад тексту', en: 'Text translation' },
  'detail.barApproval': { uk: 'Затвердження та редактура', en: 'Editing & approval' },
  'detail.barFonts': { uk: 'Шрифти', en: 'Cyrillic fonts' },
  'detail.barTextures': { uk: 'Текстури', en: 'UI textures' },
  'detail.installTitle': { uk: 'Встановлення українізатора', en: 'Installation guides' },
  'detail.installSubtitle': {
    uk: 'Оберіть вашу платформу та ігровий майданчик, щоб переглянути покрокову інструкцію.',
    en: 'Select your platform and storefront to view step-by-step installation instructions.',
  },
  'detail.teamTitle': { uk: 'Команда проєкту', en: 'Project team' },
  'detail.teamSubtitlePrefix': { uk: 'Учасники, які працюють над локалізацією', en: 'Contributor roles for' },
  'detail.newsTitle': { uk: 'Новини проєкту', en: 'Project updates' },
  'detail.newsSubtitlePrefix': {
    uk: 'Оновлення та новини локалізації',
    en: 'Localization updates for',
  },
  'detail.newsSubtitleSuffix': {
    uk: 'із нашого Telegram-каналу.',
    en: 'from our Telegram channel.',
  },
  'detail.newsMore': { uk: 'Усі новини в Telegram', en: 'All updates on Telegram' },

  'team.title': { uk: 'Склад команди', en: 'Our team' },
  'team.subtitle': {
    uk: 'Ентузіасти, які у вільний час перекладають ігри українською. Натисніть на учасника, щоб переглянути детальний профіль, проєкти та посилання.',
    en: 'Enthusiasts translating video games into Ukrainian in their free time. Click any member to view their profile, projects and links.',
  },
  'team.projectsCount': { uk: 'Проєктів', en: 'Projects' },
  'team.joinedPrefix': { uk: 'У спілці з', en: 'Joined' },
  'team.profileLink': { uk: 'Профіль', en: 'Profile' },
  'team.joinTitle': { uk: 'Хочеш перекладати ігри разом із нами?', en: 'Want to localize games with us?' },
  'team.joinDesc': {
    uk: 'Шукаємо перекладачів, редакторів, художників текстур та тестувальників. Заповни загальну анкету для вступу в команду та обери свій напрям.',
    en: 'We welcome translators, editors, texture artists, programmers and testers. Fill out our application form and pick your role.',
  },
  'team.joinBtn': { uk: 'Заповнити анкету', en: 'Apply to join' },
  'team.back': { uk: 'Уся команда', en: 'Full team' },
  'team.allRolesPrefix': { uk: 'Напрями в проєктах', en: 'Roles across projects' },
  'team.aboutHeading': { uk: 'Про себе', en: 'About' },
  'team.skillsHeading': { uk: 'Спеціалізація та інструменти', en: 'Focus & tools' },
  'team.linksHeading': { uk: 'Посилання та портфоліо', en: 'Links & portfolio' },
  'team.projectsHeading': { uk: 'Участь у проєктах', en: 'Projects contributed to' },
  'team.projectsSubPrefix': {
    uk: 'Ігри спілки, над локалізацією яких працює',
    en: 'Localizations featuring',
  },
  'team.rolesLabel': { uk: 'Ролі', en: 'Roles' },

  'support.title': { uk: 'Підтримати спілку', en: 'Support the collective' },
  'support.subtitle': {
    uk: 'Усі локалізації «Перекладацької Братви» створюються ентузіастами у вільний час та поширюються безкоштовно. Нижче зібрано способи підтримати нашу роботу.',
    en: 'All localizations by Perekladatska Bratva are made by volunteers and distributed for free. Here is how you can support our work.',
  },
  'support.plannedBadge': { uk: 'Невдовзі', en: 'Coming soon' },
  'support.helpTitle': { uk: 'Допомога без донату', en: 'Non-financial support' },
  'support.helpDesc': {
    uk: 'Допомогти проєктам можна не лише донатом:',
    en: 'Community involvement helps us just as much:',
  },
  'support.helpItem1': {
    uk: 'Повідомляйте про одруківки та технічні помилки через форму на сайті.',
    en: 'Report typos and technical bugs through our on-site report form.',
  },
  'support.helpItem2': {
    uk: 'Поширюйте наші релізи серед друзів та в ігрових спільнотах.',
    en: 'Share our releases with friends and gaming communities.',
  },
  'support.helpItem3': {
    uk: 'Приєднуйтеся до команди перекладачів, редакторів, художників, програмістів чи тестувальників.',
    en: 'Join our team as a translator, editor, artist, programmer or tester.',
  },
  'support.fillForm': { uk: 'Заповнити анкету', en: 'Apply to join' },
  'support.reportBug': { uk: 'Повідомити про помилку', en: 'Report an issue' },

  'report.title': { uk: 'Повідомити про помилку', en: 'Report an issue' },
  'report.subtitle': {
    uk: 'Знайшли одрук, неперекладений рядок, помилку на текстурі чи маєте кращий варіант перекладу? Надішліть звіт напряму команді.',
    en: 'Found a typo, untranslated line, texture glitch or have a better wording suggestion? Send a report directly to our team.',
  },
  'report.sentBanner': {
    uk: 'Звіт успішно надіслано на пошту команди. Дякуємо за допомогу з покращенням перекладу!',
    en: 'Your report has been sent to the team. Thank you for helping us improve the localization!',
  },
  'report.labelGame': { uk: 'Гра *', en: 'Game *' },
  'report.chooseGame': { uk: 'Оберіть гру...', en: 'Select a game...' },
  'report.otherGame': { uk: 'Інша гра / сайт', en: 'Other game / website' },
  'report.labelVersion': { uk: 'Версія перекладу *', en: 'Localization version *' },
  'report.phVersion': {
    uk: 'Напр.: Steam Workshop, LBK або v1.0.2',
    en: 'e.g. Steam Workshop, LBK or v1.0.2',
  },
  'report.labelType': { uk: 'Тип помилки *', en: 'Issue type *' },
  'report.chooseType': { uk: 'Оберіть категорію...', en: 'Select a category...' },
  'report.labelCustomType': { uk: 'Вкажіть ваш тип помилки *', en: 'Specify your issue type *' },
  'report.phCustomType': {
    uk: 'Наприклад: озвучка, досягнення Steam, форматування...',
    en: 'e.g. voice lines, Steam achievements, formatting...',
  },
  'report.labelDesc': { uk: 'Опис помилки або пропозиція *', en: 'Description or suggestion *' },
  'report.phDesc': {
    uk: 'Опишіть, де саме трапилася помилка (локація, діалог, кнопка меню) та як її краще виправити на вашу думку.',
    en: 'Describe where the issue occurred (location, dialogue, menu button) and how you think it should be fixed.',
  },
  'report.labelFile': { uk: 'Скриншот помилки (до 5 МБ)', en: 'Screenshot (up to 5 MB)' },
  'report.dropTitle': {
    uk: 'Перетягніть зображення сюди або оберіть файл',
    en: 'Drag and drop an image here or choose a file',
  },
  'report.dropBtn': { uk: 'Обрати файл', en: 'Choose file' },
  'report.dropHint': { uk: 'PNG, JPG, WebP або GIF до 5 МБ', en: 'PNG, JPG, WebP or GIF up to 5 MB' },
  'report.dropClear': { uk: 'Прибрати файл', en: 'Remove file' },
  'report.labelContact': { uk: 'Ваш контакт (необовʼязково)', en: 'Your contact (optional)' },
  'report.phContact': {
    uk: 'Email або @telegram, якщо потрібна відповідь',
    en: 'Email or @telegram if you want a reply',
  },
  'report.hintContact': {
    uk: 'Використовуємо лише для уточнення деталей.',
    en: 'Used only if we need clarification.',
  },
  'report.submitBtn': { uk: 'Надіслати звіт', en: 'Send report' },
  'report.submittingBtn': { uk: 'Надсилаємо...', en: 'Sending...' },
  'report.submittingStatus': {
    uk: 'Надсилаємо звіт на пошту команди...',
    en: 'Sending your report to the team...',
  },
  'report.asideTitle': { uk: 'Як швидше допомогти команді', en: 'How to help us fix it faster' },
  'report.asideItem1': {
    uk: 'Додайте скриншот місця з помилкою, щоб редактор одразу знайшов точний рядок у файлах гри.',
    en: 'Attach a screenshot so our editors can locate the exact string right away.',
  },
  'report.asideItem2': {
    uk: 'Вкажіть майданчик встановлення (Steam Workshop, LBK Launcher, GitHub, тощо).',
    en: 'Mention your platform (Steam Workshop, LBK Launcher, GitHub, etc.).',
  },
  'report.asideItem3': {
    uk: 'Якщо це пропозиція на заміну, напишіть поточний варіант і ваш запропонований.',
    en: 'For wording suggestions, include both the current text and your proposed version.',
  },
  'report.asideEmailLabel': { uk: 'Пошта для звітів', en: 'Direct email' },
  'report.errGame': { uk: 'Оберіть гру зі списку.', en: 'Please select a game.' },
  'report.errVersion': {
    uk: 'Вкажіть версію перекладу або майданчик.',
    en: 'Please enter the localization version or storefront.',
  },
  'report.errType': { uk: 'Оберіть тип помилки.', en: 'Please select an issue type.' },
  'report.errCustomType': {
    uk: 'Уточніть ваш тип помилки.',
    en: 'Please specify your custom issue type.',
  },
  'report.errDesc': {
    uk: 'Опишіть помилку детальніше (мінімум 8 символів).',
    en: 'Please describe the issue in more detail (at least 8 characters).',
  },
  'report.errFileSize': {
    uk: 'Файл завеликий: максимальний розмір 5 МБ.',
    en: 'File is too large: maximum size is 5 MB.',
  },
  'report.errFileType': {
    uk: 'Непідтримуваний формат: оберіть PNG, JPG, WebP або GIF.',
    en: 'Unsupported format: choose PNG, JPG, WebP or GIF.',
  },
  'report.errSummary': { uk: 'Перевірте заповнення полів', en: 'Please check the highlighted fields' },
  'report.privacyPrefix': {
    uk: 'Надсилаючи форму, ви погоджуєтеся з нашою',
    en: 'By submitting this form, you agree to our',
  },
  'report.privacyLink': {
    uk: 'Політикою конфіденційності',
    en: 'Privacy Policy',
  },

  'footer.privacy': { uk: 'Конфіденційність', en: 'Privacy' },
  'footer.terms': { uk: 'Умови використання', en: 'Terms' },

  'meta.privacyTitle': {
    uk: 'Політика конфіденційності | Перекладацька Братва',
    en: 'Privacy Policy | Perekladatska Bratva',
  },
  'meta.privacyDesc': {
    uk: 'Як сайт «Перекладацької Братви» обробляє базову аналітику, локальні налаштування браузера та звіти про помилки.',
    en: 'How the Perekladatska Bratva website handles basic analytics, browser preferences, and bug reports.',
  },
  'meta.termsTitle': {
    uk: 'Умови використання | Перекладацька Братва',
    en: 'Terms of Use | Perekladatska Bratva',
  },
  'meta.termsDesc': {
    uk: 'Правова інформація, дисклеймер щодо прав на ігри, правила поширення фанатських локалізацій та умови підтримки спілки.',
    en: 'Legal notice, game IP disclaimer, fan localization distribution terms, and voluntary support policy.',
  },

  'privacy.title': { uk: 'Політика конфіденційності', en: 'Privacy Policy' },
  'privacy.subtitle': {
    uk: 'Коротко й без зайвих канцеляризмів про те, які дані використовує цей сайт і навіщо.',
    en: 'A plain-language summary of what data this website uses and why.',
  },
  'privacy.updated': {
    uk: 'Останнє оновлення: 19 грудня 2026 року',
    en: 'Last updated: December 19, 2026',
  },
  'privacy.s1Title': { uk: '1. Хто ми', en: '1. Who we are' },
  'privacy.s1Body': {
    uk: '«Перекладацька Братва» (Perekladatska Bratva) - незалежна некомерційна спілка ентузіастів, яка створює українські локалізації відеоігор. Цей сайт є статичним і не має реєстрації, облікових записів чи рекламних трекерів.',
    en: 'Perekladatska Bratva is an independent, non-commercial collective of enthusiasts creating Ukrainian video game localizations. This website is static and has no user accounts, logins, or ad trackers.',
  },
  'privacy.s2Title': { uk: '2. Базова аналітика відвідувань', en: '2. Basic visit analytics' },
  'privacy.s2Body': {
    uk: 'Для розуміння загальної відвідуваності (кількість переглядів сторінок, тип пристрою, країна без точної геолокації) ми використовуємо Umami Cloud. Сервіс працює без рекламних cookie, не зберігає особистих даних, не відстежує вас між різними сайтами та поважає налаштування Do Not Track у браузері.',
    en: 'To understand overall traffic (page views, device type, country without precise location), we use Umami Cloud. It runs without tracking cookies, collects no personal data, does not track you across sites, and respects the browser Do Not Track setting.',
  },
  'privacy.s3Title': {
    uk: '3. Локальні налаштування браузера (localStorage і cookie)',
    en: '3. Local browser preferences (localStorage & cookie)',
  },
  'privacy.s3Body': {
    uk: 'Щоб сайт запамʼятовував ваші налаштування, у вашому браузері локально зберігаються лише технічні значення:',
    en: 'To remember your interface preferences, only strictly functional values are stored locally in your browser:',
  },
  'privacy.s3Item1': {
    uk: 'pb-theme (localStorage) - обрана світла або темна тема;',
    en: 'pb-theme (localStorage) - your selected light or dark theme;',
  },
  'privacy.s3Item2': {
    uk: 'pb-lang (localStorage) та pb_lang (функціональний cookie) - обрана мова інтерфейсу (українська або англійська);',
    en: 'pb-lang (localStorage) and pb_lang (functional cookie) - your selected interface language (Ukrainian or English);',
  },
  'privacy.s3Item3': {
    uk: 'pb-reduced-motion (localStorage) - перемикач зменшення анімацій.',
    en: 'pb-reduced-motion (localStorage) - your reduced motion preference.',
  },
  'privacy.s4Title': { uk: '4. Форма повідомлення про помилки', en: '4. Bug report form' },
  'privacy.s4Body': {
    uk: 'Коли ви надсилаєте звіт на сторінці «Помилки», введені дані (гра, версія, опис, опціональний скриншот і контакт для звʼязку) передаються через сервіс FormSubmit.co на нашу пошту perekladatskabratva@gmail.com. Ми використовуємо ці дані виключно для виправлення помилок у перекладі та, за потреби, уточнення деталей. Ми не передаємо їх стороннім особам і не використовуємо для розсилок.',
    en: 'When you submit a report on the Report page, the fields you enter (game, version, description, optional screenshot, and optional contact) are forwarded via FormSubmit.co to perekladatskabratva@gmail.com. We use this information solely to fix localization issues and follow up if needed. We never sell, share, or use it for marketing.',
  },
  'privacy.s5Title': { uk: '5. Сторонні сервіси та зовнішні посилання', en: '5. Third-party services & external links' },
  'privacy.s5Body': {
    uk: 'Сайт розміщено на GitHub Pages і завантажує шрифти з Google Fonts. На сторінках ігор відеопрогравач YouTube завантажується лише після вашого кліку по превʼю. Переходи на зовнішні майданчики (Telegram, YouTube, GitHub, Steam, Donatello, Monobank, Google Forms, LBK Launcher) регулюються політиками конфіденційності відповідних сервісів.',
    en: 'This site is hosted on GitHub Pages and loads typefaces from Google Fonts. On project pages, the YouTube embed loads only after you click the video preview. External links (Telegram, YouTube, GitHub, Steam, Donatello, Monobank, Google Forms, LBK Launcher) are governed by their respective privacy policies.',
  },
  'privacy.s6Title': { uk: '6. Ваші права та контакти', en: '6. Your rights & contact' },
  'privacy.s6Body': {
    uk: 'Якщо ви хочете видалити надісланий звіт про помилку, змінити або прибрати своє імʼя/нікнейм із блоку подяк на сайті чи маєте будь-які запитання щодо приватності, напишіть нам на пошту:',
    en: 'If you would like to delete a submitted bug report, update or remove your name/nickname from the supporters section, or ask any privacy question, contact us at:',
  },
  'privacy.crossLink': { uk: 'Переглянути Умови використання', en: 'Read Terms of Use' },

  'terms.title': { uk: 'Умови використання', en: 'Terms of Use' },
  'terms.subtitle': {
    uk: 'Правова інформація про фанатські локалізації, авторські права на ігри та добровільну підтримку спілки.',
    en: 'Legal notice covering fan localizations, game copyrights, and voluntary community support.',
  },
  'terms.updated': {
    uk: 'Останнє оновлення: 19 грудня 2026 року',
    en: 'Last updated: December 19, 2026',
  },
  'terms.s1Title': { uk: '1. Неофіційні фанатські локалізації та права на ігри', en: '1. Unofficial fan localizations & game IP' },
  'terms.s1Body': {
    uk: '«Перекладацька Братва» є незалежною фанатською спілкою і не повʼязана з розробниками чи видавцями ігор, якщо на сторінці конкретного проєкту прямо не зазначено офіційну співпрацю. Усі назви ігор, логотипи, персонажі, зображення та торговельні марки належать їхнім законним правовласникам (зокрема Bytten Studio, Raw Fury, ATLUS, SEGA та іншим).',
    en: 'Perekladatska Bratva is an independent fan collective and is not affiliated with game developers or publishers unless official collaboration is explicitly stated on a project page. All game titles, logos, characters, artwork, and trademarks belong to their respective copyright holders (including Bytten Studio, Raw Fury, ATLUS, SEGA, and others).',
  },
  'terms.s2Title': { uk: '2. Підтримка ліцензійних ігор (без піратства)', en: '2. Legitimate copies only (no piracy)' },
  'terms.s2Body': {
    uk: 'Наші українізатори містять лише файли перекладу, шрифтів і локалізованих текстур. Вони не містять самих ігор і не поширюють захищений авторським правом ігровий контент. Для використання локалізації потрібна легально придбана копія гри.',
    en: 'Our localizations contain only translation files, fonts, and localized textures. They do not include game files or distribute copyrighted game binaries. A legally owned copy of the game is required to use any localization.',
  },
  'terms.s3Title': { uk: '3. Поширення «як є» (As Is)', en: '3. Provided "As Is"' },
  'terms.s3Body': {
    uk: 'Усі локалізації спілки поширюються безкоштовно та надаються за принципом «як є», без будь-яких гарантій. Хоча ми ретельно тестуємо релізи на сумісність зі збереженнями та досягненнями, перед встановленням модифікацій рекомендуємо робити резервну копію збережень гри.',
    en: 'All localizations are distributed for free and provided "as is", without warranty of any kind. While we test releases carefully for compatibility with saves and achievements, we recommend backing up your game saves before installing any mod.',
  },
  'terms.s4Title': { uk: '4. Добровільна підтримка (донати)', en: '4. Voluntary support (donations)' },
  'terms.s4Body': {
    uk: 'Перекази через Donatello або Monobank є виключно добровільною підтримкою команди на технічні витрати та купівлю ігор для тестування. Донат не є оплатою товару, ліцензії чи передзамовленням і не гарантує конкретних термінів виходу перекладів.',
    en: 'Contributions via Donatello or Monobank are strictly voluntary support for technical expenses and purchasing games for testing. Donations are not payment for a product, license, or pre-order, and do not guarantee specific release dates.',
  },
  'terms.s5Title': { uk: '5. Використання матеріалів перекладу', en: '5. Use of localization assets' },
  'terms.s5Body': {
    uk: 'Ви можете вільно ділитися посиланнями на наші релізи, записувати відео чи стріми з нашими українізаторами. Просимо не перезаливати файли перекладу на сторонні ресурси без зазначення авторства «Перекладацької Братви» та посилання на офіційну сторінку релізу, а також не використовувати наші переклади у комерційних цілях без узгодження з командою.',
    en: 'You are welcome to share links to our releases and record videos or streams using our localizations. Please do not re-upload localization files to third-party sites without crediting Perekladatska Bratva and linking to the official release page, and do not use our work commercially without our permission.',
  },
  'terms.s6Title': { uk: '6. Звернення правовласників і контакти', en: '6. Rights holder requests & contact' },
  'terms.s6Body': {
    uk: 'Якщо ви є правовласником і маєте зауваження щодо матеріалів на сайті або хочете обговорити офіційну локалізацію, звʼяжіться з нами напряму:',
    en: 'If you are a rights holder with a concern about any material on this site or would like to discuss official localization, please contact us directly:',
  },
  'terms.crossLink': { uk: 'Переглянути Політику конфіденційності', en: 'Read Privacy Policy' },

  'meta.notFoundTitle': {
    uk: '404 - Сторінку не знайдено | Перекладацька Братва',
    en: '404 - Page Not Found | Perekladatska Bratva',
  },
  'meta.notFoundDesc': {
    uk: 'Запитувану сторінку не знайдено на сайті «Перекладацької Братви».',
    en: 'The requested page was not found on the Perekladatska Bratva website.',
  },
  'notFound.kicker': { uk: 'Помилка 404', en: 'Error 404' },
  'notFound.title': { uk: 'Сторінку не знайдено', en: 'Page not found' },
  'notFound.desc': {
    uk: 'Можливо, адреса змінилася або в посиланні є одрук. Поверніться на головну або відкрийте список наших локалізацій.',
    en: 'The address may have changed or the link contains a typo. Return to the home page or open the list of our localizations.',
  },
  'notFound.homeBtn': { uk: 'На головну', en: 'Back to home' },
  'notFound.projectsBtn': { uk: 'Усі проєкти', en: 'All projects' },
  'notFound.reportHint': {
    uk: 'Потрапили сюди за посиланням із нашого сайту?',
    en: 'Got here from a link on our site?',
  },
  'notFound.reportLink': { uk: 'Повідомити про помилку', en: 'Report an issue' },
};

const ROLE_LABELS_EN: Record<RoleKey, string> = {
  lead: 'Project Lead',
  dev: 'Programmer',
  art: 'Artist',
  translator: 'Translator',
  editor: 'Editor',
  tester: 'Tester',
  'former-translator': 'Former Translator',
};

const PROJECT_EN: Record<
  string,
  {
    genre: string;
    shortDescription: string;
    description: string;
    videoTitle?: string;
    linkLabels?: Record<string, string>;
    installGuides?: Record<string, { platform?: string; store: string; actionLabel?: string; steps: string[]; note?: string }>;
  }
> = {
  'cassette-beasts': {
    genre: 'RPG, Adventure, Creature Collector',
    shortDescription:
      'An open-world adventure RPG where you record monsters onto cassette tapes, transform into them in turn-based battles and fuse any two forms together.',
    description:
      'Stranded on the remote island of New Wirral, you record monsters onto retro cassette tapes, transform into them in turn-based battles, fuse any two forms together, and explore the island with your companions. Our Ukrainian localization covers over 11,300 lines of text including the Pier of the Unknown DLC and Steam achievements.',
    videoTitle: 'Ukrainian localization showcase for Cassette Beasts',
    linkLabels: {
      'Репозиторій GitHub': 'GitHub Repository',
    },
    installGuides: {
      'pc-steam-workshop': {
        platform: 'PC',
        store: 'Steam Workshop',
        actionLabel: 'Open in Steam Workshop',
        steps: [
          'Open the Ukrainian localization page in Steam Workshop and click Subscribe.',
          'Wait for Steam to automatically download the mod.',
          'Launch the game using "Play Cassette Beasts With Mods" and select Ukrainian in settings.',
        ],
        note: 'If both the Steam Workshop version and a manual GitHub release are installed, the GitHub version takes priority.',
      },
      'pc-lbk-launcher': {
        platform: 'PC',
        store: 'LBK Launcher',
        actionLabel: 'Open in LBK Launcher',
        steps: [
          'Open the localization page in LBK Launcher.',
          'Click Install and select your Cassette Beasts installation folder.',
          'Launch the game with mod support enabled and switch the language to Ukrainian.',
        ],
      },
      'pc-steam-manual': {
        platform: 'PC',
        store: 'Steam (manual)',
        actionLabel: 'Download from GitHub Releases',
        steps: [
          'Download the latest mod archive from GitHub Releases.',
          'In Steam, right-click Cassette Beasts -> Manage -> Browse local files.',
          'Create a "mods" folder in the game root directory if it does not exist.',
          'Extract the "ukranian_mod_vXX.XX.XX.pck" file into the "mods" folder.',
          'Launch the game via "Play Cassette Beasts With Mods".',
        ],
      },
      'pc-epic': {
        platform: 'PC',
        store: 'Epic Games',
        actionLabel: 'Download from GitHub Releases',
        steps: [
          'Download the latest mod archive from GitHub Releases.',
          'Open your Cassette Beasts folder and create a "mods" folder inside it.',
          'Extract "ukranian_mod_vXX.XX.XX.pck" into the "mods" folder.',
          'In Epic Games Launcher, click the three dots next to the game -> Manage.',
          'Enable Additional Command Line Arguments and enter "-load-mods".',
        ],
      },
      'pc-steam-achievements': {
        platform: 'PC',
        store: 'Steam Achievements',
        actionLabel: 'Download achievements file',
        steps: [
          'Download "UserGameStatsSchema_1321440.bin" from GitHub Releases.',
          'On Windows, copy the file to "C:\\Program Files (x86)\\Steam\\appcache\\stats".',
          'On Linux / Steam Deck, copy the file to "~/.steam/steam/appcache/stats".',
          'Fully restart Steam to refresh the achievements cache.',
        ],
      },
      'pc-ms-store': {
        platform: 'PC',
        store: 'Microsoft Store',
        steps: [
          'Installation instructions for the Microsoft Store version are currently being verified.',
        ],
      },
    },
  },
  'persona-3-reload': {
    genre: 'JRPG, Social Simulation',
    shortDescription:
      'A modern remake of the iconic JRPG about high school students living normal lives by day and exploring the Tartarus tower during the hidden Dark Hour.',
    description:
      'A transfer student awakens the power of Persona and joins the Specialized Extracurricular Execution Squad (SEES). Between classes, friendships and city life lies the hidden Dark Hour, when school transforms into the labyrinth of Tartarus filled with dangerous Shadows. It combines a story-driven campaign, social links, and turn-based combat in a full visual remake.',
  },
  'catherine-classic': {
    genre: 'Puzzle, Adventure, Psychological Thriller',
    shortDescription:
      'A psychological thriller and puzzle game by Atlus about love, commitment and nightmares turned into collapsing block towers.',
    description:
      'Vincent Brooks is caught between his long-time girlfriend Katherine, who is ready for marriage, and a mysterious woman with the same name. Every night his fears take the form of a deadly puzzle: to survive until morning, he must climb to the top of a constantly collapsing tower of blocks.',
  },
};

const TEAM_EN: Record<string, { name?: string; primaryRole: string; bio: string; about?: string[] }> = {
  temonchik: {
    primaryRole: 'Team Lead',
    bio: 'Project coordination, technical tools, translation and visual assets.',
    about: [
      'Somehow a programmer and tech guy got the urge to translate video games. Life is full of surprises...',
    ],
  },
  inter360: {
    primaryRole: 'Co-Lead',
    bio: 'Coordination, technical tasks, translation and QA testing.',
    about: ['I got kidnapped by a white van and told to translate Persona.'],
  },
  marta: {
    name: 'adid69_',
    primaryRole: 'Artist',
    bio: 'In-game texture localization, UI graphics, translation and editing.',
    about: ['ohhh damn ohhh damn jesus'],
  },
  kartinx: {
    primaryRole: 'Programmer',
    bio: 'Localization tooling, game asset extraction/repacking and Cyrillic fonts.',
  },
  krapka: {
    name: 'Krapka',
    primaryRole: 'Editor',
    bio: 'Proofreading, stylistic consistency and text translation.',
    about: [
      'An editor who sometimes bonks people for tiny mistakes, yet occasionally forgets a basic rule herself. Persona ambassador, especially Persona 3. Oh, and also a VTuber.',
    ],
  },
  baget: {
    name: 'baget',
    primaryRole: 'Editor',
    bio: 'Editorial review and Ukrainian language quality control.',
    about: [
      "Sometimes it feels like life runs on someone's attempt at vibecoding. Outside of intensely pursuing a philology degree, I try to read more, nerd out over texts, play story-driven games, watch anime, and edit videos by clicking random buttons in After Effects. I try to keep up with everything at once, so I always have my two cents to add. Since 2020 I've been crafting texts to promote Ukrainian content in media. Listen to No More What Ifs!",
    ],
  },
  fireol: {
    primaryRole: 'Translator',
    bio: 'Story dialogue and in-game text translation.',
    about: ['Nekopara fan, planning to make a Ukrainian dub for these masterpiece games'],
  },
  dimocracy: {
    primaryRole: 'Translator',
    bio: 'Dialogue and UI localization.',
    about: [
      "Translating Social Links from time to time. (I don't know what to say here........ that's the end)",
    ],
  },
  herrdolnik: {
    primaryRole: 'Translator',
    bio: 'In-game text and dialogue translation.',
    about: ['i want kyoko kirigiri to hug me tightly'],
  },
};

const FAQ_EN: Record<string, { question: string; answer: string; linkLabel?: string }> = {
  'saves-and-achievements': {
    question: 'Are your Ukrainian localizations safe for saves and Steam achievements?',
    answer: 'Yes. Our localizations do not corrupt existing save files and do not disable Steam achievements.',
  },
  'linux-steam-deck': {
    question: 'Do your localizations work on Windows, Linux and Steam Deck?',
    answer:
      'Yes, we aim to support both Windows and Linux / Steam Deck. Exact installation steps for each platform are listed on each game page.',
  },
  pricing: {
    question: 'Are all localizations free?',
    answer:
      'Every fan localization by Perekladatska Bratva is made by enthusiasts in our free time and released completely free of charge.',
  },
  'report-bugs': {
    question: 'Found a typo, bug or untranslated line? Where should I report it?',
    answer:
      'Fill out our short feedback form on the website: choose the game, version, issue type and attach a screenshot.',
    linkLabel: 'Open the issue report form',
  },
};

const SUPPORT_EN: Record<string, { description: string; actionLabel: string; qrAlt?: string }> = {
  donatello: {
    description:
      'One-time or recurring support for the collective. Upon request, we add your name or nickname to the supporters wall on the home page.',
    actionLabel: 'Support on Donatello',
  },
  monobank: {
    description:
      'Direct contribution to our shared Monobank Jar for buying games for testing and covering technical expenses. Use the link or scan the QR code.',
    actionLabel: 'Open Monobank Jar',
    qrAlt: 'QR code for Perekladatska Bratva Monobank Jar',
  },
};

const SUPPORTER_NOTE_EN: Record<string, string> = {
  'Логотип спілки': 'Collective logo',
  'Допомога на початкових етапах спілки': 'Early collective support',
  'Тестування': 'QA Testing',
  'Переклад Persona 3 Reload': 'Persona 3 Reload translation',
  'Дистрибуція локалізацій': 'Localization distribution',
  'Баг-репорти та перевірка в грі': 'Bug reports & in-game testing',
};

const SUPPORTER_NAME_EN: Record<string, string> = {
  'Анонімні меценати': 'Anonymous supporters',
  'Спільнота тестувальників': 'Community testers',
};

const ISSUE_TYPES_EN: Record<string, string> = {
  'Одрук або граматична помилка': 'Typo / grammar error',
  'Текстура або графіка': 'Texture / UI graphic',
  'Пропозиція на заміну': 'Better wording suggestion',
  'Технічний баг або шрифт': 'Technical bug / font / crash',
  'Неперекладений текст': 'Untranslated text',
  'Своє': 'Other (specify below)',
};

export function formatRoleEn(role: RoleKey): string {
  return ROLE_LABELS_EN[role];
}

export function buildFullDictionary(): Record<string, BiText> {
  const dict: Record<string, BiText> = { ...UI_DICT };

  for (const p of PROJECTS) {
    const en = PROJECT_EN[p.slug];
    dict[`project.${p.slug}.genre`] = { uk: p.genre, en: en?.genre ?? p.genre };
    dict[`project.${p.slug}.shortDesc`] = {
      uk: p.shortDescription,
      en: en?.shortDescription ?? p.shortDescription,
    };
    dict[`project.${p.slug}.desc`] = { uk: p.description, en: en?.description ?? p.description };
    if (p.video) {
      dict[`project.${p.slug}.videoTitle`] = {
        uk: p.video.title,
        en: en?.videoTitle ?? p.video.title,
      };
    }
    p.links.forEach((l, i) => {
      dict[`project.${p.slug}.link.${i}`] = {
        uk: l.label,
        en: en?.linkLabels?.[l.label] ?? l.label,
      };
    });
    for (const g of p.installGuides) {
      const gEn = en?.installGuides?.[g.id];
      dict[`project.${p.slug}.guide.${g.id}.platform`] = {
        uk: g.platform,
        en: gEn?.platform ?? (g.platform === 'ПК' ? 'PC' : g.platform),
      };
      dict[`project.${p.slug}.guide.${g.id}.store`] = {
        uk: g.store,
        en: gEn?.store ?? g.store,
      };
      if (g.actionLabel) {
        dict[`project.${p.slug}.guide.${g.id}.action`] = {
          uk: g.actionLabel,
          en: gEn?.actionLabel ?? g.actionLabel,
        };
      }
      g.steps.forEach((step, idx) => {
        dict[`project.${p.slug}.guide.${g.id}.step.${idx}`] = {
          uk: step,
          en: gEn?.steps?.[idx] ?? step,
        };
      });
      if (g.note) {
        dict[`project.${p.slug}.guide.${g.id}.note`] = {
          uk: g.note,
          en: gEn?.note ?? g.note,
        };
      }
    }
  }

  for (const m of MYSTERY_PROJECTS) {
    const num = m.id.replace('secret-', '');
    dict[`mystery.${m.id}.label`] = { uk: m.label, en: `Secret Project #${num}` };
    dict[`mystery.${m.id}.note`] = {
      uk: m.note,
      en: 'Details will be revealed after the official announcement',
    };
  }

  for (const member of TEAM_MEMBERS) {
    const en = TEAM_EN[member.id];
    dict[`team.${member.id}.name`] = { uk: member.name, en: en?.name ?? member.name };
    dict[`team.${member.id}.primaryRole`] = {
      uk: member.primaryRole,
      en: en?.primaryRole ?? member.primaryRole,
    };
    const ukRaw = member.about && member.about.length > 0 ? member.about[0] : (member.bio ?? '');
    const enRaw = en?.about && en.about.length > 0 ? en.about[0] : (en?.bio ?? ukRaw);
    const clip = (s: string) => (s.length > 135 ? `${s.slice(0, 132).trim()}...` : s);
    dict[`team.${member.id}.excerpt`] = { uk: clip(ukRaw), en: clip(enRaw) };

    const ukAbout = member.about && member.about.length > 0 ? member.about : member.bio ? [member.bio] : [];
    const enAbout = en?.about && en.about.length > 0 ? en.about : en?.bio ? [en.bio] : ukAbout;
    ukAbout.forEach((para, idx) => {
      dict[`team.${member.id}.about.${idx}`] = { uk: para, en: enAbout[idx] ?? para };
    });
  }

  for (const f of MOD_FAQ) {
    const en = FAQ_EN[f.id];
    dict[`faq.${f.id}.q`] = { uk: f.question, en: en?.question ?? f.question };
    dict[`faq.${f.id}.a`] = { uk: f.answer, en: en?.answer ?? f.answer };
    if (f.linkLabel) {
      dict[`faq.${f.id}.link`] = { uk: f.linkLabel, en: en?.linkLabel ?? f.linkLabel };
    }
  }

  for (const s of SUPPORT_METHODS) {
    const en = SUPPORT_EN[s.id];
    dict[`support.${s.id}.desc`] = { uk: s.description, en: en?.description ?? s.description };
    dict[`support.${s.id}.action`] = { uk: s.actionLabel, en: en?.actionLabel ?? s.actionLabel };
    if (s.qrAlt) {
      dict[`support.${s.id}.qrAlt`] = { uk: s.qrAlt, en: en?.qrAlt ?? s.qrAlt };
    }
  }

  SUPPORTERS.forEach((sup, idx) => {
    dict[`supporter.${idx}.name`] = {
      uk: sup.name,
      en: SUPPORTER_NAME_EN[sup.name] ?? sup.name,
    };
    if (sup.note) {
      dict[`supporter.${idx}.note`] = {
        uk: `- ${sup.note}`,
        en: `- ${SUPPORTER_NOTE_EN[sup.note] ?? sup.note}`,
      };
    }
    sup.extraLinks?.forEach((extra, eIdx) => {
      dict[`supporter.${idx}.extra.${eIdx}`] = {
        uk: extra.label,
        en: extra.label === 'Сайт' ? 'Website' : extra.label,
      };
    });
  });

  ISSUE_TYPES.forEach((item, idx) => {
    dict[`issueType.${idx}`] = {
      uk: item.label,
      en: ISSUE_TYPES_EN[item.value] ?? item.label,
    };
  });

  // Role labels for both genders
  const allRoles: RoleKey[] = ['lead', 'dev', 'art', 'translator', 'editor', 'tester', 'former-translator'];
  for (const role of allRoles) {
    dict[`role.${role}.m`] = { uk: formatRole(role, 'm'), en: ROLE_LABELS_EN[role] };
    dict[`role.${role}.f`] = { uk: formatRole(role, 'f'), en: ROLE_LABELS_EN[role] };
  }

  return dict;
}

export const FULL_DICT = buildFullDictionary();

export function tUk(key: string): string {
  return FULL_DICT[key]?.uk ?? key;
}

export function buildClientTables(): { uk: Record<string, string>; en: Record<string, string> } {
  const uk: Record<string, string> = {};
  const en: Record<string, string> = {};
  for (const [key, pair] of Object.entries(FULL_DICT)) {
    uk[key] = pair.uk;
    en[key] = pair.en;
  }
  return { uk, en };
}
