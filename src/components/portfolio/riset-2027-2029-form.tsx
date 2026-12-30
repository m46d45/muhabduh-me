import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  RESEARCH_GROUPS,
  STUDY_LEVELS,
  findTopicById,
  isTopicEligibleForLevel,
  type ResearchTopic,
  type StudyLevel,
} from "@/data/riset-2027-2029";
import {
  assembleContactEmail,
  assembleMailtoHref,
} from "@/lib/contact-email";
import { cn } from "@/lib/utils";

type StudentOrigin = "" | "itb" | "luar-itb";

type FormErrors = {
  fullName?: string;
  origin?: string;
  nim?: string;
  institutionAndProgram?: string;
  homeAdvisorName?: string;
  level?: string;
  topicId?: string;
  motivation?: string;
};

type ValidatedValues = {
  fullName: string;
  origin: "itb" | "luar-itb";
  nim: string;
  institutionAndProgram: string;
  homeAdvisorName: string;
  homeAdvisorContact: string;
  level: StudyLevel;
  topic: ResearchTopic;
  motivation: string;
};

const MAX_MOTIVATION_LENGTH = 600;

const selectClassName =
  "block h-11 w-full max-w-full rounded-md border border-border bg-surface px-3.5 py-2 text-sm text-fg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-accent/40 disabled:cursor-not-allowed disabled:opacity-50";

function isStudyLevel(value: string): value is StudyLevel {
  return value === "S1" || value === "S2" || value === "S3";
}

function buildInterestMessage(values: ValidatedValues): {
  subject: string;
  body: string;
  clipboardText: string;
} {
  const originLabel =
    values.origin === "itb" ? "ITB" : "Luar ITB (co-supervision)";
  const subject = `Minat Rencana Topik Penelitian 2027–2029 — ${values.fullName} — ${values.level}`;

  const detailLines = [
    `Nama lengkap: ${values.fullName}`,
    `Asal Mahasiswa: ${originLabel}`,
    `NIM / Nomor Induk Mahasiswa: ${values.nim}`,
  ];

  if (values.origin === "luar-itb") {
    detailLines.push(
      `Asal Perguruan Tinggi & Program Studi: ${values.institutionAndProgram}`,
      `Nama Dosen Pembimbing di Kampus Asal: ${values.homeAdvisorName}`,
      `Email atau Kontak Dosen Pembimbing di Kampus Asal: ${
        values.homeAdvisorContact || "Tidak dicantumkan"
      }`,
    );
  }

  detailLines.push(
    `Jenjang: ${values.level}`,
    `Pilihan Topik: ${values.topic.optionLabel}`,
    `Motivasi: ${values.motivation}`,
  );

  const body = [
    "Yth. Bapak Muhamad Abduh,",
    "",
    "Saya ingin menyampaikan minat untuk bergabung dalam Rencana Topik Penelitian 2027–2029.",
    "",
    ...detailLines,
  ].join("\n");

  const clipboardText = `Subjek: ${subject}\n\n${body}`;

  return { subject, body, clipboardText };
}

type Riset20272029FormProps = {
  hydrated: boolean;
  level: StudyLevel | "";
  topicId: string;
  selectionNotice: string | null;
  onLevelChange: (nextLevel: StudyLevel | "") => void;
  onTopicChange: (nextTopicId: string) => void;
  onClearSelectionNotice: () => void;
  onHydratedSync: (synced: {
    level?: StudyLevel | "";
    topicId?: string;
  }) => void;
};

