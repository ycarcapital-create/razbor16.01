import Image from "next/image";
import { RegistrationForm } from "@/components/RegistrationForm";
import { experts, views } from "@/lib/experts";

export default function Home() {
  return (
    <div className="page">
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <header className="topbar">
        <a className="brand" href="#top">
          <span>Бизнес</span>
          <span>Минск</span>
        </a>
        <p className="topbar-note">Спецпроект для предпринимателей</p>
        <a className="topbar-cta" href="#register">
          Регистрация
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">16 января 2027 · Минск · офлайн</p>
            <h1>
              5 экспертов.
              <br />
              1 бизнес.
              <br />
              <em>Твой.</em>
            </h1>
            <p className="lead">
              Пять сильных экспертов за одним столом разбирают именно ваш бизнес:
              маркетинг, продажи, финансы, право и искусственный интеллект.
            </p>
            <div className="hero-actions">
              <a className="gold-btn" href="#register">
                Получить разбор
              </a>
              <a className="ghost-btn" href="#ticket">
                Билет зрителя — 55 BYN
              </a>
            </div>
            <p className="hero-gift">
              3 бизнес-разбора <em>в подарок</em>
            </p>
          </div>

          <div className="hero-portraits" aria-label="Эксперты проекта">
            {experts.map((expert, index) => (
              <figure key={expert.id} className={index === 0 ? "portrait portrait-lead" : "portrait"}>
                <Image
                  src={expert.photo}
                  alt={expert.name}
                  width={448}
                  height={614}
                  priority={index === 0}
                  sizes={index === 0 ? "(max-width: 900px) 100vw, 28vw" : "(max-width: 900px) 50vw, 16vw"}
                />
                <figcaption>
                  <strong>{expert.name}</strong>
                  <span>{expert.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="story-card" id="about">
          <div>
            <p className="eyebrow dark">С чего всё началось</p>
            <h2>Что, если пять экспертов посмотрят на ваш бизнес одновременно?</h2>
          </div>
          <div className="story-text">
            <p>
              Можно увидеть то, чего вы сами не замечаете. Найти точки роста. Понять,
              где теряете деньги и какие возможности ещё не используете.
            </p>
            <p>
              В преддверии Нового года мы объединили экспертизу и дарим предпринимателям
              три комплексных бизнес-разбора сразу от пяти экспертов.
            </p>
          </div>
        </section>

        <section className="section" id="views">
          <p className="eyebrow">Пять взглядов на ваш бизнес</p>
          <h2>
            Слепые зоны
            <br />
            стоят <em>денег.</em>
          </h2>
          <div className="view-list">
            {views.map((view) => (
              <div className="view-row" key={view.title}>
                <span>{view.title}</span>
                <p>{view.question}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gift" id="gift">
          <p className="gift-number">3</p>
          <div>
            <p className="eyebrow">Подарок предпринимателям</p>
            <h2>
              Бизнес-разбора
              <br />
              <em>в подарок</em>
            </h2>
            <p className="lead">
              Три предпринимателя получат комплексный офлайн-разбор своего бизнеса
              от всех пяти экспертов.
            </p>
            <ul className="gift-points">
              <li>Взгляд на ваш бизнес с пяти сторон</li>
              <li>Слабые места и точки роста</li>
              <li>Практические рекомендации</li>
            </ul>
            <div className="date-chip">
              <strong>10 января</strong>
              <span>Объявим трёх победителей</span>
            </div>
          </div>
        </section>

        <section className="section" id="experts">
          <p className="eyebrow">Эксперты проекта</p>
          <h2>
            Пять направлений.
            <br />
            Один бизнес — <em>ваш.</em>
          </h2>

          <div className="expert-stack">
            {experts.map((expert, index) => (
              <article className={index % 2 === 1 ? "expert expert-flip" : "expert"} key={expert.id}>
                <div className="expert-copy">
                  <p className="eyebrow">{expert.role}</p>
                  <h3>{expert.name}</h3>
                  <a href={expert.href} target="_blank" rel="noreferrer">
                    {expert.handle}
                  </a>
                  <p className="expert-stat">
                    <strong>{expert.stat}</strong>
                    <span>{expert.statLabel}</span>
                  </p>
                  <p>{expert.bio}</p>
                  <blockquote>
                    <span>Вопрос к вашему бизнесу</span>
                    {expert.question}
                  </blockquote>
                </div>
                <div className="expert-photo">
                  <Image src={expert.photo} alt={expert.name} width={448} height={614} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section offline" id="ticket">
          <p className="date-xl">
            16 <span>.01</span>
          </p>
          <p className="eyebrow">2027 / Минск</p>
          <h2>
            Встретимся
            <br />
            <em>офлайн.</em>
          </h2>
          <p className="lead">
            Даже если разбор достанется не вам, приходите зрителем: смотрите разборы
            реальных бизнесов, находите решения для своего проекта и знакомьтесь
            с другими предпринимателями.
          </p>
          <div className="ticket">
            <div>
              <p className="eyebrow">Билет зрителя</p>
              <p className="price">
                55 <span>BYN</span>
              </p>
            </div>
            <ul>
              <li>3 живых разбора</li>
              <li>5 экспертов</li>
              <li>Деловые знакомства</li>
            </ul>
          </div>
        </section>

        <section className="section steps" id="how">
          <h2>
            Хочешь, чтобы следующим
            <br />
            разобрали <em>твой бизнес?</em>
          </h2>
          <ol>
            <li>
              <span>01</span>
              <p>
                Подпишитесь на всех <strong>пятерых экспертов</strong>
              </p>
            </li>
            <li>
              <span>02</span>
              <p>
                Оставьте заявку в форме регистрации. Для розыгрыша также можно написать
                в комментариях слово <strong>РАЗБОР</strong>
              </p>
            </li>
          </ol>
          <p className="lead">
            10 января случайным образом определим трёх победителей. Разборы состоятся
            16 января в Минске.
          </p>
        </section>

        <section className="register" id="register">
          <div className="register-copy">
            <p className="eyebrow dark">Регистрация</p>
            <h2>Оставьте заявку на разбор или билет зрителя</h2>
            <p>
              Заполните форму. Мы сохраним регистрацию и свяжемся с победителями
              розыгрыша и участниками офлайн-встречи.
            </p>
          </div>
          <RegistrationForm />
        </section>
      </main>

      <footer className="footer">
        <span>Бизнес 360°</span>
        <span>Организатор · Бизнес Минск</span>
        <span>5 экспертов. 1 бизнес. Твой.</span>
      </footer>
    </div>
  );
}
