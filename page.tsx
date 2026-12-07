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
 <header><a className="brand" href="#main">Данил Минеев</a><nav aria-label="По странице"><a href="#lesson">Урок</a><a href="#about">Обо мне</a><a href="#prices">Цены</a></nav></header>
 <main id="main">
 <section className="hero"><div><p className="label">Для детей и подростков</p><h1>Уроки<br/>китайского</h1><p className="intro">Я Данил Минеев, репетитор по китайскому. Давайте начнём с простого приветствия.</p><a className="button" href="#lesson">Попробовать урок <span aria-hidden="true">↓</span></a></div>
 <figure className="painting"><img src="./media/bird.webp" srcSet="./media/bird-small.webp 258w, ./media/bird.webp 517w" sizes="(max-width: 720px) 168px, (max-width: 1000px) 278px, min(22vw, 420px)" width="800" height="800" alt="Акварель из презентаций Данила: птица на ветке бамбука"/><figcaption><span lang="zh">你好</span> nǐ hǎo · привет</figcaption></figure></section>
 <section className="lesson" id="lesson"><div className="inner"><div><p className="label">Из первого урока</p><h2>Прочитайте<br/>по-китайски</h2><p>Под иероглифами — пиньинь. Он подсказывает произношение, а знаки над гласными показывают тон. Прочитайте слово и нажмите на него, чтобы увидеть перевод.</p></div><div className="words">{words.map(([han,py,ru])=><details key={han}><summary><span className="han" lang="zh">{han}</span><span>{py}</span><span className="plus" aria-hidden="true">+</span><span className="sr">Показать или скрыть перевод</span></summary><p>{ru}</p></details>)}</div></div></section>
 <section className="about" id="about">
   <div className="about-title"><p className="label">О преподавателе</p><h2>Данил Минеев</h2></div>
   <div className="teaching">
     <div className="study">
       <h3>Больше трёх лет с китайским</h3>
       <p>Я сдал международный экзамен <strong>HSK 4</strong> и окончил второй курс Института Конфуция с отличием.</p>
     </div>
     <div className="experience" aria-label="Опыт преподавания">
       <p><strong>1,5 <small>года</small></strong> индивидуальных занятий</p>
       <p><strong>6 <small>месяцев</small></strong> групповых занятий</p>
     </div>
   </div>
   <article className="journey">
     <img src="./media/crane.webp" srcSet="./media/crane-small.webp 137w, ./media/crane.webp 274w" sizes="(max-width: 720px) 97px, 15vw" alt="" loading="lazy" width="420" height="270"/>
     <div><h3>В Китай<br/>по гранту</h3>
       <p>Я выиграл грант на летний лагерь при Ляонинском университете. Там я практиковал китайский и знакомился с культурой страны.</p>
     </div>
   </article>
 </section>
 <section className="pricing" id="prices">
   <h2>Стоимость занятий</h2>
   <p>Каждое занятие длится 90 минут.</p>
   <dl>
     <div><dt>Групповое занятие</dt><dd>800 ₽</dd></div>
     <div><dt>Подготовка к HSK / HSKK в группе</dt><dd>1 000 ₽</dd></div>
     <div><dt>Индивидуальное занятие</dt><dd>1 300 ₽</dd></div>
   </dl>
 </section>
 <section className="credentials" id="documents">
   <h2>Образование и практика</h2>
   <div className="gallery">
   {documents.map(([file,title,desc]) => (
     <section className="credential" key={file} aria-labelledby={file}>
       <div><h3 id={file}>{title}</h3><p>{desc}</p></div>
       <a href={'./media/'+file+'.webp'} aria-label={'Увеличить документ — '+title}>
         <div className="document-frame">
           <img
             loading="lazy"
             src={'./media/'+file+'.webp'}
             srcSet={`./media/${file}-small.webp ${file==='shenyang'?525:480}w, ./media/${file}.webp ${file==='shenyang'?1050:960}w`}
             sizes="(max-width: 580px) 88vw, 42vw"
             width={file==='shenyang'?1050:960}
             height={file==='shenyang'?788:1280}
             alt={title}
           />
         </div>
         <span>Увеличить документ ↗</span>
       </a>
     </section>
   ))}
   </div>
 </section>
 </main><footer><b>Данил Минеев</b><a href="#main">Наверх ↑</a></footer></>;
}