export function Riset20272029Form({
  hydrated,
  level,
  topicId,
  selectionNotice,
  onLevelChange,
  onTopicChange,
  onClearSelectionNotice,
  onHydratedSync,
}: Riset20272029FormProps) {
  const [fullName, setFullName] = useState("");
  const [origin, setOrigin] = useState<StudentOrigin>("");
  const [nim, setNim] = useState("");
  const [institutionAndProgram, setInstitutionAndProgram] = useState("");
  const [homeAdvisorName, setHomeAdvisorName] = useState("");
  const [homeAdvisorContact, setHomeAdvisorContact] = useState("");
  const [motivation, setMotivation] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [levelTopicNotice, setLevelTopicNotice] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [manualCopyText, setManualCopyText] = useState<string | null>(null);
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const originItbRef = useRef<HTMLInputElement>(null);
  const originExternalRef = useRef<HTMLInputElement>(null);
  const nimRef = useRef<HTMLInputElement>(null);
  const institutionRef = useRef<HTMLInputElement>(null);
  const advisorNameRef = useRef<HTMLInputElement>(null);
  const levelRef = useRef<HTMLSelectElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const motivationRef = useRef<HTMLTextAreaElement>(null);
  const hasSyncedHydrationRef = useRef(false);

  // Preserve any input the visitor typed before deferred hydration finished.
  useEffect(() => {
    if (hasSyncedHydrationRef.current) return;
    hasSyncedHydrationRef.current = true;

    if (fullNameRef.current?.value) {
      setFullName(fullNameRef.current.value);
    }
    if (originItbRef.current?.checked) {
      setOrigin("itb");
    } else if (originExternalRef.current?.checked) {
      setOrigin("luar-itb");
    }
    if (nimRef.current?.value) {
      setNim(nimRef.current.value);
    }
    if (motivationRef.current?.value) {
      setMotivation(
        motivationRef.current.value.slice(0, MAX_MOTIVATION_LENGTH),
      );
    }

    const domLevel = levelRef.current?.value ?? "";
    const domTopic = topicRef.current?.value ?? "";
    const syncedLevel = isStudyLevel(domLevel) ? domLevel : undefined;
    const syncedTopic = domTopic || undefined;

    if (syncedLevel !== undefined || syncedTopic !== undefined) {
      onHydratedSync({ level: syncedLevel, topicId: syncedTopic });
    }
  }, [onHydratedSync]);

  const visibleGroups = RESEARCH_GROUPS.map((group) => ({
    ...group,
    topics: level
      ? group.topics.filter((topic) => isTopicEligibleForLevel(topic, level))
      : group.topics,
  })).filter((group) => group.topics.length > 0);

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleOriginChange(nextOrigin: "itb" | "luar-itb") {
    setOrigin(nextOrigin);
    clearFieldError("origin");
    if (nextOrigin === "itb") {
      setInstitutionAndProgram("");
      setHomeAdvisorName("");
      setHomeAdvisorContact("");
      setErrors((prev) => {
        if (!prev.institutionAndProgram && !prev.homeAdvisorName) return prev;
        const next = { ...prev };
        delete next.institutionAndProgram;
        delete next.homeAdvisorName;
        return next;
      });
    }
  }

  function handleLevelSelect(rawValue: string) {
    const nextLevel: StudyLevel | "" = isStudyLevel(rawValue) ? rawValue : "";
    onLevelChange(nextLevel);
    onClearSelectionNotice();
    clearFieldError("level");
    setLevelTopicNotice(null);

    if (nextLevel && topicId) {
      const currentTopic = findTopicById(topicId);
      if (currentTopic && !isTopicEligibleForLevel(currentTopic, nextLevel)) {
        onTopicChange("");
        clearFieldError("topicId");
        setLevelTopicNotice(
          `Topik "${currentTopic.optionLabel}" tidak tersedia untuk jenjang ${nextLevel}. Pilihan topik dikosongkan; silakan pilih topik yang sesuai.`,
        );
      }
    }
  }

  function handleTopicSelect(nextTopicId: string) {
    onTopicChange(nextTopicId);
    onClearSelectionNotice();
    clearFieldError("topicId");
    setLevelTopicNotice(null);
  }

  function validateForm(): ValidatedValues | null {
    const trimmedName = fullName.trim();
    const trimmedNim = nim.trim();
    const trimmedInstitution = institutionAndProgram.trim();
    const trimmedAdvisorName = homeAdvisorName.trim();
    const trimmedAdvisorContact = homeAdvisorContact.trim();
    const trimmedMotivation = motivation.trim();

    const nextErrors: FormErrors = {};

    if (!trimmedName) {
      nextErrors.fullName = "Mohon isikan nama lengkap Anda.";
    }
    if (origin !== "itb" && origin !== "luar-itb") {
      nextErrors.origin =
        "Mohon pilih asal mahasiswa (ITB atau Luar ITB (co-supervision)).";
    }
    if (!trimmedNim) {
      nextErrors.nim = "Mohon isikan NIM atau nomor induk mahasiswa Anda.";
    }
    if (origin === "luar-itb") {
      if (!trimmedInstitution) {
        nextErrors.institutionAndProgram =
          "Mohon tuliskan asal perguruan tinggi dan program studi Anda.";
      }
      if (!trimmedAdvisorName) {
        nextErrors.homeAdvisorName =
          "Mohon tuliskan nama dosen pembimbing di kampus asal Anda.";
      }
    }
    if (!level) {
      nextErrors.level = "Mohon pilih jenjang studi Anda (S1, S2, atau S3).";
    }

    const selectedTopic = topicId ? findTopicById(topicId) : undefined;
    if (!selectedTopic) {
      nextErrors.topicId = "Mohon pilih satu topik penelitian.";
    } else if (level && !isTopicEligibleForLevel(selectedTopic, level)) {
      nextErrors.topicId = `Topik yang dipilih hanya tersedia untuk jenjang ${selectedTopic.levels.join(", ")}. Silakan pilih topik yang sesuai dengan jenjang Anda.`;
    }

    if (!trimmedMotivation) {
      nextErrors.motivation = "Mohon tuliskan motivasi singkat Anda.";
    } else if (trimmedMotivation.length > MAX_MOTIVATION_LENGTH) {
      nextErrors.motivation = `Motivasi singkat maksimal ${MAX_MOTIVATION_LENGTH} karakter.`;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage(null);
      if (nextErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (nextErrors.origin) {
        originItbRef.current?.focus();
      } else if (nextErrors.nim) {
        nimRef.current?.focus();
      } else if (nextErrors.institutionAndProgram) {
        institutionRef.current?.focus();
      } else if (nextErrors.homeAdvisorName) {
        advisorNameRef.current?.focus();
      } else if (nextErrors.level) {
        levelRef.current?.focus();
      } else if (nextErrors.topicId) {
        topicRef.current?.focus();
      } else if (nextErrors.motivation) {
        motivationRef.current?.focus();
      }
      return null;
    }

    if (
      (origin !== "itb" && origin !== "luar-itb") ||
      !level ||
      !selectedTopic
    ) {
      return null;
    }

    return {
      fullName: trimmedName,
      origin,
      nim: trimmedNim,
      institutionAndProgram: origin === "luar-itb" ? trimmedInstitution : "",
      homeAdvisorName: origin === "luar-itb" ? trimmedAdvisorName : "",
      homeAdvisorContact: origin === "luar-itb" ? trimmedAdvisorContact : "",
      level,
      topic: selectedTopic,
      motivation: trimmedMotivation,
    };
  }

  function handleOpenEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!hydrated) return;

    const validated = validateForm();
    if (!validated) return;

    const { subject, body } = buildInterestMessage(validated);
    setManualCopyText(null);
    window.location.href = assembleMailtoHref({ subject, body });
    setStatusMessage(
      "Draf email telah dibuka. Silakan periksa dan kirimkan email tersebut melalui aplikasi email Anda.",
    );
  }

  async function handleCopyMessage() {
    if (!hydrated) return;

    const validated = validateForm();
    if (!validated) return;

    const { clipboardText } = buildInterestMessage(validated);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(clipboardText);
      setManualCopyText(null);
      setStatusMessage("Teks pesan telah disalin.");
    } catch {
      setManualCopyText(clipboardText);
      setStatusMessage(
        "Penyalinan otomatis gagal. Silakan salin teks pesan dari kotak pratinjau di bawah ini secara manual.",
      );
    }
  }

  function handleRevealEmail() {
    if (!hydrated) return;
    const address = assembleContactEmail();
    setRevealedEmail(address);
    return address;
  }

  async function handleCopyAddress() {
    if (!hydrated) return;
    const address = handleRevealEmail();
    if (!address) return;
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(address);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Address is already shown above for manual copy.
    }
  }

  const activeNotice = levelTopicNotice ?? selectionNotice;

  return (
    <div className="mt-8 space-y-6">
      <form
        onSubmit={handleOpenEmail}
        className="rounded-xl border border-border bg-surface p-6 shadow-soft sm:p-8"
        noValidate
      >
        <div className="space-y-6">
          {/* 1. Nama lengkap */}
          <div className="space-y-2">
            <Label htmlFor="riset-nama">
              Nama lengkap <span className="text-accent" aria-hidden="true">*</span>
            </Label>
            <Input
              ref={fullNameRef}
              id="riset-nama"
              name="nama"
              type="text"
              autoComplete="name"
              placeholder="Nama lengkap Anda"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError("fullName");
              }}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "riset-nama-help riset-nama-error" : "riset-nama-help"
              }
              required
            />
            <p id="riset-nama-help" className="text-xs text-muted">
              Isikan nama lengkap Anda.
            </p>
            {errors.fullName ? (
              <p
                id="riset-nama-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {errors.fullName}
              </p>
            ) : null}
          </div>

          {/* 2. Asal Mahasiswa */}
          <fieldset
            className="space-y-2.5"
            aria-invalid={Boolean(errors.origin)}
            aria-describedby={
              errors.origin ? "riset-asal-help riset-asal-error" : "riset-asal-help"
            }
          >
            <legend className="text-sm font-medium text-ink">
              Asal Mahasiswa <span className="text-accent" aria-hidden="true">*</span>
            </legend>
            <p id="riset-asal-help" className="text-xs text-muted">
              Pilih salah satu: ITB, atau Luar ITB (co-supervision).
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                htmlFor="riset-asal-itb"
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors",
                  origin === "itb"
                    ? "border-accent bg-teal-wash/40 font-medium text-ink"
                    : "border-border bg-bg/40 text-fg hover:border-border-strong",
                )}
              >
                <input
                  ref={originItbRef}
                  id="riset-asal-itb"
                  type="radio"
                  name="asalMahasiswa"
                  value="itb"
                  checked={origin === "itb"}
                  onChange={() => handleOriginChange("itb")}
                  className="h-4 w-4 accent-[#1f6f8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
                <span>ITB</span>
              </label>

              <label
                htmlFor="riset-asal-luar-itb"
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors",
                  origin === "luar-itb"
                    ? "border-accent bg-teal-wash/40 font-medium text-ink"
                    : "border-border bg-bg/40 text-fg hover:border-border-strong",
                )}
              >
                <input
                  ref={originExternalRef}
                  id="riset-asal-luar-itb"
                  type="radio"
                  name="asalMahasiswa"
                  value="luar-itb"
                  checked={origin === "luar-itb"}
                  onChange={() => handleOriginChange("luar-itb")}
                  className="h-4 w-4 accent-[#1f6f8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
                <span>Luar ITB (co-supervision)</span>
              </label>
            </div>
            {errors.origin ? (
              <p
                id="riset-asal-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {errors.origin}
              </p>
            ) : null}
          </fieldset>

          {/* 3. NIM / Nomor Induk Mahasiswa */}
          <div className="space-y-2">
            <Label htmlFor="riset-nim">
              NIM / Nomor Induk Mahasiswa{" "}
              <span className="text-accent" aria-hidden="true">*</span>
            </Label>
            <Input
              ref={nimRef}
              id="riset-nim"
              name="nim"
              type="text"
              placeholder="Contoh: 15023001 atau 2024-01-0123"
              value={nim}
              onChange={(e) => {
                setNim(e.target.value);
                clearFieldError("nim");
              }}
              aria-invalid={Boolean(errors.nim)}
              aria-describedby={
                errors.nim ? "riset-nim-help riset-nim-error" : "riset-nim-help"
              }
              required
            />
            <p id="riset-nim-help" className="text-xs text-muted">
              Isikan nomor induk mahasiswa sesuai dengan yang terdaftar di
              perguruan tinggi Anda.
            </p>
            {errors.nim ? (
              <p
                id="riset-nim-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {errors.nim}
              </p>
            ) : null}
          </div>

          {/* 4. Kolom tambahan khusus Luar ITB (co-supervision) */}
          {origin === "luar-itb" ? (
            <div className="space-y-5 rounded-xl border border-accent/25 bg-teal-wash/25 p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-ink">
                Jalur <em>co-supervision</em> (pembimbingan bersama) mewajibkan
                adanya dosen pembimbing dari kampus asal yang mendampingi Anda
                di perguruan tinggi tersebut.
              </p>

              {/* 4a. Asal Perguruan Tinggi & Program Studi */}
              <div className="space-y-2">
                <Label htmlFor="riset-pt-prodi">
                  Asal Perguruan Tinggi &amp; Program Studi{" "}
                  <span className="text-accent" aria-hidden="true">*</span>
                </Label>
                <Input
                  ref={institutionRef}
                  id="riset-pt-prodi"
                  name="asalPerguruanTinggiProdi"
                  type="text"
                  placeholder="Nama perguruan tinggi dan program studi Anda"
                  value={institutionAndProgram}
                  onChange={(e) => {
                    setInstitutionAndProgram(e.target.value);
                    clearFieldError("institutionAndProgram");
                  }}
                  aria-invalid={Boolean(errors.institutionAndProgram)}
                  aria-describedby={
                    errors.institutionAndProgram
                      ? "riset-pt-prodi-help riset-pt-prodi-error"
                      : "riset-pt-prodi-help"
                  }
                  required
                />
                <p id="riset-pt-prodi-help" className="text-xs text-muted">
                  Tuliskan nama perguruan tinggi dan program studi Anda.
                </p>
                {errors.institutionAndProgram ? (
                  <p
                    id="riset-pt-prodi-error"
                    role="alert"
                    className="text-sm font-medium text-red-700"
                  >
                    {errors.institutionAndProgram}
                  </p>
                ) : null}
              </div>

              {/* 4b. Nama Dosen Pembimbing di Kampus Asal */}
              <div className="space-y-2">
                <Label htmlFor="riset-dosen-asal">
                  Nama Dosen Pembimbing di Kampus Asal{" "}
                  <span className="text-accent" aria-hidden="true">*</span>
                </Label>
                <Input
                  ref={advisorNameRef}
                  id="riset-dosen-asal"
                  name="namaDosenPembimbingAsal"
                  type="text"
                  placeholder="Nama lengkap dosen pembimbing di kampus asal"
                  value={homeAdvisorName}
                  onChange={(e) => {
                    setHomeAdvisorName(e.target.value);
                    clearFieldError("homeAdvisorName");
                  }}
                  aria-invalid={Boolean(errors.homeAdvisorName)}
                  aria-describedby={
                    errors.homeAdvisorName
                      ? "riset-dosen-asal-help riset-dosen-asal-error"
                      : "riset-dosen-asal-help"
                  }
                  required
                />
                <p id="riset-dosen-asal-help" className="text-xs text-muted">
                  Tuliskan nama dosen pembimbing Anda di perguruan tinggi asal.
                </p>
                {errors.homeAdvisorName ? (
                  <p
                    id="riset-dosen-asal-error"
                    role="alert"
                    className="text-sm font-medium text-red-700"
                  >
                    {errors.homeAdvisorName}
                  </p>
                ) : null}
              </div>

              {/* 4c. Email atau Kontak Dosen Pembimbing di Kampus Asal (opsional) */}
              <div className="space-y-2">
                <Label htmlFor="riset-kontak-dosen">
                  Email atau Kontak Dosen Pembimbing di Kampus Asal (opsional)
                </Label>
                <Input
                  id="riset-kontak-dosen"
                  name="kontakDosenPembimbingAsal"
                  type="text"
                  placeholder="Alamat email atau nomor kontak dosen pembimbing"
                  value={homeAdvisorContact}
                  onChange={(e) => setHomeAdvisorContact(e.target.value)}
                  aria-describedby="riset-kontak-dosen-help"
                />
                <p id="riset-kontak-dosen-help" className="text-xs text-muted">
                  Tuliskan alamat email atau kontak lain dosen pembimbing Anda
                  jika tersedia.
                </p>
              </div>
            </div>
          ) : null}

          {/* 5. Jenjang */}
          <div className="min-w-0 space-y-2">
            <Label htmlFor="riset-jenjang">
              Jenjang <span className="text-accent" aria-hidden="true">*</span>
            </Label>
            <select
              ref={levelRef}
              id="riset-jenjang"
              name="jenjang"
              value={level}
              onChange={(e) => handleLevelSelect(e.target.value)}
              className={selectClassName}
              aria-invalid={Boolean(errors.level)}
              aria-describedby={
                errors.level
                  ? "riset-jenjang-help riset-jenjang-error"
                  : "riset-jenjang-help"
              }
              required
            >
              <option value="">Pilih jenjang (S1, S2, atau S3)</option>
              {STUDY_LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <p id="riset-jenjang-help" className="text-xs text-muted">
              Pilih S1, S2, atau S3.
            </p>
            {errors.level ? (
              <p
                id="riset-jenjang-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {errors.level}
              </p>
            ) : null}
          </div>

          {/* 6. Pilihan Topik */}
          <div className="min-w-0 space-y-2">
            <Label htmlFor="riset-topik">
              Pilihan Topik{" "}
              <span className="text-accent" aria-hidden="true">*</span>
            </Label>
            <select
              ref={topicRef}
              id="riset-topik"
              name="topik"
              value={topicId}
              onChange={(e) => handleTopicSelect(e.target.value)}
              className={selectClassName}
              aria-invalid={Boolean(errors.topicId)}
              aria-describedby={
                errors.topicId
                  ? "riset-topik-help riset-topik-error"
                  : "riset-topik-help"
              }
              required
            >
              <option value="">Pilih satu topik penelitian</option>
              {visibleGroups.map((group) => (
                <optgroup key={group.id} label={group.heading}>
                  {group.topics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.optionLabel}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <p id="riset-topik-help" className="text-xs text-muted">
              Pilih satu topik dari daftar topik penelitian. Setelah Anda
              memilih jenjang, formulir akan menampilkan topik yang sesuai
              dengan jenjang tersebut.
            </p>
            <div aria-live="polite">
              {activeNotice ? (
                <p className="rounded-md border border-accent/25 bg-teal-wash/40 px-3 py-2 text-xs leading-relaxed text-ink">
                  {activeNotice}
                </p>
              ) : null}
            </div>
            {errors.topicId ? (
              <p
                id="riset-topik-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {errors.topicId}
              </p>
            ) : null}
          </div>

          {/* 7. Motivasi singkat */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <Label htmlFor="riset-motivasi">
                Motivasi singkat{" "}
                <span className="text-accent" aria-hidden="true">*</span>
              </Label>
              <span
                className="font-mono text-xs tabular-nums text-subtle"
                aria-live="polite"
              >
                {motivation.length}/{MAX_MOTIVATION_LENGTH} karakter
              </span>
            </div>
            <Textarea
              ref={motivationRef}
              id="riset-motivasi"
              name="motivasi"
              maxLength={MAX_MOTIVATION_LENGTH}
              placeholder="Tuliskan alasan Anda tertarik pada topik tersebut dan pengalaman atau akses data yang relevan."
              value={motivation}
              onChange={(e) => {
                setMotivation(e.target.value.slice(0, MAX_MOTIVATION_LENGTH));
                clearFieldError("motivation");
              }}
              aria-invalid={Boolean(errors.motivation)}
              aria-describedby={
                errors.motivation
                  ? "riset-motivasi-help riset-motivasi-error"
                  : "riset-motivasi-help"
              }
              required
            />
            <p id="riset-motivasi-help" className="text-xs text-muted">
              Tuliskan alasan Anda tertarik pada topik tersebut dan, jika ada,
              pengalaman atau akses data yang berkaitan dengan topik itu.
            </p>
            {errors.motivation ? (
              <p
                id="riset-motivasi-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {errors.motivation}
              </p>
            ) : null}
          </div>

          {/* Tombol aksi */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto"
              disabled={!hydrated}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Buka Aplikasi Email
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={handleCopyMessage}
              disabled={!hydrated}
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              Salin Teks Pesan
            </Button>
          </div>

          {/* Pesan status */}
          <div aria-live="polite">
            {statusMessage ? (
              <p className="rounded-lg border border-accent/25 bg-teal-wash/40 px-4 py-3 text-sm leading-relaxed text-ink">
                {statusMessage}
              </p>
            ) : null}
          </div>

          {/* Fallback penyalinan manual bila Clipboard API gagal */}
          {manualCopyText ? (
            <div className="space-y-2 rounded-lg border border-border bg-bg/50 p-4">
              <Label htmlFor="riset-salin-manual">
                Pratinjau teks pesan untuk disalin secara manual
              </Label>
              <Textarea
                id="riset-salin-manual"
                readOnly
                value={manualCopyText}
                rows={12}
                className="font-mono text-xs leading-relaxed"
                onFocus={(e) => e.currentTarget.select()}
              />
            </div>
          ) : null}

          <p className="text-xs leading-relaxed text-muted">
            Tombol Buka Aplikasi Email akan membuka draf email kepada Muhamad
            Abduh di ITB. Periksa draf tersebut dan kirimkan sendiri melalui
            aplikasi email Anda. Dengan tombol Salin Teks Pesan, Anda dapat
            menyalin isi pesan untuk ditempelkan ke layanan email lain.
          </p>

          {/* Bantuan opsional alamat email tujuan (disusun hanya setelah klik) */}
          <div className="border-t border-border pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleRevealEmail}
                disabled={!hydrated}
                aria-expanded={revealedEmail !== null}
                aria-controls="riset-email-tujuan"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {revealedEmail
                  ? "Alamat email ditampilkan"
                  : "Tampilkan alamat email tujuan"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleCopyAddress}
                disabled={!hydrated}
              >
                {emailCopied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {emailCopied ? "Alamat tersalin" : "Salin alamat email"}
              </Button>
            </div>
            <p
              id="riset-email-tujuan"
              className="mt-2 min-h-5 text-xs text-muted"
              aria-live="polite"
            >
              {revealedEmail ? (
                <>
                  Alamat email tujuan:{" "}
                  <span className="font-medium text-ink">{revealedEmail}</span>
                </>
              ) : (
                "Alamat email tujuan muncul setelah Anda menekan tombol di atas."
              )}
            </p>
          </div>
        </div>
      </form>

      <p className="text-sm leading-relaxed text-muted">
        Terima kasih atas perhatian Anda. Saya senang dapat mendiskusikan minat
        penelitian Anda.
      </p>
    </div>
  );
}
