import Image from "next/image";
import { HeroOrbit } from "@/components/HeroOrbit";
import { RegistrationForm } from "@/components/RegistrationForm";
import { experts, views } from "@/lib/experts";

const viewMarks = ["target", "rise", "ledger", "shield", "chip"] as const;

export default function Home() {
  return (
    <div className="page">
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            5
          </span>
          <span className="brand-text">
            <span>Бизнес</span>
            <span>Минск</span>
          </span>
        </a>
        <p className="topbar-note">5 экспертов · 1 бизнес · твой</p>
        <a className="topbar-cta" href="#register">
          Купить билет
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <span className="petal petal-a" aria-hidden="true" />
          <span className="petal petal-b" aria-hidden="true" />
          <span className="petal petal-c" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">16 января 2027 · Минск · офлайн</p>
            <h1>
              5 экспертов.
              <br />
              1 бизнес - <em>твой!</em>
            </h1>
            <p className="lead">
              Пять сильных экспертов за одним столом разбирают именно ваш бизнес:
              маркетинг, продажи, финансы, право и искусственный интеллект.
            </p>
            <div className="hero-actions">
              <a className="gold-btn" href="#register">
                Купить билет — 55 BYN
              </a>
              <a className="ghost-btn" href="#experts">
                Смотреть экспертов
              </a>
            </div>
            <p className="hero-gift">
              3 бизнес-разбора <em>в подарок</em>
            </p>
          </div>

          <HeroOrbit />
        </section>

        <section className="story-card" id="about">
          <div className="story-object" aria-hidden="true">
            <div className="object-ticket">
              <span>Билет</span>
              <strong>55</strong>
              <small>BYN</small>
            </div>
          </div>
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
            {views.map((view, index) => (
              <article className="view-card" key={view.title}>
                <span className={`view-mark view-mark-${viewMarks[index]}`} aria-hidden="true" />
                <div>
                  <span>{view.title}</span>
                  <p>{view.question}</p>
                </div>
              </article>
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
            <div className="gift-draw">
              <p className="eyebrow">Розыгрыш в Инстаграм</p>
              <p className="gift-draw-lead">
                Три разбора разыгрываем среди участников поста. Чтобы попасть в розыгрыш:
              </p>
              <ol className="gift-rules">
                <li>
                  Подпишитесь на всех пятерых экспертов:{" "}
                  {experts.map((expert, index) => (
                    <span key={expert.id}>
                      <a href={expert.href} target="_blank" rel="noreferrer">
                        {expert.handle}
                      </a>
                      {index < experts.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </li>
                <li>
                  Откройте{" "}
                  <a
                    href="https://www.instagram.com/p/DhN0CzqjVBx/?utm_source=ig_web_copy_link&lqvp=NTc4MTIwNjQ2YQ=="
                    target="_blank"
                    rel="noreferrer"
                  >
                    пост розыгрыша
                  </a>{" "}
                  и напишите в комментариях слово <strong>РАЗБОР</strong>
                </li>
                <li>10 января случайным образом выберем трёх победителей</li>
              </ol>
              <a
                className="gift-cta"
                href="https://www.instagram.com/p/DhN0CzqjVBx/?utm_source=ig_web_copy_link&lqvp=NTc4MTIwNjQ2YQ=="
                target="_blank"
                rel="noreferrer"
              >
                <span>Участвовать в розыгрыше</span>
                <small>Открыть пост в Инстаграм</small>
              </a>
            </div>
            <div className="date-chip">
              <strong>10 января</strong>
              <span>Объявим трёх победителей</span>
            </div>
          </div>
        </section>

        <section className="section experts-section" id="experts">
          <p className="eyebrow">Эксперты проекта</p>
          <h2>
            Пять направлений.
            <br />
            Один бизнес — <em>ваш.</em>
          </h2>

          <div className="expert-stack">
            {experts.map((expert, index) => (
              <article
                className={index % 2 === 1 ? "expert expert-flip" : "expert"}
                key={expert.id}
                style={{ ["--i" as string]: index }}
              >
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
                  <Image src={expert.photo} alt={expert.name} width={432} height={575} sizes="(max-width: 900px) 70vw, 340px" />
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
            Приходите зрителем: смотрите разборы реальных бизнесов, находите решения
            для своего проекта и знакомьтесь с другими предпринимателями.
          </p>
          <div className="ticket">
            <div className="ticket-stub">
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
            <a className="gold-btn" href="#register">
              Купить билет
            </a>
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
                Подпишитесь на всех <strong>пятерых экспертов</strong>{" "}
                <a
                  href="https://www.instagram.com/p/DhN0CzqjVBx/?utm_source=ig_web_copy_link&lqvp=NTc4MTIwNjQ2YQ=="
                  target="_blank"
                  rel="noreferrer"
                >
                  в Инстаграм
                </a>
              </p>
            </li>
            <li>
              <span>02</span>
              <p>
                Напишите в комментариях слово <strong>РАЗБОР</strong>
              </p>
            </li>
          </ol>
          <p className="lead">
            10 января случайным образом определим трёх победителей. Разборы состоятся
            16 января в Минске. Билет зрителя можно купить на сайте.
          </p>
        </section>

        <section className="register" id="register">
          <div className="register-copy">
            <p className="eyebrow dark">Билет зрителя</p>
            <h2>Купить билет на встречу</h2>
            <p>
              Стоимость билета — 55 BYN. Оставьте контакты, и организатор подтвердит
              покупку и место на встрече 16 января в Минске.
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
