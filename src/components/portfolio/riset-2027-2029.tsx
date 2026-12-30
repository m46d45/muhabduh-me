import { Fragment, useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Riset20272029Form } from "@/components/portfolio/riset-2027-2029-form";
import {
  PAGE_TAGLINE,
  PAGE_TITLE,
  RESEARCH_GROUPS,
  ROADMAP_IMAGE_ALT,
  ROADMAP_IMAGE_CAPTION,
  ROADMAP_IMAGE_SRC,
  findTopicById,
  isTopicEligibleForLevel,
  type ResearchTopic,
  type StudyLevel,
  type TextSegment,
} from "@/data/riset-2027-2029";

function InlineText({ segments }: { segments: readonly TextSegment[] }) {
  return (
    <>
      {segments.map((segment, index) =>
        typeof segment === "string" ? (
          <Fragment key={index}>{segment}</Fragment>
        ) : (
          <em key={index}>{segment.em}</em>
        ),
      )}
    </>
  );
}

export function Riset20272029() {
  const [hydrated, setHydrated] = useState(false);
  const [level, setLevel] = useState<StudyLevel | "">("");
  const [topicId, setTopicId] = useState("");
  const [selectionNotice, setSelectionNotice] = useState<string | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const handleHydratedSync = useCallback(
    (synced: { level?: StudyLevel | ""; topicId?: string }) => {
      if (synced.level !== undefined) {
        setLevel(synced.level);
      }
      if (synced.topicId !== undefined) {
        setTopicId(synced.topicId);
      }
      if (synced.level && synced.topicId) {
        const syncedTopic = findTopicById(synced.topicId);
        if (syncedTopic && !isTopicEligibleForLevel(syncedTopic, synced.level)) {
          setTopicId("");
          setSelectionNotice(
            `Topik "${syncedTopic.optionLabel}" tidak tersedia untuk jenjang ${synced.level}. Pilihan topik dikosongkan; silakan pilih topik yang sesuai.`,
          );
        }
      }
    },
    [],
  );

  function handleSelectTopic(topic: ResearchTopic) {
    setTopicId(topic.id);

    if (level && !isTopicEligibleForLevel(topic, level)) {
      setLevel("");
      setSelectionNotice(
        `Topik "${topic.optionLabel}" tersedia untuk jenjang ${topic.levels.join(", ")}. Pilihan jenjang dikosongkan; silakan pilih jenjang yang sesuai dengan topik tersebut.`,
      );
    } else {
      setSelectionNotice(
        `Topik "${topic.optionLabel}" telah diisi pada formulir minat di bawah.`,
      );
    }

    const formSection = document.getElementById("formulir-minat");
    if (formSection) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      formSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  return (
    <div lang="id" className="min-w-0">
      {/* Bagian pembuka + Pengantar + Peta jalan */}
      <section className="section-pad pt-28 pb-12">
        <div className="container-narrow">
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-2 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke halaman Research
          </Link>

          <header className="mt-6 max-w-3xl">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {PAGE_TITLE}
            </h1>
            <p className="mt-4 text-lg font-semibold leading-relaxed text-ink sm:text-xl">
              {PAGE_TAGLINE}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="default">
                <a href="#daftar-topik">
                  Lihat Daftar Topik
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="secondary" size="default">
                <a href="#formulir-minat">Isi Formulir Minat</a>
              </Button>
            </div>
          </header>

          <div
            id="pengantar"
            className="scroll-mt-24 mt-12 border-t border-border pt-10"
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Pengantar
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-fg">
              <p>
                Pada 2027–2029, saya merencanakan penelitian mengenai produksi
                konstruksi sebagai dosen di Institut Teknologi Bandung.
                Penelitian ini berupaya memahami bagaimana pekerjaan konstruksi
                dilaksanakan, mengapa pekerjaan terhenti atau menyimpang dari
                rencana, dan bagaimana cara memperbaikinya sesuai dengan kondisi
                serta kemampuan pihak yang melaksanakannya. Saya mengundang
                mahasiswa S1, S2, dan S3 dari ITB untuk bergabung melalui
                pembimbingan langsung di ITB. Undangan yang sama berlaku bagi
                mahasiswa S1, S2, dan S3 dari perguruan tinggi di luar ITB
                melalui <em>co-supervision</em> (pembimbingan bersama), dengan
                syarat harus ada dosen pembimbing dari kampus asal yang
                mendampingi mahasiswa tersebut di kampusnya.
              </p>
              <p>
                Topik penelitian terbagi dalam empat lapis, yaitu produksi di
                lapangan, pada tingkat proyek, pada tingkat perusahaan, dan pada
                tingkat industri. Penelitian pada lapis proyek dan perusahaan
                berfokus utama pada kontraktor kecil. Selain itu, pendidikan dan
                simulasi menjadi jalur pendukung yang berkaitan dengan keempat
                lapis tersebut. Data dari pengamatan di lapangan akan digunakan
                untuk merancang perbaikan pada proyek dan perusahaan, sedangkan
                hasil kajian pada tingkat industri membantu menjelaskan kondisi
                pasar dan kebutuhan kompetensi tenaga kerja.
              </p>
              <p>
                Seluruh topik terbuka untuk dikerjakan kapan saja selama periode
                2027–2029, sesuai dengan kesiapan mahasiswa. Pemetaan kondisi
                yang ada, pengujian metode atau alat bantu, dan penyusunan model
                merupakan tahapan metode penelitian, bukan jadwal tahunan yang
                mengikat. Tahapan yang dikerjakan setiap mahasiswa akan
                ditentukan bersama sesuai dengan pertanyaan penelitian,
                ketersediaan data, dan izin dari pihak terkait.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-accent/25 bg-teal-wash/35 p-5">
                <p className="text-sm font-semibold text-ink">
                  Mahasiswa ITB (S1, S2, S3)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Pembimbingan langsung di Institut Teknologi Bandung sesuai
                  jenjang yang tercantum pada setiap topik.
                </p>
              </div>
              <div className="rounded-xl border border-accent/25 bg-teal-wash/35 p-5">
                <p className="text-sm font-semibold text-ink">
                  Mahasiswa Luar ITB (S1, S2, S3)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Melalui jalur <em>co-supervision</em> (pembimbingan bersama),
                  dengan syarat wajib ada dosen pembimbing dari kampus asal.
                </p>
              </div>
            </div>

            <figure className="mt-10">
              <a
                href={ROADMAP_IMAGE_SRC}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <img
                  src={ROADMAP_IMAGE_SRC}
                  alt={ROADMAP_IMAGE_ALT}
                  width={3200}
                  height={1800}
                  className="block w-full h-auto max-w-full rounded-xl border border-border bg-surface transition-opacity group-hover:opacity-95"
                />
              </a>
              <figcaption className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                <span>
                  <em>{ROADMAP_IMAGE_CAPTION}</em>
                </span>
                <a
                  href={ROADMAP_IMAGE_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent underline-offset-2 hover:underline"
                >
                  Buka gambar untuk melihat ukuran penuh.
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Siapa yang Dapat Bergabung? */}
      <section
        id="siapa-yang-dapat-bergabung"
        className="scroll-mt-24 section-pad border-t border-border py-12 sm:py-16"
      >
        <div className="container-narrow max-w-3xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Siapa yang Dapat Bergabung?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-fg">
            Penelitian ini terbuka bagi mahasiswa yang sedang atau akan menyusun
            tugas akhir sarjana (S1), tesis magister (S2), atau disertasi doktor
            (S3), terutama dalam bidang teknik sipil dan bidang lain yang
            berkaitan dengan konstruksi.
          </p>

          <p className="mt-5 text-base leading-relaxed text-fg">
            Undangan ini berlaku bagi dua kelompok mahasiswa berikut:
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <li className="rounded-xl border border-border bg-surface p-5 shadow-soft">
              <p className="text-sm leading-relaxed text-fg">
                <strong className="font-semibold text-ink">
                  Mahasiswa ITB:
                </strong>{" "}
                Mahasiswa S1, S2, dan S3 ITB dapat mengikuti penelitian ini
                melalui pembimbingan langsung di ITB, sesuai dengan jenjang yang
                dicantumkan pada setiap topik.
              </p>
            </li>
            <li className="rounded-xl border border-accent/25 bg-surface p-5 shadow-soft">
              <p className="text-sm leading-relaxed text-fg">
                <strong className="font-semibold text-ink">
                  Mahasiswa dari perguruan tinggi di luar ITB:
                </strong>{" "}
                Mahasiswa S1, S2, dan S3 dari perguruan tinggi lain dapat
                mengikuti penelitian ini melalui <em>co-supervision</em>{" "}
                (pembimbingan bersama). Untuk jalur ini,{" "}
                <strong className="font-semibold text-ink">
                  harus ada dosen pembimbing dari kampus asal
                </strong>{" "}
                yang mendampingi mahasiswa di perguruan tinggi tersebut.
              </p>
            </li>
          </ul>

          <p className="mt-6 text-base leading-relaxed text-fg">
            Lingkup penelitian disesuaikan dengan jenjang mahasiswa sebagai
            berikut:
          </p>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-fg">
            <li>
              <strong className="font-semibold text-ink">S1:</strong> Mahasiswa
              umumnya mengerjakan penelitian dengan lingkup terbatas, misalnya
              pengamatan satu jenis pekerjaan, analisis data satu proyek, atau
              penelaahan dokumen untuk satu kasus.
            </li>
            <li>
              <strong className="font-semibold text-ink">S2:</strong> Mahasiswa
              umumnya membandingkan beberapa kasus atau data, serta merancang
              dan menguji metode maupun alat bantu.
            </li>
            <li>
              <strong className="font-semibold text-ink">S3:</strong> Mahasiswa
              mengembangkan model atau kerangka penelitian yang lebih
              menyeluruh, dengan lingkup yang dibedakan dari disertasi yang
              sedang berjalan.
            </li>
          </ul>

          <p className="mt-5 text-base leading-relaxed text-fg">
            Setiap topik hanya memberikan arah awal penelitian. Pertanyaan
            penelitian, metode, dan lingkup akhir akan kita bahas bersama dengan
            mempertimbangkan minat Anda, waktu yang tersedia, dan akses terhadap
            data.
          </p>
        </div>
      </section>

      {/* Cara Bergabung */}
      <section
        id="cara-bergabung"
        className="scroll-mt-24 section-pad border-t border-border py-12 sm:py-16"
      >
        <div className="container-narrow max-w-3xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Cara Bergabung
          </h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-relaxed text-fg">
            <li>
              Bacalah daftar topik di bawah ini dan pilih satu topik yang sesuai
              dengan minat dan jenjang Anda.
            </li>
            <li>
              Isilah formulir minat di bagian bawah halaman dengan nama lengkap,
              asal mahasiswa, NIM atau nomor induk mahasiswa, jenjang, pilihan
              topik, dan motivasi singkat. Mahasiswa dari luar ITB perlu
              mendiskusikan minatnya terlebih dahulu dengan dosen pembimbing di
              kampus asal, kemudian mencantumkan asal perguruan tinggi dan
              program studi serta nama dosen pembimbing tersebut pada formulir.
            </li>
            <li>
              Tekan tombol untuk membuka aplikasi email, periksa kembali isi
              pesan, lalu kirimkan email tersebut. Jika aplikasi email tidak
              terbuka, salin teks pesan dan kirimkan melalui layanan email yang
              biasa Anda gunakan.
            </li>
            <li>
              Kita akan mendiskusikan topik yang Anda pilih untuk menentukan
              kesesuaiannya dan merumuskan lingkup penelitian sebelum Anda mulai
              mengumpulkan data. Bagi mahasiswa dari luar ITB, pembahasan dan
              pelaksanaan pembimbingan bersama dilakukan dengan melibatkan dosen
              pembimbing dari kampus asal.
            </li>
          </ol>

          <p className="mt-5 rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted shadow-soft">
            Mengisi formulir ini merupakan pernyataan minat dan belum merupakan
            penetapan pembimbingan. Apabila Anda masih ragu di antara beberapa
            topik, pilihlah topik yang paling mendekati minat Anda dan tuliskan
            topik lainnya pada bagian motivasi.
          </p>
        </div>
      </section>

      {/* Daftar Topik Penelitian 2027–2029 */}
      <section
        id="daftar-topik"
        className="scroll-mt-24 section-pad border-t border-border py-12 sm:py-16"
      >
        <div className="container-narrow">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Daftar Topik Penelitian 2027–2029
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg">
              Seluruh topik di bawah ini dapat mulai dikerjakan kapan saja pada
              periode 2027–2029 sesuai dengan kesiapan Anda.
            </p>
          </div>

          <nav
            aria-label="Navigasi kelompok topik penelitian"
            className="mt-6 rounded-xl border border-border bg-surface p-5 shadow-soft sm:p-6"
          >
            <ul className="space-y-2 text-sm">
              {RESEARCH_GROUPS.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="font-medium text-accent underline-offset-2 hover:underline"
                  >
                    {group.navLabel}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#formulir-minat"
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  Formulir Minat Mahasiswa
                </a>
              </li>
            </ul>
          </nav>

          <div className="mt-12 space-y-14">
            {RESEARCH_GROUPS.map((group) => (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-24 border-t border-border pt-10 first:border-t-0 first:pt-0"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {group.heading}
                    </h3>
                    {group.focusBadge ? (
                      <span className="rounded-full border border-accent/25 bg-teal-wash px-3 py-1 text-sm font-medium text-accent">
                        {group.focusBadge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    <InlineText segments={group.intro} />
                  </p>
                </div>

                <div
                  className={
                    group.topics.length === 1
                      ? "mt-6 grid grid-cols-1 gap-6"
                      : "mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2"
                  }
                >
                  {group.topics.map((topic) => {
                    const isSelected = topicId === topic.id;
                    return (
                      <article
                        key={topic.id}
                        id={topic.id}
                        className="flex min-w-0 flex-col rounded-xl border border-border bg-surface p-6 shadow-soft sm:p-7"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-muted">
                            Jenjang:
                          </span>
                          {topic.levels.map((lvl) => (
                            <span
                              key={lvl}
                              className="rounded-full border border-accent/25 bg-teal-wash px-2.5 py-0.5 text-xs font-medium text-accent"
                            >
                              {lvl}
                            </span>
                          ))}
                        </div>

                        <h4 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                          {topic.optionLabel}
                        </h4>

                        <div className="mt-4 space-y-3 text-sm leading-relaxed text-fg">
                          <p>
                            <strong className="font-semibold text-ink">
                              Masalah dan fokus kajian:
                            </strong>{" "}
                            <InlineText segments={topic.focusIntro} />
                          </p>

                          {topic.focusPoints ? (
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg">
                              {topic.focusPoints.map((point, index) => (
                                <li key={index}>
                                  <strong className="font-semibold text-ink">
                                    <InlineText segments={point.lead} />
                                  </strong>{" "}
                                  <InlineText segments={point.text} />
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>

                        <div className="mt-5 flex-1">
                          <p className="text-sm font-semibold text-ink">
                            Kegiatan mahasiswa:
                          </p>
                          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg">
                            {topic.activities.map((activity) => (
                              <li key={activity.level}>
                                <strong className="font-semibold text-ink">
                                  {activity.level}:
                                </strong>{" "}
                                <InlineText segments={activity.text} />
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 border-t border-border pt-4">
                          <Button
                            type="button"
                            variant={isSelected ? "default" : "secondary"}
                            size="sm"
                            onClick={() => handleSelectTopic(topic)}
                            disabled={!hydrated}
                            className="w-full sm:w-auto"
                          >
                            {isSelected ? (
                              <CheckCircle2
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            ) : null}
                            Pilih Topik Ini
                          </Button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulir Minat Mahasiswa */}
      <section
        id="formulir-minat"
        className="scroll-mt-24 section-pad border-t border-border py-12 sm:py-16"
      >
        <div className="container-narrow max-w-3xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Formulir Minat Mahasiswa
          </h2>
          <p className="mt-4 text-base leading-relaxed text-fg">
            Silakan isi formulir berikut apabila Anda berminat pada salah satu
            topik penelitian. Semua kolom wajib diisi, kecuali kolom yang
            ditandai opsional. Situs ini tidak menyimpan isian formulir Anda,
            dan pesan baru sampai kepada saya setelah Anda mengirimkannya
            melalui email.
          </p>

          <Riset20272029Form
            hydrated={hydrated}
            level={level}
            topicId={topicId}
            selectionNotice={selectionNotice}
            onLevelChange={setLevel}
            onTopicChange={setTopicId}
            onClearSelectionNotice={() => setSelectionNotice(null)}
            onHydratedSync={handleHydratedSync}
          />
        </div>
      </section>
    </div>
  );
}
