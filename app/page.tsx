import fs from "fs";
import path from "path";
import PortfolioTabs, { PdfData } from "../components/PortfolioTabs";
import BackToTop from "../components/BackToTop";

/* ===============================
   HELPER: LOAD IMAGES FROM FOLDER
================================ */

function loadImages(folder: string) {
  const dir = path.join(process.cwd(), `public/${folder}`);

  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
    .sort();
}

export default function HomePage() {

  /* ===============================
     LOAD MEDIA FILES
  =============================== */

  const imageFiles = loadImages("images");
  const chartFiles = loadImages("charts");
  const dashboardFiles = loadImages("dashboards");

  /* ===============================
     PDF DATA
  =============================== */

  const pdfFiles: PdfData[] = [
    { file: "/pdfs/J.P.Morgan_SCR_storytelling.pdf", cover: "/pdf-covers/J.P.Morgan_SCR_storytelling.png", title: "J.P.Morgan - SCR storytelling" },
    { file: "/pdfs/IDAIreland.pdf", cover: "/pdf-covers/IDAIreland.jpg", title: "IDA Ireland" },
    { file: "/pdfs/Alix.pdf", cover: "/pdf-covers/Alix.jpg", title: "Alix - презентация для инвесторов" },
    { file: "/pdfs/Portfolio_I.Daraev_2025.pdf", cover: "/pdf-covers/Portfolio_I.Daraev_2025.jpg", title: "Мое портфолио" },
    { file: "/pdfs/Airbus.pdf", cover: "/pdf-covers/Airbus.png", title: "Airbus" },
    { file: "/pdfs/Sorwe.pdf", cover: "/pdf-covers/Sorwe.png", title: "Sorwe" },
    { file: "/pdfs/EcoTank.pdf", cover: "/pdf-covers/Ecotank.jpg", title: "EcoTank" },
    { file: "/pdfs/Zero.pdf", cover: "/pdf-covers/Zero.jpg", title: "Zero eDiscovery" },
    { file: "/pdfs/Nature_ASI_2025.pdf", cover: "/pdf-covers/Nature_ASI_2025.jpg", title: "АСИ - Концепция Единица природы" },
    { file: "/pdfs/Volac.pdf", cover: "/pdf-covers/Volac.jpg", title: "Volac - презентация для Совета директоров" },
    
    
  ];

  return (
    <>
      

      {/* ================= JOB STYLE LAYOUT ================= */}

      <section className="section">
        <div className="job-layout">

          {/* MAIN CARD */}

          <div className="job-main-card">

            <div className="job-top-grid">

              {/* ABOUT */}

              <div>
                <h3>Обо мне</h3>

                <ul className="fact-list">
                  <li>Более 15 лет опыта в разработке презентаций</li>
                  <li>2+ опыта в дизайне в финансовом консалтинге</li>
                  <li>Экспертные навыки работы с Microsoft PowerPoint (включая макросы VBA) и Adobe</li>
                  <li>Сильные навыки визуализации данных и умение превращать идеи в наглядные визуальные материалы</li>
                  <li>Анализ данных, выводы и рекомендации (so what?)</li>
                </ul>
              </div>

              {/* TOOLS */}

              <div>
                <h3>Владение ПО</h3>

                <div className="skills-pills">
                  <span>PowerPoint</span>
                  <span>Макросы (PPT, Word, Excel)</span>
                  <span>Excel</span>
                  <span>Visio</span>
                  <span>Google Slides</span>
                  <span>Figma</span>
                  <span>PPT Productivity</span>
                  <span>think-cell</span>
                  <span>Adobe Creative Cloud</span>
                  <span>Blender</span>
                  <span>Python</span>
                  <span>ИИ</span>
                </div>
              </div>

              {/* EXPERTISE */}

              <div>
                <h3>Специализация и экспертиза</h3>

                <ul className="bullet-list">

                  <li><strong>Основные компетенции:</strong> дизайн презентаций 
                  (C-level/executive, board, консалтинговые, аналитические, инвестиционные, 
                  маркетинговые, финансовые, питчи), визуализация сложных экономических и финансовых данных, анализ, 
                  сторителлинг и структурирование  (принцип Пирамиды, SCR-фреймворк), форматирование и верстка (Big-4, MBB)</li>
                  <li><strong>Визуальные материалы:</strong> финансовые и 
                  кастомные диаграммы (Excel/PowerPoint), карты, таблицы</li>
                  <li><strong>Продукты:</strong> бизнес-презентации, клиентские отчеты, 
                  маркетинговые материалы (пропозалы, мемо, onepager, годовые отчеты)</li>
                  <li><strong>Предметные области:</strong> стратегический консалтинг, 
                  инвестбанки, финтех, корпоративные финансы, ИТ, промышленность</li>

                </ul>
              </div>

            </div>

            <hr className="divider" />

            {/* BOTTOM GRID */}

            <div className="job-bottom-grid">

              <div>
                <h3>Прочие навыки</h3>

                <ul className="bullet-list">
                  <li>Быстрое погружение в новые отрасли и бизнес-цепочки</li>
                  <li>Problem solving</li>
                  <li>Организация работы команды и оптимизация процессов</li>
                  <li>Внимание к деталям</li>
                  <li>Соблюдение дедлайнов</li>
                  <li>Высокая скорость работы и автоматизация рутинных процессов</li>
                  <li>Предложение наилучших способов оптимизации и отображения сложных данных</li>
                </ul>
              </div>

              <div>
                <h3>Дополнительное образование и сертификации</h3>

                <ul className="bullet-list">

                  <li><strong>2026:</strong> Power BI, Power Query, DAX</li>
                  <li><strong>2025:</strong> Введение в корпоративные финансы (The Wharton School of the University of Pennsylvania)</li>
                  <li><strong>2024:</strong> Консалтинговые презентации и сторителлинг (Emory University); бизнес-презентации в PowerPoint (PriceWaterhouseCoopers); UX/UI дизайн (Google, IBM)</li>
                  <li><strong>2023:</strong> Сертификат Google по автоматизации в ИТ с использованием Python (Google)</li>
                  <li><strong>2022:</strong> PCEP – Certified Entry-Level Python Programmer (Python Institute); 
                  ВШЭ - Python для анализа данных (очно)</li>
                  <li><strong>2021:</strong> IELTS Academic; структурирование бизнес-кейсов (Fless)</li>

                </ul>
              </div>

            </div>

          </div>

          {/* SIDEBAR */}

          <div className="job-sidebar">

            <div className="company-card">

              <div className="company-header">
                <div className="company-logo">ИД</div>
                <h3>Искандер Дараев</h3>
              </div>

              <div className="company-info">

                <h3><strong>Текущая позиция</strong></h3>
                <p><strong>Компания:</strong> ПАО Сбербанк, 2026 - по н/в</p>
                <p><strong>Позиция:</strong> Дизайнер презентаций в штабе</p>
                
              </div>

              <div className="company-links">

                <a
                  href="https://www.linkedin.com/in/iskdaraev/"
                  target="_blank"
                >
                  LinkedIn
                </a>

                <a
                  href="https://www.behance.net/iskdaraev"
                  target="_blank"
                >
                  Behance
                </a>

                <a
                  href="https://github.com/isk06"
                  target="_blank"
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= PORTFOLIO ================= */}

      <section id="portfolio" className="section">

        <div className="portfolio-wrapper">

          <PortfolioTabs
            images={imageFiles}
            pdfs={pdfFiles}
            charts={chartFiles}
            dashboards={dashboardFiles}
          />

        </div>

      </section>

      {/* ================= CONTACT ================= */}

      <section className="section contact-section">

        <h2>Обратная связь</h2>

        <form
          className="contact-form"
          action="https://formspree.io/f/xpqqzaww"
          method="POST"
        >

          <div className="form-group">
            <label>Имя<span>*</span></label>
            <input type="text" name="name" required />
          </div>

          <div className="form-group">
            <label>E-mail<span>*</span></label>
            <input type="email" name="email" required />
          </div>

          <div className="form-group">
            <label>Сообщение<span>*</span></label>
            <textarea name="message" rows={5} required />
          </div>

          <button type="submit" className="form-submit">
            Отправить
          </button>

        </form>

      </section>

      <BackToTop />
    </>
  );
}