const words = [
  ["你好", "nǐ hǎo", "Привет"],
  ["谢谢", "xièxie", "Спасибо"],
  ["茶", "chá", "Чай"]
];
const documents = [
  ["hsk", "HSK 4", "247 из 300 баллов за письменный экзамен."],
  ["institute", "Институт Конфуция", "96 часов китайского в Институте Конфуция ИГУ."],
  ["grades", "Табель успеваемости", "От 98 до 100 баллов по пяти предметам."],
  ["shenyang", "Практика в Шэньяне", "Языковая программа Shenyang Jianzhu University, лето 2025 года."]
];
export default function Page(){
 return <>
 <a className="skip" href="#main">К содержанию</a>
 <header><a className="brand" href="#main">Данил Минеев</a><nav aria-label="По странице"><a href="#lesson">Урок</a><a href="#about">Обо мне</a></nav></header>
 <main id="main">
 <section className="hero"><div><p className="label">Для детей и подростков</p><h1>Уроки<br/>китайского</h1><p className="intro">Я Данил Минеев, репетитор по китайскому. Давайте начнём с простого приветствия.</p><a className="button" href="#lesson">Попробовать урок <span aria-hidden="true">↓</span></a></div>
 <figure className="painting"><img src="./media/bird.webp" width="800" height="800" alt="Акварель из презентаций Данила: птица на ветке бамбука"/><figcaption><span lang="zh">你好</span> nǐ hǎo · привет</figcaption></figure></section>
 <section className="lesson" id="lesson"><div className="inner"><div><p className="label">Из первого урока</p><h2>Прочитайте<br/>по-китайски</h2><p>Под иероглифами — пиньинь. Он подсказывает произношение, а знаки над гласными показывают тон. Попробуйте прочитать слово и откройте перевод.</p></div><div className="words">{words.map(([han,py,ru])=><details key={han}><summary><span className="han" lang="zh">{han}</span><span>{py}</span><span className="plus" aria-hidden="true">+</span><span className="sr">Показать или скрыть перевод</span></summary><p>{ru}</p></details>)}</div></div></section>
 <section className="about" id="about"><div><p className="label">О преподавателе</p><h2>Данил<br/>Минеев</h2></div><div className="bio"><p>Я изучаю китайский более трёх лет. Сдал международный экзамен HSK 4 и окончил второй курс Института Конфуция с отличием.</p><p>Я выиграл грант на поездку в летний лагерь при Ляонинском университете. Там я практиковал китайский и знакомился с культурой страны.</p></div></section>
 <section className="docs"><h2>Образование и практика</h2>{documents.map(([file,title,desc])=><a key={file} href={'./media/'+file+'.webp'}><img loading="lazy" src={'./media/'+file+'.webp'} alt="" width="90" height="60"/><div><h3>{title}</h3><p>{desc}</p></div><span aria-hidden="true">↗</span><span className="sr">Открыть фотографию документа</span></a>)}</section>
 </main><footer><b>Данил Минеев</b><a href="#main">Наверх ↑</a></footer></>;
}

