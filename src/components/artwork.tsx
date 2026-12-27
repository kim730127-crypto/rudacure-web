import Image from 'next/image';
import { ArtworkViewer } from './artwork-viewer';
import styles from './artwork.module.css';

// Museum CC0 reproductions. These vignettes are editorial, not clinical illustrations.
const museum = 'The Art Institute of Chicago';
const works = {
  eye: { file: 'monet-charing-cross', width: 843, height: 589, year: '1901', museum,
    url: 'https://www.artic.edu/artworks/16544/charing-cross-bridge-london' },
  pain: { file: 'van-gogh-weeping-woman', width: 790, height: 1232, year: '1883', museum,
    url: 'https://www.artic.edu/artworks/59774/weeping-woman' },
  signal: { file: 'hokusai-great-wave', width: 843, height: 578, year: '1830/33', museum,
    url: 'https://www.artic.edu/artworks/24645' },
  life: { file: 'monet-agapanthus', width: 900, height: 419, year: 'c. 1915-26', museum: 'Cleveland Museum of Art',
    url: 'https://www.clevelandart.org/art/1960.81' },
};
type Work = keyof typeof works;
type Labels = { open: string; close: string; source: string } & Record<Work,
  [artist: string, title: string, alt: string, line: string, note: string]>;
const copy: Record<'ko'|'en'|'ja'|'zh'|'fr'|'es'|'ar', Labels> = {
  ko: {
    open: '작품 크게 보기', close: '닫기', source: '소장처',
    eye: ['클로드 모네', '런던의 채링크로스 다리', '안개 사이로 보이는 다리와 강물에 번지는 빛', '눈을 한 번 더 깜빡이는 순간', '안개 너머로 다리의 윤곽이 희미합니다. 익숙한 풍경이 문득 흐려질 때, 우리는 눈을 한 번 더 깜빡입니다.'],
    pain: ['빈센트 반 고흐', '우는 여인', '몸을 앞으로 숙이고 두 손으로 얼굴을 감싼 여인의 소묘', '자리에서 일어서기까지', '여인의 굽은 어깨와 두 손에 시선이 머뭅니다. 통증이 심한 날엔 의자에서 일어나는 데도 한참이 걸립니다.'],
    signal: ['가쓰시카 호쿠사이', '가나가와 앞바다의 큰 파도', '작은 배 위로 솟은 파도와 멀리 보이는 후지산', '옷깃이 스치는 감각도 누군가에게는 큰 파도처럼 다가옵니다.', ''],
    life: ['클로드 모네', '수련과 아가판투스', '푸른빛과 보랏빛이 감도는 연못 위에 떠 있는 수련', '오래 바라보고 싶은 평범한 하루', '책을 몇 장 더 읽고, 걷다가 잠시 멈춰 풍경을 바라보는 일. 루다큐어는 이런 일상을 생각하며 치료제를 연구합니다.'],
  },
  en: {
    open: 'Enlarge artwork', close: 'Close', source: 'Collection',
    eye: ['Claude Monet', 'Charing Cross Bridge, London', 'A bridge in the mist, light diffused across the river', 'One more blink', 'The bridge fades into mist. When a familiar view suddenly blurs, we blink once more.'],
    pain: ['Vincent van Gogh', 'Weeping Woman', 'A drawing of a woman bent forward, her face in her hands', 'Getting out of a chair', 'Our eyes settle on her hands and hunched shoulders. On days when pain is intense, even standing up can take time.'],
    signal: ['Katsushika Hokusai', 'Under the Wave off Kanagawa (The Great Wave)', 'A wave towers over small boats with Mount Fuji in the distance', 'For some, the brush of a collar can feel as powerful as a wave.', ''],
    life: ['Claude Monet', 'Water Lilies (Agapanthus)', 'Water lilies on a pond in shades of blue and violet', 'An ordinary day worth lingering over', 'Reading a few more pages. Pausing on a walk to take in the view. We keep these moments in mind as we develop new treatments.'],
  },
  ja: {
    open: '作品を拡大', close: '閉じる', source: '所蔵先',
    eye: ['クロード・モネ', 'ロンドン、チャリング・クロス橋', '霧にかすむ橋と川面ににじむ光', 'もう一度、まばたきをする瞬間', '霧の向こうに橋の輪郭がかすんでいます。見慣れた景色がふとぼやけると、私たちはもう一度まばたきをします。'],
    pain: ['フィンセント・ファン・ゴッホ', '泣く女', '前かがみになり、両手で顔を覆う女性の素描', '椅子から立ち上がるまで', '丸めた肩と両手に目が留まります。痛みの強い日は、椅子から立ち上がるだけでも時間がかかります。'],
    signal: ['葛飾北斎', '冨嶽三十六景 神奈川沖浪裏', '小舟に覆いかぶさる大波と遠くの富士山', '襟が肌をかすめるだけで、大波のような刺激を感じる人もいます。', ''],
    life: ['クロード・モネ', '睡蓮（アガパンサス）', '青や紫に染まる池に浮かぶ睡蓮', 'いつまでも眺めていたい日常', 'もう数ページ、本を読む。散歩の途中で足を止め、景色を眺める。そんな日常を思いながら、私たちは治療薬を研究しています。'],
  },
  zh: {
    open: '放大作品', close: '关闭', source: '馆藏',
    eye: ['克劳德·莫奈', '伦敦查令十字桥', '雾中的桥与河面上晕开的光', '再眨一次眼', '雾中，桥的轮廓若隐若现。熟悉的景色突然变得模糊时，我们会再眨一次眼。'],
    pain: ['文森特·梵高', '哭泣的女人', '一位俯身用双手掩面的女子的素描', '从椅子上站起来', '我们的目光停留在她弯曲的肩膀和双手上。疼痛剧烈时，哪怕只是从椅子上站起来，也要花很长时间。'],
    signal: ['葛饰北斋', '神奈川冲浪里', '小船上方高高卷起的巨浪和远处的富士山', '对有些人来说，衣领轻轻擦过皮肤，也如巨浪袭来。', ''],
    life: ['克劳德·莫奈', '睡莲与百子莲', '睡莲漂浮在泛着蓝紫色的池面上', '值得细细品味的平凡一天', '多读几页书，散步时停下脚步看看风景。我们在研发新药时，心里想的正是这些日常片刻。'],
  },
  fr: {
    open: 'Agrandir l’œuvre', close: 'Fermer', source: 'Collection',
    eye: ['Claude Monet', 'Le Pont de Charing Cross, Londres', 'Un pont dans la brume et la lumière diffuse sur le fleuve', 'Un battement de paupières', 'Le pont s’estompe dans la brume. Quand un paysage familier se brouille soudain, on cligne encore une fois des yeux.'],
    pain: ['Vincent van Gogh', 'Femme en pleurs', 'Dessin d’une femme penchée en avant, le visage entre les mains', 'Se lever de sa chaise', 'Le regard s’attarde sur ses mains et ses épaules voûtées. Les jours de forte douleur, même se lever peut prendre du temps.'],
    signal: ['Katsushika Hokusai', 'La Grande Vague de Kanagawa', 'Une vague domine les barques, le mont Fuji au loin', 'Pour certains, le frôlement d’un col a la force d’une vague.', ''],
    life: ['Claude Monet', 'Nymphéas (Agapanthes)', 'Des nymphéas flottent sur un étang aux reflets bleus et violets', 'Le temps de savourer le quotidien', 'Lire quelques pages de plus. S’arrêter en chemin pour contempler le paysage. Nous pensons à ces instants lorsque nous développons de nouveaux traitements.'],
  },
  es: {
    open: 'Ampliar obra', close: 'Cerrar', source: 'Colección',
    eye: ['Claude Monet', 'El puente de Charing Cross, Londres', 'Un puente entre la niebla y la luz difusa sobre el río', 'Un parpadeo más', 'El puente se desdibuja en la niebla. Cuando un paisaje familiar se vuelve borroso de repente, parpadeamos una vez más.'],
    pain: ['Vincent van Gogh', 'Mujer llorando', 'Dibujo de una mujer inclinada con el rostro entre las manos', 'Levantarse de la silla', 'La mirada se detiene en sus manos y sus hombros encorvados. Cuando el dolor es intenso, hasta levantarse puede llevar tiempo.'],
    signal: ['Katsushika Hokusai', 'La gran ola de Kanagawa', 'Una ola se alza sobre las barcas con el monte Fuji al fondo', 'Para algunas personas, el roce de una camisa se siente con la fuerza de una ola.', ''],
    life: ['Claude Monet', 'Nenúfares (Agapantos)', 'Nenúfares sobre un estanque de tonos azules y violetas', 'Un día cualquiera para disfrutar sin prisa', 'Leer unas páginas más. Detenerse a contemplar el paisaje durante un paseo. Pensamos en esos momentos al desarrollar nuevos tratamientos.'],
  },
  ar: {
    open: 'تكبير اللوحة', close: 'إغلاق', source: 'المجموعة',
    eye: ['كلود مونيه', 'جسر تشارينغ كروس، لندن', 'جسر يلفّه الضباب وضوء ينعكس على سطح النهر', 'رمشة أخرى', 'تتلاشى ملامح الجسر في الضباب. وحين يغدو مشهد مألوف ضبابياً فجأة، نرمش مرة أخرى.'],
    pain: ['فنسنت فان غوخ', 'امرأة تبكي', 'رسم لامرأة تنحني إلى الأمام وتغطي وجهها بيديها', 'النهوض من الكرسي', 'تتوقف العين عند يديها وكتفيها المنحنيتين. في أيام الألم الشديد، قد يستغرق مجرد النهوض من الكرسي وقتاً طويلاً.'],
    signal: ['كاتسوشيكا هوكوساي', 'الموجة العظيمة قبالة كاناغاوا', 'موجة تعلو فوق قوارب صغيرة ويبدو جبل فوجي من بعيد', 'قد يشعر البعض بملامسة ياقة القميص للبشرة كأنها موجة عاتية.', ''],
    life: ['كلود مونيه', 'زنابق الماء (أغابانثوس)', 'زنابق ماء تطفو على بركة بدرجات الأزرق والبنفسجي', 'يوم عادي نود أن نتمهل فيه', 'أن نقرأ بضع صفحات إضافية، أو نتوقف أثناء المشي لنتأمل المنظر. نضع هذه اللحظات اليومية في أذهاننا ونحن نطوّر علاجات جديدة.'],
  },
};

export function Artwork({ work, locale }: { work: Work; locale: string }) {
  const labels = Object.hasOwn(copy, locale) ? copy[locale as keyof typeof copy] : copy.en;
  const [artist, title, alt, line, note] = labels[work];
  const item = works[work];
  const src = `/images/art/${item.file}.webp`;
  const credit = <><span>{artist}</span> · <cite>{title}</cite>, <bdi>{item.year}</bdi></>;
  return (
    <aside className={`${styles.piece} ${styles[work]}`} data-art={work} aria-label={title}>
      <div className={styles.words}>
        <p className={styles.line}>{line}</p>
        {note && <p className={styles.note}>{note}</p>}
      </div>
      <figure>
        <ArtworkViewer src={src} width={item.width} height={item.height} alt={alt} title={title}
          credit={`${artist} · ${title}, ${item.year}`} museum={item.museum} open={labels.open} close={labels.close}>
          <Image unoptimized src={src} width={item.width} height={item.height} alt={alt} />
        </ArtworkViewer>
        <figcaption>
          <span>{credit}</span>
          <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${labels.source}: ${item.museum}, ${title}`}>{labels.source} <span aria-hidden="true">↗</span></a>
        </figcaption>
      </figure>
    </aside>
  );
}
