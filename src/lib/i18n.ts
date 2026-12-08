// ===========================================================================
//  i18n ringan (tanpa pustaka) — BM (ms) & English (en).
//  Modul ini TULEN (tiada next/headers) supaya selamat di client & server.
//  getLocale() (server, guna cookie) ada dalam ./locale.ts.
// ===========================================================================
export const LOCALE_COOKIE = "locale";
export const LOCALES = ["ms", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ms";
export function isLocale(v: unknown): v is Locale {
  return v === "ms" || v === "en";
}

export interface Dict {
  langName: { ms: string; en: string };
  common: {
    kelab: string; sukan: string; uniform: string; perkhidmatan: string; pilihan: string;
    jawatan: string; peringkat: string; status: string;
    tingkatan5: string; tingkatan6: string; kembali: string; dashboard: string;
    muatTurun: string; disahkan: string; belumDisahkan: string; hadir: string; tidakHadir: string;
    statusBelumPilih: string; statusMohonTukar: string; statusKekal: string;
    tiadaData: string;
    simpan: string; menyimpan: string; padam: string; memadam: string; batal: string;
    selesai: string; aktif: string; ralatRangkaian: string;
    kaum: { melayu: string; cina: string; india: string; lainLain: string };
    agama: { islam: string; buddha: string; hindu: string; kristian: string; lainLain: string };
    jawatanKoko: {
      guruPenasihat: string; guruPemantau: string; penolongKetuaGP: string; ketuaGP: string;
      penolongSU: string; pemantauKUPP: string; penyelaras: string; ketuaUnitKoko: string;
    };
    subRolePelajar: { pelajar: string; su: string; nsu: string };
    perananUnit: { penasihat: string; ketuaPenasihat: string; penolongKetuaGP: string; pemantau: string };
    sortToggle: { newest: string; oldest: string; ariaLabel: string };
    modalClose: string;
  };
  // Istilah rasmi komponen PAJSK (§1.1) — terjemahan EN tepat (§8).
  pajsk: {
    kehadiran: string; jawatan: string; penglibatan: string; pencapaian: string;
    projekJawatan: string; projekPeringkat: string; ekstra: string;
  };
  header: { roleStudent: string; roleTeacher: string; roleAdmin: string; help: string; logout: string; changePassword: string; notifications: string; theme: string; chatbot: string };
  // Chrome global (NotifBell, TindakanBadge, AgentChat) — dipapar pada SEMUA
  // peranan/laman, jadi terasing daripada `header` (label peranan/tema).
  chrome: {
    notifTitle: string; notifEmpty: string;
    tindakanLabel: string; tindakanTitle: string; kohortLabel: string; kohortArkib: string;
    agentChat: {
      subtitle: string; inputPlaceholder: string; sessionExpired: string;
      genericError: string; networkError: string; noAnswer: string; proposalsSuffix: string;
      greeting: { Pelajar: string; Guru: string; Admin: string };
      suggestions: { Pelajar: string[]; Guru: string[]; Admin: string[] };
    };
  };
  login: {
    subtitle: string; heading: string; identifier: string; password: string;
    submit: string; submitting: string; loading: string; footer: string;
    failed: string; networkError: string;
    roleLabel: string; roleAdmin: string; roleGuru: string; rolePelajar: string;
    identifierAdmin: string; identifierGuru: string; identifierPelajar: string;
    placeholderAdmin: string; placeholderGuru: string; placeholderPelajar: string;
    hintAdmin: string; hintGuru: string; hintPelajar: string;
    roleMismatch: string;
    forgotPassword: string;
    showPassword: string; hidePassword: string; welcome: string; highlights: string[];
  };
  pelajar: {
    welcome: string; icNo: string;
    linkAktiviti: string; linkEkstra: string; linkEkstraSemak: string; linkRekodDisahkan: string; linkKehadiran: string; linkLaporan: string; linkJawatan: string; linkButiran: string;
    scoreT6: string; systemComputed: string; pctT6: string; fullMarks100: string; fullMarks50: string;
    gred: string; finalGrade: string;
    scoreT5: string; importedRecord: string; change: string; t5ToT6: string;
    marksByUnit: string; participationTotal: string; unitNote: string;
    best2: string; attendedOf: (n: number, total: number) => string; extraTotal: string;
    extraCardTitle: string; extraSource: string; extraNone: string;
    slip: {
      title: string; sub: string; elemen: string; aspek: string; ekstra: string;
      pelibatan: string; aktiviti: string; jawatan: string; peringkat: string; tahapPencapaian: string;
      namaProjek: string; pengurusan: string; peringkatPelaksanaan: string;
      penyertaan: string; kehadiran: string; kehadiranNote: string;
      perkhidmatan: string; anugerah: string; pelaporan: string; jumlahSkor: string; gpa: string; gpaTeks: string; gred10: string;
      belumDaftar: string; note: string;
    };
    attendanceTitle: string; present: string; sessionsRecorded: string; attendancePct: string;
    outOf30: (total: number) => string; attendanceMark: string; fullMarks40: string; pajskContribution: string; countedInT6: string;
    comparison: string; detail: string; marksByCategory: string;
    currentUnits: string; history: string; achievements: string;
    backToDashboard: string;
    activityTitle: string; activitySubtitle: string; activityTabs: { achievements: string; externalActivities: string };
    achievementSection: string; externalActivitiesSection: string;
    noRecords: string; commentLabel: string; generateECert: string; loading: string;
    activityForm: {
      achievementName: string; activityName: string; levelPlaceholder: string; dateLabel: string;
      evidenceLabel: string; letterLabel: string; certificateLabel: string; uploadEvidence: string;
      submit: string; submitToReview: string; reportPlaceholder: string; networkError: string; fileTooLarge: string;
      uploadSizeLimit: string; fetchError: string; noToken: string; cancel: string; loading: string;
      unitPlaceholder: string;
      programName: string; collegeLevel: string; reportLabel: string; levelLabel: string; unitLabel: string;
    };
    attendancePageTitle: string; attendanceSubtitle: string; attendanceRestricted: string;
    attendancePanel: {
      openSessionTitle: string; unitLabel: string; meetingNumber: string; dateLabel: string;
      openSessionButton: string; saveAttendanceButton: string; memberListTitle: string; attendanceCount: string; markAll: string;
      attendanceQrTitle: string; attendanceQrInfo: string; noUnits: string; noToken: string; loading: string;
      recording: string; networkError: string;
    };
    reportPageTitle: string; reportPageSubtitle: string;
    reportTabs: { weekly: string; project: string };
    reportLinkSession: string; reportUploadPrompt: string; reportNoAttachment: string;
    reportSelectSessionPlaceholder: string; reportProjectOptionPrefix: string; reportNewProjectPlaceholder: string;
    reportTimePlaceholder: string; reportActivityPlaceholder: string; reportPaperLabel: string; reportImpactLabel: string;
    reportFinancePlaceholder: string; reportStrengthPlaceholder: string; reportWeaknessPlaceholder: string;
    reportSubmitReview: string; reportSubmit: string; reportNoRecords: string; reportAttendanceLabel: string; reportViewSession: string; reportAttachmentLabel: string;
    suNsuOnly: string; sessionLabel: string;
    transferTitle: string; transferSubtitle: string; transferCurrentUnits: string; transferHistory: string;
    daftarUnit: {
      formTitle: string; info: string; lockedTitle: string; lockedBody: string; full: string; closed: string;
      noLimit: string; registered: string; confirm: string; submit: string; submitting: string; networkError: string;
    };
    transferFormTitle: string; transferTypeLabel: string; transferNewUnitLabel: string; transferReasonLabel: string;
    transferReasonPlaceholder: string; transferSubmit: string; transferPending: string; transferPendingNotice: string; transferNetworkError: string;
    transferCurrentUnit: string; transferRegister: string; transferChange: string; transferNoRequest: string;
    transferNoAdvisor: string; transferExample: string; transferWaitingNotice: string; transferConfirmReplace: string;
    transferApplyInfo: string; transferUnitsOnlyWithAdvisor: string; transferSelectUnitPlaceholder: string; transferUnitNotRegistered: string;
    scanPageTitle: string; scanLoading: string; scanNoToken: string; scanNetworkError: string; scanCheckinTitle: string; scanBack: string;
    positionTitle: string; positionSubtitle: string; positionRestricted: string; positionNoMembers: string;
    positionSuggest: string; positionPending: string; positionChoose: string; positionChooseFirst: string; positionCurrent: string;
    positionPendingHint: string; positionNoUnitFound: string; positionSelectPrompt: string;
    unitSectionTitle: string; unitHistoryLink: string; unitCurrentUnitLabel: string; unitNotRegistered: string;
    unitSwitch: string; unitRegister: string; unitChange: string; unitSelectPlaceholder: string; unitReasonLabel: string;
    unitNotes: string; unitNoAdvisorMessage: string; unitConfirmReplace: string; unitPendingNotice: string;
    unitDialogTitleRegister: string; unitDialogTitleChange: string;
    unitRequestSuccess: string; unitRequestPending: string; unitCancel: string; unitApplyInfo: string;
  };
  guru: {
    dashboardTitle: string; position: string; scopeSchool: string; scopeUnit: string;
    linkMembers: string; linkAttendance: string; linkAnalytics: string; linkSelection: string;
    cardStudents: string; cardPending: string; cardClub: string; cardSport: string; cardUniform: string; cardService: string;
    statusPilihan: string; noMembers: string; expandAll: string; collapseAll: string; colUnit: string;
    verifiedDocs: string; noVerifiedDocs: string; weekly: string; project: string;
    membersTitle: string; membersSub: string; unitCount: string; memberCount: string;
    colName: string; colClass: string; colCurrentPos: string; colMark: string; colSetPos: string; setPos: string;
    attendanceTitle: string; attendanceSub: string; noSessions: string; meeting: string; noAttendance: string;
    butiranPelajar: {
      colLabel: string; statusPending: string; statusApproved: string;
      confirmBtn: string; confirming: string; networkError: string; notAllowed: string;
    };
    livePending: {
      title: string; updatedAt: string; autoOn: string; autoOff: string; loading: string; noItems: string; total: string;
      labels: {
        pencapaian: string; aktivitiLuar: string; pertukaran: string; laporanMingguan: string;
        laporanProjek: string; sesiKehadiran: string; cadanganJawatan: string;
      };
    };
    reviewPanel: {
      networkError: string; emptyAll: string;
      unitTransferTitle: string; positionSuggestionTitle: string; achievementTitle: string;
      externalActivityTitle: string; attendanceSessionTitle: string;
      weeklyReportTitle: string; projectReportTitle: string;
      approve: string; reject: string; confirm: string; query: string;
      rejectReasonPrompt: string; queryCommentPrompt: string;
      evidenceComplete: string; evidenceIncomplete: string; marksPlaceholder: string;
      aiSuggestTitle: string;
      viewEvidence: string; viewLetter: string; viewCert: string; noEvidence: string;
      viewAttendance: string; hideAttendance: string; present: string; absent: string; meeting: string;
      reviewFirst: string;
      reviewEvidenceLink: string;
    };
    cadanganAiPanel: {
      title: string; pendingCountTpl: string; sortNewest: string; sortOldest: string; sortAriaLabel: string;
      descPrefix: string; descBold: string; descSuffix: string; emptyState: string; suggestedLabel: string;
      approveBtn: string; rejectBtn: string; rejectPrompt: string; networkError: string;
      jenis: { unitTransfer: string; achievement: string; recalc: string; ecert: string };
    };
    senaraiAhliTabs: { tabsAriaLabel: string; marksComputed: string; marksNotYet: string; downloadForm: string };
    jawatanAssign: { placeholder: string; assignTitle: string; networkError: string };
    pemilihan: {
      back: string; title: string; subtitle: string; noStudents: string;
      detailsTitle: string; competitionName: string; competitionNamePlaceholder: string;
      level: string; dateOptional: string;
      selectStudents: string; selectedSuffix: string; searchPlaceholder: string;
      selectAll: string; noMatch: string; submitBtnTpl: string; submittingBtn: string;
      footerNote: string; errNameRequired: string; errNoSelection: string; errGeneric: string; networkError: string;
      levels: { zonDaerah: string; daerah: string; negeri: string; kebangsaan: string; antarabangsa: string };
      bahagian: { Kelab: string; Uniform: string; Sukan: string; Perkhidmatan: string };
      allUnits: string; noUnitInSection: string;
    };
  };
  admin: {
    dashboardTitle: string; students: string; teachers: string; userAccounts: string; kokoRecords: string;
    genderDist: string; noDemographics: string; male: string; female: string;
    quickActions: string;
    actManageStudents: string; actAddStudent: string; actAddTeacher: string; actImport: string;
    actFormula: string; actDemographics: string; actManageTeachers: string; actAttendance: string;
    actCertTemplate: string; actAnalytics: string; seeAlso: string; teacherView: string; studentView: string;
    pelajarTitle: string; pelajarSub: string; downloadAll: string;
    actRawData: string; actKohort: string; actJawatanBelum: string;
    actRumusan: string;
    rumusan: {
      title: string; subtitle: string; bahagian: string; kelas: string; all: string; filter: string;
      download: string; byBahagian: string; byUnit: string; byKelas: string; overall: string;
      members: string; average: string; unit: string; form: string; noData: string; bonusNote: string;
      kohort: string; allKohort: string; current: string; gps: string; gpsCurrent: string; gpsByYear: string;
      gpsNote: string; students: string;
    };
    rawData: {
      title: string; subtitle: string; button: string; contentsTitle: string; formatNote: string;
      students: string; sheets: string;
    };
    colUnits: string; colPajsk: string; colStatus: string; colActions: string; detail: string; edit: string;
    pelajarDetail: {
      backToList: string; downloadPdf: string; viewPdf: string; attendanceLabel: string;
      participationTitle: string; notRegistered: string; totalLabel: string;
      breakdownTitle: string; breakdownNote: string; assessmentComponent: string; marksCol: string;
      achievementsTitle: string;
    };
    back: string; backToGuru: string; backToPelajarList: string; backToDashboard: string;
    analitikPage: { title: string; subtitle: string };
    demografiPage: { subtitle: string; colGender: string; colRace: string; colReligion: string };
    guruPage: { title: string; subtitle: string };
    guruClient: {
      statusAktif: string; unitDiselia: string; noUnitAssigned: string; unitNamePlaceholder: string;
      addUnit: string; deleteConfirmTpl: string; deleteFailed: string; saved: string;
      save: string; deleteBtn: string; deleting: string;
    };
    guruTambahPage: { title: string; subtitle: string };
    guruForm: {
      fullName: string; fullNamePlaceholder: string; email: string; emailPlaceholder: string;
      icOptional: string; icPlaceholder: string; position: string; unitHint: string;
      credentialNote: string; credentialReveal: string; usernameLabel: string; passwordLabel: string;
      copyCredentials: string; submitAdd: string; submitting: string;
      addSuccess: string; addFailed: string;
    };
    importPage: { title: string; subtitle: string };
    importClient: {
      // Nota: Nilai berikut TEMPLAT rentetan (bukan fungsi) — ImportClient
      // ialah Client Component; fungsi tidak boleh dihantar merentasi
      // sempadan Server->Client. Placeholder digantikan dengan .replace().
      pajskTab: string; guruTab: string; choosePajskInfo: string; guruUpsertInfo: string;
      previewBtn: string; uploadBtn: string; processing: string; previewTitle: string;
      totalRecords: string; newLabel: string; changedLabel: string; unchangedLabel: string;
      warningPrefix: string; warningWillRecalcTpl: string; warningSuffix: string;
      studentCol: string; statusCol: string; changesCol: string; parseWarningsTpl: string;
      cancel: string; confirmImport: string; confirming: string;
      importDoneTpl: string; recalcedTpl: string;
      warningsCountTpl: string; historyTitle: string; noHistory: string;
      kohortLabel: string; kohortHint: string;
      dateCol: string; fileCol: string; typeCol: string; recordsCol: string; newChangedCol: string;
      pelajarBaruTab: string; pelajarBaruInfo: string; pelajarBaruWarningTpl: string;
      noFileSelected: string;
    };
    kehadiranPage: {
      title: string; subtitle: string; totalMeetings: string; avgAttendance: string; notVerified: string;
      unitLabel: string; allUnits: string; typeLabel: string; allTypes: string; filterBtn: string;
      resetBtn: string; listTitle: string; noSessions: string; clickToFilter: string; showAllBtn: string;
      listUnverified: string; listAllDates: string; listThisDate: string; listShowAllDates: string;
      dailyTitle: string; dailyDate: string; dailyShow: string; dailyToday: string; dailyNone: string;
      dailyCopy: string; dailyCopyAll: string; dailyCopied: string; dailyTotal: string; dailyMeeting: string; dailyUnits: string; dailyOverall: string;
      dailySessions: string; dailyPresent: string; dailyNoMeeting: string;
    };
    kehadiranTable: {
      colUnit: string; colType: string; colMeeting: string; colDate: string; colPresent: string;
      colPercent: string; colStatus: string; meeting: string; loading: string; presentCount: string;
      noAttendanceRecords: string; failedDetail: string; present: string; absent: string;
    };
    editPelajarPage: { title: string; subtitle: string };
    pelajarForm: {
      fullName: string; icNoDisabled: string; classT6: string; role: string; gender: string;
      race: string; religion: string; email: string; phone: string; accountActive: string;
      done: string; saveChanges: string; saving: string; updateSuccess: string; updateFailed: string;
    };
    tambahPelajarPage: { title: string; subtitleBefore: string; subtitleLink: string };
    tambahPelajarForm: {
      icForLogin: string; classPlaceholder: string; emailOptional: string; phoneOptional: string;
      credentialNote: string; addSuccess: string; addFailed: string;
      credentialReveal: string; usernameLabel: string; passwordLabel: string; copyCredentials: string;
      submitAdd: string; submitting: string;
    };
    sijilPage: { title: string; subtitle: string };
    sijilTabs: { template: string; program: string; signature: string };
    sijilTandatangan: {
      subtitle: string; current: string; none: string; choose: string; hint: string; tooBig: string; wrongType: string;
      save: string; saving: string; remove: string; removeConfirm: string; preview: string; programNote: string;
    };
    ecertProgram: {
      subtitle: string; noSaveMode: string; startNumber: string; generatePdf: string; signerName: string; signerPosition: string;
      programName: string; date: string; level: string; levels: string[]; venue: string; serialYear: string;
      students: string; studentHint: string; searching: string; minChars: string; noResults: string; resultsCapped: string;
      alreadyIn: string; noneChosen: string; remove: string; role: string; roles: string[];
      saveGenerate: string; saving: string; previewTitle: string; previewStudent: string; previewIc: string;
      previewProgram: string; previewOf: string;
      savedPrograms: string; noPrograms: string; participants: string; viewParticipants: string; hideParticipants: string;
      addStudents: string; adding: string; colName: string; colIc: string; colSchool: string; colRole: string; colSerial: string;
      noParticipants: string; removeSelected: string; confirmRemove: string; generateAll: string; generateOne: string;
      deleteProgram: string; confirmDeleteProgram: string;
    };
    sijilClient: {
      instName: string; certTitle: string; signerName: string; signerPosition: string; stampText: string;
      saveTemplate: string; saving: string; previewTitle: string; previewStudent: string; previewActivity: string;
      previewIc: string; previewLevel: string; previewDate: string; previewSerial: string;
    };
    tetapanPage: { title: string; subtitle: string };
    hadUnit: {
      title: string; sub: string; kohort: string; show: string; unit: string; members: string; limit: string;
      save: string; saving: string; noLimit: string; networkError: string;
      current: string; next: string; other: string; copyFrom: string; copied: string;
    };
    tetapanClient: { saveSettings: string; saving: string };
  };
  kehadiranGuru: {
    navGuru: string; navAdmin: string; guruTitle: string; guruSub: string; summaryTitle: string; presentVerified: string; ofMeetings: string; pending: string; notFilled: string; datesTitle: string; noDates: string; noUnits: string; listTitle: string; colUnit: string; colMeeting: string; colDate: string; colMyStatus: string; colReview: string; colAction: string; present: string; absent: string; reasonPlaceholder: string; submit: string; resubmit: string; saving: string; notYet: string; notStarted: string; stPending: string; stApproved: string; stRejected: string; adminNote: string; networkError: string; adminTitle: string; adminSub: string; adminSummaryTitle: string; colTeacher: string; colTotal: string; colPending: string; colNotFilled: string; adminListTitle: string; filterStatus: string; filterType: string; allTypes: string; all: string; filterBtn: string; approve: string; reject: string; approveSelected: string; rejectPrompt: string; colNote: string; colReviewedAt: string; empty: string; noSessions: string; fNeedAction: string; noMatch: string; showing: string; prev: string; next: string;
  };
  laporan: {
    title: string; sub: string; weekly: string; project: string; noRecords: string; downloadVerified: string; comment: string;
    queriedTitle: string; fixResubmit: string; resubmitBanner: string; resubmitPhotosNote: string; cancelFix: string;
    tabWeekly: string; tabProject: string; selectSessionOptional: string; newProjectOption: string; projectNamePlaceholder: string;
    projectPositionPlaceholder: string; projectLevelPlaceholder: string; projectUnitPlaceholder: string;
    workPlanLabel: string; impactReportLabel: string; financialSummaryPlaceholder: string; strengthPlaceholder: string; weaknessPlaceholder: string;
    submitForReview: string; networkError: string; loading: string; attachmentWorkPlan: string; attachmentImpactReport: string;
    reportTimePlaceholder: string; reportActivityPlaceholder: string; reportProjectOptionPrefix: string; reportUploadPrompt: string;
    sessionLabel: string; attachmentLabel: string; reportAttendanceLabel: string; reportViewSession: string; suNsuOnly: string;
    positionLabel: string; sessionLinkLabel: string;
    opr: {
      intro: string; timeLabel: string; timePlaceholder: string; placeLabel: string; placePlaceholder: string;
      objectiveLabel: string; objectivePlaceholder: string; activityLabel: string; activityPlaceholder: string;
      reflectionLabel: string; reflectionPlaceholder: string; photosLabel: string; photosHint: string; removePhoto: string;
      tooManyPhotos: string; needPhoto: string; generate: string; generating: string; previewTitle: string; previewHint: string;
      openNewTab: string; previewError: string; checkConfirm: string; submit: string; submitting: string; edit: string; staleNotice: string;
      projectLabel: string; projectPlaceholder: string; noProject: string; projectUnits: string;
      participantsLabel: string; participantsHint: string; setByTeacher: string; yourPosition: string; searchStudent: string; noMatch: string; removeParticipant: string;
    };
    projekUrus: {
      title: string; sub: string; newTitle: string; nameLabel: string; unitsLabel: string; myUnits: string; create: string; creating: string;
      empty: string; createdBy: string; reports: string; tagTitle: string; tagHint: string; noTag: string; addTag: string; searchStudent: string;
      roleLabel: string; remove: string; deleteProject: string; confirmDelete: string; confirmRemoveTag: string; networkError: string;
      editUnits: string; save: string; cancel: string; saveAjk: string; saving: string; unsaved: string; saved: string;
    };
    programKolej: {
      tab: string; tabProjek: string; sub: string; newTitle: string; nameLabel: string; dateLabel: string; levelLabel: string; collegeLevel: string;
      marks: string; create: string; creating: string; empty: string; participants: string; choose: string; close: string;
      classFilter: string; allClasses: string; search: string; selectFiltered: string; clearFiltered: string; selected: string;
      save: string; saving: string; unsaved: string; edit: string; cancel: string; delete: string; confirmDelete: string; networkError: string; recalcNote: string;
    };
    semakan: {
      title: string; sub: string; all: string; pending: string; approved: string; query: string;
      by: string; evidence: string; workPlan: string; approve: string; queryBtn: string; queryPrompt: string;
      commentBtn: string; editCommentBtn: string; commentPlaceholder: string; save: string; cancel: string;
      openEvidenceFirst: string; evidenceChecked: string; queryReasonLabel: string; queryReasonPlaceholder: string; queryReasonRequired: string; sendQuery: string;
      empty: string; notAllowed: string; networkError: string; position: string; filterBtn: string; statusLabel: string; typeLabel: string; approvedBy: string;
    };
  };
  insights: {
    title: string; badge: string; footerNote: string; aiLabel: string; aiLoading: string;
    kpiPajskAvg: string; kpiGradeA: string; kpiAvgAttendance: string; kpiPendingActions: string;
    unitMarksSuffix: string; studentsSuffix: string; noIssues: string;
    avgHigh: (avg: number, pct: number) => string;
    avgLow: (avg: number) => string;
    attendanceHighest: (unit: string, pct: number) => string;
    attendanceLowest: (unit: string, pct: number) => string;
    notSelected: (n: number) => string;
    pendingActionsText: (n: number) => string;
  };
  analitik: {
    pageTitle: string; back: string; scopeSchool: string; scopeUnit: (units: string) => string; noUnit: string;
    exportExcel: string; exportPdf: string;
    totalStudents: string; avgMark: string; gradeAStudents: string; avgAttendance: string;
    gradeDist: string; achievementByLevel: string; attendanceByUnit: string; projectReportStatus: string;
    unitSelectionStatus: string; attendanceTrend: string; weeklyReportCompliance: string;
    total: string; verified: string; pending: string; complianceRate: string;
    demographicsPrefix: string; crosstabTitle: string; gender: string;
    noChartData: string; valueIn: string;
    allSections: string; sectionFilter: string;
  };
  bantuan: {
    subtitle: string;
    pelajar: { title: string; back: string; sections: { h: string; isi: string[] }[] };
    guru: { title: string; back: string; sections: { h: string; isi: string[] }[] };
    admin: { title: string; back: string; sections: { h: string; isi: string[] }[] };
  };
  tukarKataLaluan: {
    title: string; subtitleForced: string; subtitleUpdate: string;
    currentPassword: string; newPassword: string; confirmPassword: string;
    submit: string; submitting: string; mismatchError: string; networkError: string;
  };
}

const ms: Dict = {
  langName: { ms: "BM", en: "EN" },
  common: {
    kelab: "Kelab/Persatuan", sukan: "Sukan", uniform: "Badan Beruniform", perkhidmatan: "Unit Perkhidmatan", pilihan: "pilihan",
    jawatan: "Jawatan", peringkat: "Peringkat", status: "Status",
    tingkatan5: "Tingkatan 5", tingkatan6: "Tingkatan 6", kembali: "Kembali", dashboard: "Dashboard",
    muatTurun: "Muat turun", disahkan: "Disahkan", belumDisahkan: "Belum Disahkan", hadir: "Hadir", tidakHadir: "Tidak Hadir",
    statusBelumPilih: "Belum Pilih", statusMohonTukar: "Mohon Tukar", statusKekal: "Kekal",
    tiadaData: "Tiada data",
    simpan: "Simpan", menyimpan: "Menyimpan…", padam: "Padam", memadam: "Memadam…", batal: "Batal",
    selesai: "Selesai", aktif: "Aktif", ralatRangkaian: "Ralat rangkaian.",
    kaum: { melayu: "Melayu", cina: "Cina", india: "India", lainLain: "Lain-lain" },
    agama: { islam: "Islam", buddha: "Buddha", hindu: "Hindu", kristian: "Kristian", lainLain: "Lain-lain" },
    jawatanKoko: {
      guruPenasihat: "Guru Penasihat", guruPemantau: "Guru Pemantau", penolongKetuaGP: "Penolong Guru Penasihat", ketuaGP: "Ketua Guru Penasihat",
      penolongSU: "Penolong SU Kokurikulum", pemantauKUPP: "KUPP/Pemantau", penyelaras: "Penyelaras Kokurikulum",
      ketuaUnitKoko: "Ketua Unit Kokurikulum",
    },
    subRolePelajar: { pelajar: "Pelajar biasa", su: "Setiausaha (SU)", nsu: "Naib Setiausaha (NSU)" },
    perananUnit: { penasihat: "Penasihat", ketuaPenasihat: "Ketua Penasihat", penolongKetuaGP: "Penolong Ketua GP", pemantau: "Pemantau (lihat sahaja)" },
    sortToggle: { newest: "Terkini dahulu", oldest: "Terlama dahulu", ariaLabel: "Susun ikut tarikh" },
    modalClose: "Tutup",
  },
  pajsk: {
    kehadiran: "Kehadiran", jawatan: "Jawatan", penglibatan: "Penglibatan", pencapaian: "Pencapaian",
    projekJawatan: "Projek — Jawatan", projekPeringkat: "Projek — Peringkat", ekstra: "Ekstra Kurikulum (bonus)",
  },
  header: { roleStudent: "Pelajar", roleTeacher: "Guru Penasihat", roleAdmin: "Pentadbir", help: "Bantuan", logout: "Log Keluar", changePassword: "Tukar Kata Laluan", notifications: "Notifikasi", theme: "Tukar mod terang/gelap", chatbot: "Chatbot" },
  chrome: {
    notifTitle: "Notifikasi", notifEmpty: "Tiada notifikasi.",
    tindakanLabel: "Tindakan", tindakanTitle: "Item menunggu tindakan", kohortLabel: "Kohort", kohortArkib: "arkib",
    agentChat: {
      subtitle: "Pembantu kokurikulum", inputPlaceholder: "Taip mesej…",
      sessionExpired: "Sesi tamat. Sila log masuk semula.", genericError: "Maaf, berlaku ralat.",
      networkError: "Ralat rangkaian. Cuba lagi.", noAnswer: "(tiada jawapan)",
      proposalsSuffix: "cadangan dihantar untuk kelulusan",
      greeting: {
        Pelajar: "Hai! Saya EzKokoT6 AI. Tanya saya tentang markah PAJSK, pecahan komponen, atau unit anda.",
        Guru: "Hai! Saya EzKokoT6 AI. Saya boleh bantu semak item menunggu, analitik unit, dan rangka cadangan kelulusan.",
        Admin: "Hai! Saya EzKokoT6 AI. Tanya saya tentang analitik kohort, demografi, atau item menunggu tindakan.",
      },
      suggestions: {
        Pelajar: ["Apakah markah PAJSK saya?", "Berapa markah kehadiran saya?", "Terangkan formula PAJSK"],
        Guru: ["Berapa item menunggu semakan?", "Tunjukkan analitik kehadiran", "Terangkan formula PAJSK"],
        Admin: ["Berapa item menunggu tindakan?", "Tunjukkan analitik demografi", "Analitik kehadiran sekolah"],
      },
    },
  },
  login: {
    subtitle: "Sistem Pengurusan Kokurikulum Tingkatan 6", heading: "Log Masuk",
    identifier: "No. Kad Pengenalan", password: "Kata Laluan",
    submit: "Log Masuk", submitting: "Sedang log masuk...", loading: "Memuatkan...",
    footer: "Pilih peranan anda, kemudian log masuk.",
    failed: "Gagal log masuk", networkError: "Ralat rangkaian. Sila cuba lagi.",
    roleLabel: "Log masuk sebagai",
    roleAdmin: "Pentadbir", roleGuru: "Guru", rolePelajar: "Pelajar",
    identifierAdmin: "Nama Pengguna atau Emel",
    identifierGuru: "Emel",
    identifierPelajar: "No. Kad Pengenalan",
    placeholderAdmin: "cth: admin",
    placeholderGuru: "cth: cikgu@sekolah.edu.my",
    placeholderPelajar: "cth: 080917074685",
    hintAdmin: "Akaun pentadbir sekolah — urus pelajar, guru, import data & tetapan.",
    hintGuru: "Guru penasihat & penyelaras — sahkan pencapaian, kehadiran & laporan.",
    hintPelajar: "Guna No. Kad Pengenalan anda (12 digit, tanpa sengkang).",
    roleMismatch: "Akaun ini bukan akaun {role}. Sila pilih peranan yang betul.",
    forgotPassword: "Lupa kata laluan? Sila hubungi pentadbir sekolah untuk ditetapkan semula.",
    showPassword: "Tunjuk kata laluan", hidePassword: "Sembunyi kata laluan", welcome: "Selamat datang! Sila log masuk untuk meneruskan.",
    highlights: ["Rekod kehadiran & aktiviti kokurikulum", "Markah PAJSK dikira automatik", "Laporan OPR & pengesahan guru"],
  },
  pelajar: {
    welcome: "Selamat Datang,", icNo: "No. IC:",
    linkAktiviti: "Pencapaian & Aktiviti", linkEkstra: "Ekstra Kurikulum", linkEkstraSemak: "Semakan Ekstra Kurikulum", linkRekodDisahkan: "Rekod Disahkan", linkKehadiran: "Kehadiran", linkLaporan: "Laporan", linkJawatan: "Jawatan Ahli", linkButiran: "⬇ Butiran Diri (PDF)",
    scoreT6: "Markah PAJSK T6", systemComputed: "dikira sistem", pctT6: "Peratus CGPA", fullMarks100: "/ 100 markah penuh", fullMarks50: "/ 50 markah penuh",
    gred: "Gred", finalGrade: "gred akhir (A–E)",
    scoreT5: "Markah PAJSK T5", importedRecord: "rekod import", change: "Perubahan", t5ToT6: "T5 → T6",
    marksByUnit: "Markah Mengikut Penyertaan (T6)", participationTotal: "Jumlah Skor Bidang",
    best2: "✓ Dikira (2 terbaik)", attendedOf: (n, total) => `${n}/${total} hadir`, extraTotal: "Markah Ekstra (bonus)",
    extraCardTitle: "Ekstra Kokurikulum", extraSource: "Anugerah / jawatan khas", extraNone: "Belum ada rekod ekstra",
    slip: {
      title: "Rekod Pentaksiran Kokurikulum (PAJSK)", sub: "Rujukan anda — dikemas kini automatik daripada rekod kehadiran SU/NSU, jawatan, pencapaian & projek yang disahkan guru.",
      elemen: "Elemen", aspek: "Aspek", ekstra: "Ekstra Kurikulum",
      pelibatan: "Pelibatan", aktiviti: "Aktiviti", jawatan: "Jawatan", peringkat: "Peringkat", tahapPencapaian: "Tahap Pencapaian",
      namaProjek: "Nama Projek", pengurusan: "Pengurusan", peringkatPelaksanaan: "Peringkat Pelaksanaan",
      penyertaan: "Penyertaan", kehadiran: "Kehadiran", kehadiranNote: "perjumpaan PAJSK ikut unit, maks 15 (markah /50)",
      perkhidmatan: "Perkhidmatan", anugerah: "Anugerah Khas", pelaporan: "Pelaporan Markah", jumlahSkor: "Jumlah Skor (%)", gpa: "GPA/CGPA", gpaTeks: "TINGKATAN ENAM SEM 3", gred10: "10% / Gred",
      belumDaftar: "Belum berdaftar",
      note: "Nombor dalam kurungan ialah markah. Kehadiran: 1 perjumpaan PAJSK = 2 sesi (160 minit), maks 15. Markah keseluruhan = purata 2 bidang terbaik + ekstra (had 100); 10% = markah ÷ 10.",
    },
    unitNote: "Nota: kehadiran dikira ikut unit (hadir unit ÷ 2, maks 15 perjumpaan). Setiap bidang (Sukan / Kelab / Badan Beruniform) dinilai /100. Markah keseluruhan = purata 2 bidang terbaik + Ekstra Kurikulum (jawatan Unit Perkhidmatan / anugerah khas, maks 10), had 100.",
    attendanceTitle: "Kehadiran Perjumpaan (Setahun)", present: "Hadir", sessionsRecorded: "sesi direkod", attendancePct: "Peratus Kehadiran",
    outOf30: (total) => `atas ${total} aktiviti (80 minit)`, attendanceMark: "Markah Kehadiran", fullMarks40: "/ 50 markah penuh", pajskContribution: "Sumbang PAJSK", countedInT6: "dikira dalam markah T6",
    comparison: "Perbandingan T5 vs T6", detail: "Butiran", marksByCategory: "Markah Mengikut Kategori",
    currentUnits: "Unit Kokurikulum Semasa (T6)", history: "Sejarah", achievements: "Pencapaian & Ekstra Kurikulum",
    backToDashboard: "← Kembali ke Dashboard",
    activityTitle: "Aktiviti Unit & Aktiviti Luar", activitySubtitle: "SU/NSU daftar aktiviti unit (OPR) bersama peserta; setiap pelajar hantar aktiviti luar bersama eviden, kemudian tunggu pengesahan guru.",
    activityTabs: { achievements: "Aktiviti Peringkat Kolej", externalActivities: "Aktiviti Luar" },
    achievementSection: "Aktiviti Peringkat Kolej", externalActivitiesSection: "Aktiviti Luar",
    noRecords: "Tiada rekod lagi.", commentLabel: "Komen", generateECert: "⬇ Terbitkan e-Sijil (PDF)",
    activityForm: {
      achievementName: "Nama pencapaian", activityName: "Nama aktiviti luar", levelPlaceholder: "— Peringkat —", dateLabel: "Tarikh Program/Aktiviti",
      evidenceLabel: "Eviden", letterLabel: "Surat", certificateLabel: "Sijil", uploadEvidence: "⬆ Muat naik eviden",
      submit: "Hantar", submitToReview: "Hantar untuk Semakan", reportPlaceholder: "Aktiviti / laporan ringkas", networkError: "Ralat rangkaian", fileTooLarge: "Fail terlalu besar. Had muat naik 4MB — sila mampatkan atau kecilkan saiz.",
      uploadSizeLimit: "Fail terlalu besar untuk pelayan (had 4.5MB). Sila kecilkan fail.", fetchError: "Ralat pelayan. Sila cuba lagi atau hubungi guru anda.", noToken: "Tiada token. Sila imbas QR sah.", cancel: "Batal", loading: "Memuatkan...",
      unitPlaceholder: "— Unit berkaitan —",
      programName: "Nama Program/Aktiviti", collegeLevel: "Sekolah / Kolej", reportLabel: "Laporan ringkas", levelLabel: "Peringkat", unitLabel: "Unit berkaitan",
    },
    attendancePageTitle: "Kehadiran Ahli", attendanceSubtitle: "Buka sesi perjumpaan, tanda kehadiran ahli melalui senarai, atau paparkan QR untuk imbas sendiri.", attendanceRestricted: "Modul kehadiran hanya untuk Setiausaha (SU) / Naib Setiausaha (NSU). Sila hubungi guru penasihat anda jika anda sepatutnya mempunyai akses.",
    attendancePanel: {
      openSessionTitle: "Buka Sesi Perjumpaan", unitLabel: "Unit", meetingNumber: "Perjumpaan #", dateLabel: "Tarikh",
      openSessionButton: "Buka Sesi", saveAttendanceButton: "Simpan Kehadiran", memberListTitle: "Senarai Ahli", attendanceCount: "hadir", markAll: "Tanda semua hadir",
      attendanceQrTitle: "Imbas QR Kehadiran", attendanceQrInfo: "Ahli boleh imbas kod ini (log masuk diperlukan) untuk menanda diri hadir.",
      noUnits: "Tiada unit dengan ahli ditemui untuk akaun anda.", noToken: "Tiada token. Sila imbas QR sah.", loading: "Merekod kehadiran...", recording: "Sesi dibuka. Tandakan kehadiran atau tunjukkan QR.", networkError: "Ralat rangkaian.",
    },
    reportPageTitle: "Laporan SU/NSU", reportPageSubtitle: "Laporan mingguan & projek, dipaut terus ke sesi kehadiran berkaitan.",
    reportTabs: { weekly: "Laporan Mingguan", project: "Laporan Projek" }, reportLinkSession: "Lihat sesi →", reportUploadPrompt: "Pra-program: muat naik Kertas Kerja. Pasca-program: pilih projek di atas + muat naik Laporan Impak & isi maklumat.", reportNoAttachment: "Tiada rekod lagi.",
    reportSelectSessionPlaceholder: "— Paut sesi kehadiran (pilihan) —", reportProjectOptionPrefix: "Pasca: ", reportNewProjectPlaceholder: "— Projek baharu (pra-program) —",
    reportTimePlaceholder: "Masa (cth 2.30-4.30 ptg)", reportActivityPlaceholder: "Aktiviti / laporan ringkas", reportPaperLabel: "Kertas Kerja (pra)", reportImpactLabel: "Laporan Impak (pasca)", reportFinancePlaceholder: "Ringkasan kewangan (RM)", reportStrengthPlaceholder: "Kekuatan", reportWeaknessPlaceholder: "Kelemahan / penambahbaikan", reportSubmitReview: "Hantar untuk Semakan", reportSubmit: "Hantar", reportNoRecords: "Tiada rekod lagi.", reportAttendanceLabel: "Kehadiran", reportViewSession: "Lihat sesi →", reportAttachmentLabel: "· 📎 lampiran", loading: "Sedang memuat...", suNsuOnly: "Hanya untuk SU / NSU.", sessionLabel: "Perjumpaan",
    transferTitle: "Pendaftaran Unit Kokurikulum", transferSubtitle: "Daftar satu unit bagi setiap bahagian: Sukan/Permainan (SP), Kelab/Persatuan (KP) dan Badan Beruniform (BU).",
    daftarUnit: {
      formTitle: "Borang Pendaftaran Unit", info: "Pilih satu unit bagi setiap bahagian. Pendaftaran terus berkuat kuasa selagi unit belum penuh. Selepas didaftar, pendaftaran ditutup.",
      lockedTitle: "Anda telah berdaftar", lockedBody: "Pendaftaran unit ditutup. Hubungi pentadbir jika perlu membuat perubahan.",
      full: "penuh", closed: "ditutup", noLimit: "tiada had", registered: "Sudah berdaftar",
      confirm: "Saya sahkan pilihan ini. Selepas dihantar, unit tidak boleh ditukar.", submit: "Daftar", submitting: "Mendaftar…", networkError: "Ralat rangkaian",
    }, transferCurrentUnits: "Unit Semasa (T6)", transferHistory: "Sejarah Permohonan",
    transferFormTitle: "Borang Permohonan Pertukaran", transferTypeLabel: "Jenis Kokurikulum", transferNewUnitLabel: "Unit Baru", transferReasonLabel: "Sebab (pilihan)",
    transferReasonPlaceholder: "cth: konflik jadual", transferSubmit: "Hantar Permohonan", transferPending: "Permohonan sedang menunggu kelulusan", transferPendingNotice: "Anda perlu menunggu keputusan permohonan semasa sebelum menghantar lagi.", transferNetworkError: "Ralat rangkaian.",
    transferCurrentUnit: "Unit semasa:", transferRegister: "Daftar", transferChange: "Tukar", transferNoRequest: "Tiada permohonan lagi.", transferNoAdvisor: "Tiada penasihat ditetapkan untuk kategori ini. Sila hubungi pentadbir.", transferExample: "cth: konflik jadual", transferWaitingNotice: "Sila tunggu kelulusan guru sebelum memohon lagi.", transferConfirmReplace: "Saya faham unit semasa akan diganti dan jawatan akan diset semula kepada 'Ahli Aktif' selepas diluluskan.", transferApplyInfo: "Mohon pertukaran unit anda dan tunggu kelulusan guru.", transferUnitsOnlyWithAdvisor: "Hanya unit dengan guru penasihat disenaraikan.", transferSelectUnitPlaceholder: "— Pilih unit —", transferUnitNotRegistered: "Belum berdaftar",
    scanPageTitle: "Check-in Kehadiran", scanLoading: "Memuatkan...", scanNoToken: "Tiada token. Sila imbas QR sah.", scanNetworkError: "Ralat rangkaian.", scanCheckinTitle: "Check-in Kehadiran", scanBack: "← Kembali",
    positionTitle: "Jawatan Ahli (T6)", positionSubtitle: "Cadangkan jawatan tertinggi ahli unit. Cadangan dihantar untuk pengesahan guru sebelum markah PAJSK dikemas kini.", positionRestricted: "Penetapan jawatan ahli hanya untuk Setiausaha (SU) / Naib Setiausaha (NSU).", positionNoMembers: "Tiada ahli unit ditemui.", positionSuggest: "Cadang", positionPending: "Menunggu", positionChoose: "— Pilih jawatan —", positionChooseFirst: "Sila pilih jawatan dahulu.", positionCurrent: "Jawatan semasa:", positionPendingHint: "Cadangan menunggu: ", positionNoUnitFound: "Tiada unit ahli ditemui untuk akaun anda.", positionSelectPrompt: "Pilih jawatan baru",
    unitSectionTitle: "Unit Kokurikulum Semasa (T6)", unitHistoryLink: "Sejarah", unitCurrentUnitLabel: "Unit semasa:", unitNotRegistered: "Belum berdaftar",
    unitSwitch: "Tukar", unitRegister: "Daftar", unitChange: "Tukar", unitSelectPlaceholder: "— Pilih unit —", unitReasonLabel: "Sebab / catatan (pilihan)", unitNotes: "Hanya unit yang mempunyai guru penasihat disenaraikan.", unitNoAdvisorMessage: "Tiada unit dengan guru penasihat ditemui untuk kategori ini. Sila hubungi pentadbir.", unitConfirmReplace: "Saya faham unit semasa akan diganti, dan jawatan akan diset semula kepada 'Ahli Aktif' selepas diluluskan.", unitPendingNotice: "Permohonan dihantar — menunggu kelulusan guru.", unitDialogTitleRegister: "Daftar Unit", unitDialogTitleChange: "Pertukaran Unit", unitRequestSuccess: "Permohonan dihantar. Sila tunggu kelulusan guru.", unitRequestPending: "Menunggu kelulusan", unitCancel: "Batal", unitApplyInfo: "Setiap kategori hanya satu unit. Permohonan perlu kelulusan guru sebelum unit dikemas kini.",
  },
  guru: {
    dashboardTitle: "Dashboard Guru", position: "Jawatan", scopeSchool: "Skop: Seluruh Sekolah", scopeUnit: "Skop: Unit Seliaan",
    linkMembers: "👥 Senarai Ahli & Jawatan", linkAttendance: "🗓️ Kehadiran Perjumpaan", linkAnalytics: "📊 Lihat Analitik", linkSelection: "🏆 Pilih Pelajar untuk Pertandingan",
    cardStudents: "Pelajar Diselia", cardPending: "Menunggu Tindakan", cardClub: "Kelab/Persatuan", cardSport: "Sukan/Permainan", cardUniform: "Badan Beruniform", cardService: "Unit Perkhidmatan",
    statusPilihan: "Status Pilihan Unit T6", noMembers: "Tiada ahli dalam unit seliaan.",
    expandAll: "Buka Semua", collapseAll: "Tutup Semua", colUnit: "Unit",
    verifiedDocs: "Dokumen Laporan Disahkan", noVerifiedDocs: "Tiada laporan disahkan lagi.", weekly: "Mingguan", project: "Projek",
    membersTitle: "Senarai Nama Ahli", membersSub: "Tetapkan jawatan ahli menggunakan menu di setiap baris.", unitCount: "unit", memberCount: "ahli",
    colName: "Nama", colClass: "Kelas", colCurrentPos: "Jawatan Semasa", colMark: "Markah", colSetPos: "Tetapkan Jawatan", setPos: "Tetapkan",
    attendanceTitle: "Kehadiran Perjumpaan", attendanceSub: "Senarai kehadiran pelajar bagi setiap perjumpaan unit seliaan anda.", noSessions: "Tiada sesi perjumpaan direkod lagi.", meeting: "Perjumpaan", noAttendance: "Tiada rekod kehadiran untuk sesi ini.",
    butiranPelajar: {
      colLabel: "Butiran Pelajar", statusPending: "Belum Disahkan", statusApproved: "Disahkan",
      confirmBtn: "Sahkan", confirming: "Mengesahkan…", networkError: "Ralat rangkaian.",
      notAllowed: "Hanya Ketua GP/Penolong Ketua GP unit ini boleh mengesahkan.",
    },
    livePending: {
      title: "Menunggu Tindakan (Langsung)", updatedAt: "Dikemas kini:", autoOn: "Auto: ON", autoOff: "Auto: OFF",
      loading: "Memuatkan…", noItems: "✓ Tiada item menunggu tindakan.", total: "jumlah",
      labels: {
        pencapaian: "Pencapaian", aktivitiLuar: "Aktiviti Luar", pertukaran: "Pertukaran Unit",
        laporanMingguan: "Laporan Mingguan", laporanProjek: "Laporan Projek",
        sesiKehadiran: "Sesi Kehadiran", cadanganJawatan: "Cadangan Jawatan",
      },
    },
    reviewPanel: {
      networkError: "Ralat rangkaian", emptyAll: "🎉 Tiada item menunggu tindakan. Semua telah disemak.",
      unitTransferTitle: "Permohonan Pertukaran Unit", positionSuggestionTitle: "Cadangan Jawatan Tertinggi",
      achievementTitle: "Pencapaian Menunggu Pengesahan", externalActivityTitle: "Aktiviti Luar Menunggu Pengesahan",
      attendanceSessionTitle: "Sesi Kehadiran Belum Disahkan",
      weeklyReportTitle: "Laporan Mingguan", projectReportTitle: "Laporan Projek",
      approve: "Lulus", reject: "Tolak", confirm: "Sahkan", query: "Kuiri",
      rejectReasonPrompt: "Sebab penolakan (pilihan):", queryCommentPrompt: "Komen kuiri:",
      evidenceComplete: "Eviden lengkap (surat + sijil)", evidenceIncomplete: "⚠ Eviden tidak lengkap",
      marksPlaceholder: "Markah", aiSuggestTitle: "Markah dicadang AI mengikut peringkat (rubrik §5.5). Boleh laras sebelum sahkan.",
      viewEvidence: "📎 Lihat eviden", viewLetter: "📎 Surat", viewCert: "📎 Sijil", noEvidence: "Tiada eviden — sila kuiri pelajar",
      viewAttendance: "Semak kehadiran", hideAttendance: "Tutup senarai", present: "hadir", absent: "Tidak hadir", meeting: "Perjumpaan",
      reviewFirst: "Semak eviden dahulu sebelum mengesahkan",
      reviewEvidenceLink: "Semak eviden & sahkan →",
    },
    cadanganAiPanel: {
      title: "🤖 Cadangan AI", pendingCountTpl: "{n} menunggu", sortNewest: "Terkini dahulu", sortOldest: "Terlama dahulu",
      sortAriaLabel: "Susun ikut tarikh",
      descPrefix: "Cadangan dijana oleh EzKokoT6 AI. Tiada markah, kelulusan atau e-Cert berubah sehingga anda",
      descBold: "luluskan", descSuffix: "di sini.",
      emptyState: "Tiada cadangan AI menunggu kelulusan.", suggestedLabel: "Cadang:",
      approveBtn: "Luluskan", rejectBtn: "Tolak", rejectPrompt: "Sebab penolakan (pilihan):", networkError: "Ralat rangkaian",
      jenis: { unitTransfer: "Pertukaran Unit", achievement: "Pengesahan Pencapaian", recalc: "Kira Semula Markah", ecert: "Jana e-Cert" },
    },
    senaraiAhliTabs: { tabsAriaLabel: "Unit seliaan", marksComputed: "markah dikira", marksNotYet: "belum ada markah", downloadForm: "⬇ Borang Rumusan Markah (Excel)" },
    jawatanAssign: { placeholder: "— Tetapkan —", assignTitle: "Tetapkan jawatan", networkError: "Ralat rangkaian." },
    pemilihan: {
      back: "← Kembali ke Dashboard", title: "Pilih Pelajar untuk Pertandingan / Sukan",
      subtitle: "Pilih pelajar mewakili pada peringkat Zon/Daerah, Negeri, Kebangsaan atau Antarabangsa. Setiap pilihan mencipta penyertaan Menunggu Pengesahan — markah & e-Cert diberi selepas surat & sijil dimuat naik dan disahkan.",
      noStudents: "Tiada pelajar dalam skop seliaan anda.",
      detailsTitle: "Butiran Pertandingan", competitionName: "Nama Pertandingan / Sukan",
      competitionNamePlaceholder: "cth: Kejohanan Bola Tampar MSSD",
      level: "Peringkat", dateOptional: "Tarikh (pilihan)",
      selectStudents: "Pilih Pelajar", selectedSuffix: "dipilih", searchPlaceholder: "Cari nama / kelas / sukan…",
      selectAll: "Pilih semua", noMatch: "Tiada pelajar sepadan.", submitBtnTpl: "Pilih {n} Pelajar", submittingBtn: "Memproses…",
      footerNote: "Penyertaan akan berstatus “Menunggu Pengesahan”. Markah peringkat diberi selepas sijil disahkan.",
      errNameRequired: "Masukkan nama pertandingan.", errNoSelection: "Pilih sekurang-kurangnya seorang pelajar.",
      errGeneric: "Ralat memproses.", networkError: "Ralat rangkaian.",
      levels: { zonDaerah: "Zon/Daerah", daerah: "Daerah", negeri: "Negeri", kebangsaan: "Kebangsaan", antarabangsa: "Antarabangsa" },
      bahagian: { Kelab: "KP — Kelab/Persatuan", Uniform: "BU — Badan Beruniform", Sukan: "SP — Sukan/Permainan", Perkhidmatan: "UP — Unit Perkhidmatan" },
      allUnits: "Semua unit", noUnitInSection: "Tiada pelajar dalam bahagian ini bagi skop anda.",
    },
  },
  admin: {
    dashboardTitle: "Dashboard Pentadbir", students: "Pelajar", teachers: "Guru", userAccounts: "Akaun Pengguna", kokoRecords: "Rekod Kokurikulum",
    genderDist: "Taburan Jantina", noDemographics: "Data demografi belum dilengkapkan. Sila kemas kini melalui modul Demografi.", male: "Lelaki", female: "Perempuan",
    quickActions: "Tindakan Pantas",
    actManageStudents: "Urus Pelajar", actAddStudent: "➕ Tambah Pelajar", actAddTeacher: "➕ Tambah Guru", actImport: "Import Data (CSV/Excel)",
    actFormula: "Tetapan Formula Markah", actDemographics: "Kemas Kini Demografi", actManageTeachers: "Urus Guru & Penasihat", actAttendance: "Kehadiran (Setiap Perjumpaan)",
    actCertTemplate: "Templat e-Cert", actAnalytics: "📊 Analitik Keseluruhan", seeAlso: "Lihat juga:", teacherView: "Pandangan Guru", studentView: "Pandangan Pelajar",
    pelajarTitle: "Urus Pelajar", pelajarSub: "Senarai pelajar T6 (markah, nama, kelab, sukan, badan beruniform terkini). Klik Butiran untuk paparan penuh & muat turun PDF setiap pelajar.", downloadAll: "⬇ Muat turun semua (Excel)",
    actRawData: "Muat Turun Raw Data (Excel)", actKohort: "Pengurusan Kohort", actJawatanBelum: "Jawatan Belum Ditag",
    actRumusan: "Rumusan Markah Kokurikulum",
    rumusan: {
      title: "Rumusan Markah Kokurikulum",
      subtitle: "Analitik markah & gred setiap bahagian, unit dan kelas. Muat turun Borang Rumusan Markah (Excel) — satu helaian setiap unit, ikut format borang rasmi.",
      bahagian: "Bahagian", kelas: "Kelas", all: "Semua", filter: "Tapis",
      download: "⬇ Muat turun Excel", byBahagian: "Ikut Bahagian", byUnit: "Ikut Unit", byKelas: "Ikut Kelas", overall: "Keseluruhan",
      members: "Bil Ahli", average: "Purata", unit: "Unit", form: "Borang", noData: "Tiada data untuk penapis ini.",
      bonusNote: "Unit Perkhidmatan ialah markah bonus (ekstra) — tidak dikira dalam purata & taburan gred.",
      kohort: "Kohort", allKohort: "Semua kohort", current: "semasa", gps: "GPS",
      gpsCurrent: "GPS Semasa", gpsByYear: "GPS Mengikut Tahun (Kohort)",
      gpsNote: "GPS (Gred Purata Sekolah) = Σ(bilangan gred × nilai) ÷ jumlah bergred, dengan A=1, B=2, C=3, D=4, E=5. Makin rendah makin baik (1.00 = semua A).",
      students: "pelajar",
    },
    rawData: {
      title: "Muat Turun Raw Data (Excel)",
      subtitle: "Keluarkan data keseluruhan semua pelajar dalam format borang PAJSK kelas — satu fail Excel, satu tab setiap kelas.",
      button: "⬇ Muat turun Raw Data (Excel)", contentsTitle: "Kandungan fail",
      formatNote: "Setiap tab: Badan Beruniform, Kelab / Persatuan, Sukan / Permainan dan Ekstra Kurikulum (unit, kehadiran, jawatan, penglibatan, pencapaian, projek), diikuti markah PAJSK sistem, markah keseluruhan, gred dan analisis kelas.",
      students: "pelajar", sheets: "tab kelas",
    },
    colUnits: "Kelab / Sukan / BB / Perkhidmatan", colPajsk: "PAJSK T6", colStatus: "Status", colActions: "Tindakan", detail: "Butiran", edit: "Edit",
    pelajarDetail: {
      backToList: "← Senarai Pelajar", downloadPdf: "⬇ Muat turun PDF", viewPdf: "👁 Papar PDF", attendanceLabel: "Kehadiran",
      participationTitle: "Penyertaan & Markah (T6)", notRegistered: "Belum berdaftar dalam mana-mana unit.", totalLabel: "Jumlah",
      breakdownTitle: "Pecahan Markah PAJSK (T6)", breakdownNote: "Purata setiap komponen bagi 2 bidang terbaik yang dikira, ditambah markah ekstra.", assessmentComponent: "Komponen Pentaksiran", marksCol: "Markah",
      achievementsTitle: "Pencapaian & Aktiviti",
    },
    back: "← Kembali", backToGuru: "← Kembali ke Urus Guru", backToPelajarList: "← Kembali ke Senarai Pelajar", backToDashboard: "← Kembali ke Dashboard",
    analitikPage: { title: "Analitik Keseluruhan Kohort", subtitle: "Gred, markah, kehadiran, pencapaian, projek, laporan & demografi seluruh sekolah." },
    demografiPage: { subtitle: "Lengkapkan Jantina, Kaum & Agama pelajar untuk analitik demografi.", colGender: "Jantina", colRace: "Kaum", colReligion: "Agama" },
    guruPage: { title: "Urus Guru & Guru Penasihat", subtitle: "Tetapkan jawatan kokurikulum dan unit seliaan (Kelab/Sukan/Badan Beruniform) setiap guru. Hanya unit dengan guru penasihat boleh dipohon oleh pelajar." },
    guruClient: {
      statusAktif: "Aktif", unitDiselia: "Unit Diselia (Kelab / Sukan / Badan Beruniform / Perkhidmatan)",
      noUnitAssigned: "Tiada unit ditugaskan. Guru ini tidak dapat melihat/mengesahkan mana-mana pelajar.",
      unitNamePlaceholder: "Nama unit (cth: Kelab Komputer)", addUnit: "➕ Tambah unit",
      deleteConfirmTpl: `Padam guru "{nama}"?\n\nTindakan ini KEKAL dan akan memadam akaun log masuk guru serta penugasan unitnya. Tidak boleh dibatalkan.`,
      deleteFailed: "Gagal memadam guru.", saved: "✓ Disimpan", save: "Simpan", deleteBtn: "Padam", deleting: "Memadam…",
    },
    guruTambahPage: { title: "Tambah Guru Baharu", subtitle: "Daftarkan guru/guru penasihat baharu beserta jawatan kokurikulum dan unit seliaan. Sistem akan mencipta akaun log masuk untuk guru ini secara automatik." },
    guruForm: {
      fullName: "Nama penuh *", fullNamePlaceholder: "cth: Cikgu Ahmad bin Ali", email: "Email (untuk log masuk) *", emailPlaceholder: "cikgu@sekolah.edu.my",
      icOptional: "No. IC (pilihan)", icPlaceholder: "12 digit", position: "Jawatan Kokurikulum *",
      unitHint: "Guru hanya boleh melihat & mengesahkan pelajar dalam unit yang ditugaskan di sini. Boleh tambah lebih daripada satu unit.",
      credentialNote: "Akaun log masuk dicipta automatik (username = email). Kata laluan unik dijana dan dipaparkan sekali sahaja selepas simpan; guru mesti menukarnya semasa log masuk pertama.",
      credentialReveal: "🔑 Kata laluan dipaparkan SEKALI sahaja — salin & berikan kepada guru.", usernameLabel: "Username", passwordLabel: "Kata laluan",
      copyCredentials: "Salin kredensial", submitAdd: "Tambah Guru", submitting: "Menyimpan…",
      addSuccess: "Guru berjaya ditambah.", addFailed: "Gagal menambah guru.",
    },
    importPage: { title: "Import Data (CSV/Excel)", subtitle: "Muat naik fail PAJSK (pelajar) atau borang pendaftaran Guru. No. IC dibaca sebagai teks (digit penuh dikekalkan). Rekod sedia ada dikemas kini (upsert)." },
    importClient: {
      kohortLabel: "Kohort", kohortHint: "Pelajar baharu dalam fail ini ditag dengan kohort ini (cth STPM 2028). Pelajar sedia ada kekal dalam kohort asal.",
      pajskTab: "PAJSK (Pelajar)", guruTab: "Pendaftaran Guru",
      choosePajskInfo: "Fail PAJSK dipratonton dahulu — perbezaan dipaparkan sebelum apa-apa markah berubah.",
      guruUpsertInfo: "Rekod guru dikemas kini terus (upsert).",
      previewBtn: "Pratonton Perbezaan", uploadBtn: "Muat Naik & Import", processing: "Memproses...", previewTitle: "Pratonton Perbezaan",
      totalRecords: "Jumlah rekod", newLabel: "Baharu", changedLabel: "Berubah", unchangedLabel: "Tiada perubahan",
      warningPrefix: "⚠️ Amaran: Pengesahan akan menulis", warningWillRecalcTpl: "{n1} rekod dan mengira semula markah {n2} pelajar",
      warningSuffix: "Operasi ini mengubah markah ramai pelajar sekaligus dan tidak boleh dibatalkan secara automatik.",
      studentCol: "Pelajar", statusCol: "Status", changesCol: "Perubahan", parseWarningsTpl: "{n} amaran parsing (rekod bermasalah dilangkau).",
      cancel: "Batal", confirmImport: "Sahkan & Import + Kira Semula", confirming: "Mengesahkan...",
      importDoneTpl: "✓ Import selesai: {ok}/{total} rekod ditulis", recalcedTpl: "; {n} pelajar dikira semula.",
      warningsCountTpl: "{n} amaran", historyTitle: "Histori Import (Audit)", noHistory: "Tiada rekod import lagi.",
      dateCol: "Tarikh", fileCol: "Fail", typeCol: "Jenis", recordsCol: "Rekod", newChangedCol: "Baharu / Berubah",
      pelajarBaruTab: "Pelajar Baharu (Tanpa Unit)",
      pelajarBaruInfo: "Cipta akaun pelajar baharu (Nama/Kelas/No.IC sahaja) — pelajar daftar Kelab/Sukan/Badan Beruniform/Unit Perkhidmatan sendiri selepas log masuk pertama, tertakluk kelulusan guru/admin.",
      pelajarBaruWarningTpl: "Pengesahan akan cipta {n} akaun pelajar baharu. Log masuk kali pertama: No. IC sebagai nama pengguna DAN kata laluan (wajib tukar kata laluan selepas log masuk). Tiada unit atau markah PAJSK dicipta — pelajar daftar sendiri kemudian, tertakluk kelulusan guru/admin.",
      noFileSelected: "Sila pilih fail Excel/CSV dahulu (klik \"Choose File\" di atas).",
    },
    kehadiranPage: {
      title: "Kehadiran — Setiap Perjumpaan", subtitle: "Klik mana-mana baris untuk melihat senarai nama hadir/tidak hadir.",
      totalMeetings: "Jumlah Perjumpaan", avgAttendance: "Purata Kehadiran", notVerified: "Belum Disahkan",
      unitLabel: "Unit", allUnits: "Semua unit", typeLabel: "Jenis", allTypes: "Semua", filterBtn: "Tapis",
      resetBtn: "Reset", listTitle: "Senarai Perjumpaan", noSessions: "Tiada sesi kehadiran untuk tapisan ini.",
      clickToFilter: "Klik untuk papar sesi belum disahkan sahaja", showAllBtn: "← Papar Semua",
      listUnverified: "belum disahkan (semua tarikh)", listAllDates: "semua tarikh", listThisDate: "Papar tarikh dipilih sahaja", listShowAllDates: "Papar semua tarikh →",
      dailyTitle: "Ringkasan Kehadiran Harian", dailyDate: "Tarikh", dailyShow: "Papar", dailyToday: "Hari ini",
      dailyCopy: "Salin", dailyCopyAll: "Salin semua (WhatsApp)", dailyCopied: "Disalin", dailyTotal: "JUMLAH", dailyMeeting: "Perjumpaan", dailyUnits: "unit", dailyOverall: "Kehadiran keseluruhan",
      dailyNone: "Tiada perjumpaan direkod pada tarikh ini.", dailySessions: "sesi", dailyPresent: "hadir",
      dailyNoMeeting: "Tiada perjumpaan",
    },
    kehadiranTable: {
      colUnit: "Unit", colType: "Jenis", colMeeting: "Perjumpaan", colDate: "Tarikh", colPresent: "Hadir",
      colPercent: "%", colStatus: "Status", meeting: "Perjumpaan", loading: "Memuatkan…", presentCount: "hadir",
      noAttendanceRecords: "Tiada rekod kehadiran ditanda.", failedDetail: "Gagal memuat butiran.", present: "✓ Hadir", absent: "✗ Tidak Hadir",
    },
    editPelajarPage: { title: "Edit Pelajar", subtitle: "Kemas kini maklumat profil pelajar. No. IC (username log masuk) tidak boleh diubah. Markah PAJSK & unit kokurikulum diuruskan melalui modul berkaitan / import." },
    pelajarForm: {
      fullName: "Nama penuh *", icNoDisabled: "No. IC (tidak boleh diubah)", classT6: "Kelas T6", role: "Peranan",
      gender: "Jantina", race: "Kaum", religion: "Agama", email: "Email", phone: "No. Telefon", accountActive: "Akaun aktif (boleh log masuk)",
      done: "Selesai", saveChanges: "Simpan Perubahan", saving: "Menyimpan…",
      updateSuccess: "Maklumat dikemas kini.", updateFailed: "Gagal mengemas kini.",
    },
    tambahPelajarPage: { title: "Tambah Pelajar Baharu", subtitleBefore: "Daftarkan pelajar T6 baharu secara individu. Sistem akan mencipta akaun log masuk (No. IC) secara automatik. Untuk kemasukan pukal, gunakan", subtitleLink: "Import Data" },
    tambahPelajarForm: {
      icForLogin: "No. IC (untuk log masuk) *", classPlaceholder: "cth: T6 Atas Sains 1", emailOptional: "Email (pilihan)", phoneOptional: "No. Telefon (pilihan)",
      credentialNote: "Akaun log masuk dicipta automatik (username = No. IC). Kata laluan unik dijana dan dipaparkan sekali sahaja selepas simpan; pelajar mesti menukarnya semasa log masuk pertama. Markah PAJSK & unit kokurikulum boleh dilengkapkan kemudian melalui import atau modul berkaitan.",
      addSuccess: "Pelajar berjaya ditambah.", addFailed: "Gagal menambah pelajar.",
      credentialReveal: "🔑 Kata laluan dipaparkan SEKALI sahaja — salin & berikan kepada pelajar.",
      usernameLabel: "Username", passwordLabel: "Kata laluan", copyCredentials: "Salin kredensial",
      submitAdd: "Tambah Pelajar", submitting: "Menyimpan…",
    },
    sijilPage: { title: "Templat e-Cert", subtitle: "Suai institusi, tajuk sijil, nama & jawatan penandatangan, serta teks cop." },
    sijilTabs: { template: "Templat e-Cert", program: "e-Cert Program", signature: "Tandatangan Pengesah" },
    sijilTandatangan: {
      subtitle: "Muat naik imej tandatangan pengesah. Ia dicetak di atas garisan tandatangan pada setiap e-Cert.",
      current: "Tandatangan semasa", none: "Belum ada tandatangan dimuat naik. e-Cert akan dicetak dengan garisan kosong.",
      choose: "Pilih imej tandatangan", hint: "PNG berlatar telus paling sesuai. PNG atau JPG, maksimum 300KB.",
      tooBig: "Saiz imej melebihi 300KB.", wrongType: "Hanya fail PNG atau JPG dibenarkan.",
      save: "Simpan Tandatangan", saving: "Menyimpan…", remove: "Buang Tandatangan",
      removeConfirm: "Buang tandatangan pengesah? e-Cert seterusnya akan dicetak tanpa tandatangan.",
      preview: "Pratonton e-Cert",
      programNote: "Tandatangan ini milik penandatangan dalam Templat e-Cert. e-Cert Program yang menggunakan penandatangan lain dicetak tanpa tandatangan.",
    },
    ecertProgram: {
      subtitle: "Jana e-Cert untuk pelajar Tingkatan 6 (dari mana-mana sekolah) yang menyertai program anjuran kolej.",
      noSaveMode: "Mod tanpa simpan: e-Cert dijana terus sebagai PDF dan tiada rekod disimpan. Tetapkan No. Siri bermula sendiri (sistem tidak menyemak nombor yang pernah digunakan). Simpanan & nombor automatik aktif selepas pentadbir DB menjalankan scripts/manual-migration-ecert-program.sql.",
      startNumber: "No. Siri bermula", generatePdf: "Jana e-Cert (PDF)",
      signerName: "Nama Penandatangan", signerPosition: "Jawatan Penandatangan",
      programName: "Nama Program", date: "Tarikh Program", level: "Peringkat Program", levels: ["Zon", "Negeri", "Kebangsaan"],
      venue: "Tempat (pilihan)", serialYear: "Tahun No. Siri",
      students: "Pelajar (Nama / No. KP)", studentHint: "Taip sekurang-kurangnya 3 aksara, kemudian klik nama untuk memilih",
      searching: "Mencari...", minChars: "Masukkan sekurang-kurangnya 3 aksara.", noResults: "Tiada murid T6 dijumpai.",
      resultsCapped: "Menunjukkan 20 hasil pertama — perhalusi carian.", alreadyIn: "dipilih", noneChosen: "Belum ada pelajar dipilih.",
      remove: "Buang", role: "Peranan", roles: ["Peserta", "AJK", "Fasilitator", "Urus Setia"],
      saveGenerate: "Simpan & Jana e-Cert", saving: "Menyimpan...",
      previewTitle: "Pratonton", previewStudent: "[ Nama Pelajar ]", previewIc: "[ No. KP ]",
      previewProgram: "[ Nama Program ]", previewOf: "Pratonton pelajar",
      savedPrograms: "Program Tersimpan", noPrograms: "Belum ada program.", participants: "peserta",
      viewParticipants: "Lihat peserta", hideParticipants: "Tutup", addStudents: "Tambah pelajar", adding: "Menambah...",
      colName: "Nama", colIc: "No. KP", colSchool: "Sekolah", colRole: "Peranan", colSerial: "No. Siri",
      noParticipants: "Belum ada peserta.", removeSelected: "Buang dipilih",
      confirmRemove: "Buang peserta dipilih? No. Siri e-Cert mereka akan dibatalkan.",
      generateAll: "📄 PDF semua", generateOne: "PDF", deleteProgram: "Padam",
      confirmDeleteProgram: "Padam program ini beserta semua peserta & No. Siri e-Cert? Tindakan ini tidak boleh dibatalkan.",
    },
    sijilClient: {
      instName: "Nama Institusi", certTitle: "Tajuk Sijil", signerName: "Nama Penandatangan", signerPosition: "Jawatan Penandatangan", stampText: "Teks Cop (pilihan)",
      saveTemplate: "Simpan Templat", saving: "Menyimpan...", previewTitle: "Pratonton", previewStudent: "[ Nama Pelajar ]", previewActivity: "[ Nama Aktiviti ]",
      previewIc: "[ No. KP · Kelas ]", previewLevel: "[ Peringkat · Markah PAJSK ]", previewDate: "[ Tarikh ]", previewSerial: "[ No. Siri ]",
    },
    tetapanPage: { title: "Tetapan Formula Markah", subtitle: "Konfigur nilai markah jawatan & peringkat supaya selaras pekeliling PAJSK semasa." },
    hadUnit: {
      title: "Had Ahli Unit (SP / KP / BU)", sub: "Tetapkan bilangan ahli maksimum setiap unit bagi satu kohort. Kosong = tiada had; 0 = unit ditutup.",
      kohort: "Kohort", show: "Papar", unit: "Unit", members: "Ahli", limit: "Had", save: "Simpan Had", saving: "Menyimpan…",
      noLimit: "tiada had", networkError: "Ralat rangkaian",
      current: "semasa", next: "seterusnya", other: "Kohort lain", copyFrom: "Salin had daripada",
      copied: "Had disalin — semak dan tekan Simpan Had.",
    },
    tetapanClient: { saveSettings: "Simpan Tetapan", saving: "Menyimpan..." },
  },
  kehadiranGuru: {
    navGuru: "Kehadiran Saya",
    navAdmin: "Kehadiran Guru",
    guruTitle: "Kehadiran Saya (Guru)",
    guruSub: "Isi kehadiran anda bagi setiap perjumpaan unit seliaan. Kehadiran dikira selepas disahkan Admin.",
    summaryTitle: "Ringkasan Kehadiran",
    presentVerified: "hadir disahkan",
    ofMeetings: "daripada {n} perjumpaan",
    pending: "menunggu semakan",
    notFilled: "belum diisi",
    datesTitle: "Tarikh hadir (disahkan)",
    noDates: "Tiada lagi",
    noUnits: "Anda belum ditugaskan ke mana-mana unit. Hubungi Admin.",
    listTitle: "Senarai Perjumpaan",
    colUnit: "Unit",
    colMeeting: "Perjumpaan",
    colDate: "Tarikh",
    colMyStatus: "Kehadiran Saya",
    colReview: "Semakan Admin",
    colAction: "Tindakan",
    present: "Hadir",
    absent: "Tidak Hadir",
    reasonPlaceholder: "Sebab tidak hadir",
    submit: "Hantar",
    resubmit: "Kemas kini",
    saving: "Menghantar…",
    notYet: "Belum diisi",
    notStarted: "Belum tiba tarikh",
    stPending: "Menunggu",
    stApproved: "Disahkan",
    stRejected: "Ditolak",
    adminNote: "Komen Admin",
    networkError: "Ralat rangkaian",
    adminTitle: "Kehadiran Guru",
    adminSub: "Semak dan sahkan kehadiran guru penasihat bagi setiap perjumpaan (kohort dipilih).",
    adminSummaryTitle: "Ringkasan Kehadiran Guru (hadir disahkan / perjumpaan)",
    colTeacher: "Guru",
    colTotal: "Jumlah",
    colPending: "Menunggu",
    colNotFilled: "Belum Isi",
    adminListTitle: "Rekod Kehadiran Guru",
    filterStatus: "Status",
    filterType: "Bahagian",
    allTypes: "Semua bahagian",
    all: "Semua",
    filterBtn: "Tapis",
    approve: "Sahkan",
    reject: "Tolak",
    approveSelected: "Sahkan Dipilih",
    rejectPrompt: "Sebab penolakan:",
    colNote: "Catatan",
    colReviewedAt: "Disemak",
    empty: "Tiada rekod.",
    noSessions: "Tiada perjumpaan direkod untuk unit anda dalam kohort ini.",
    fNeedAction: "Perlu diisi",
    noMatch: "Tiada perjumpaan untuk tapisan ini.",
    showing: "Papar {a}–{b} daripada {n}",
    prev: "‹ Sebelum",
    next: "Seterusnya ›",
  },
  laporan: {
    title: "Laporan SU/NSU", sub: "Laporan mingguan & laporan projek, dipaut terus ke sesi kehadiran berkaitan.", weekly: "Laporan Mingguan", project: "Laporan Projek", noRecords: "Tiada rekod lagi.", downloadVerified: "⬇ Muat turun dokumen disahkan", comment: "Komen",
    queriedTitle: "Dikuiri oleh guru — perlu dibetulkan", fixResubmit: "✏️ Betulkan & hantar semula",
    resubmitBanner: "Anda sedang membetulkan laporan yang dikuiri. Butiran asal telah diisi — betulkan mengikut komen guru, kemudian jana OPR dan hantar semula.",
    resubmitPhotosNote: "Gambar eviden perlu dimuat naik semula.", cancelFix: "Batal pembetulan",
    tabWeekly: "Laporan Mingguan", tabProject: "Laporan Projek", selectSessionOptional: "— Paut sesi kehadiran (pilihan) —", newProjectOption: "— Projek baharu (pra-program) —", projectNamePlaceholder: "Nama projek (untuk projek baharu)",
    projectPositionPlaceholder: "— Jawatan anda dalam projek —", projectLevelPlaceholder: "— Peringkat pelaksanaan projek —", projectUnitPlaceholder: "— Unit berkaitan projek —",
    workPlanLabel: "Kertas Kerja (pra)", impactReportLabel: "Laporan Impak (pasca)", financialSummaryPlaceholder: "Ringkasan kewangan (RM)", strengthPlaceholder: "Kekuatan", weaknessPlaceholder: "Kelemahan / penambahbaikan",
    submitForReview: "Hantar", networkError: "Ralat rangkaian", loading: "Sedang memuat...", attachmentWorkPlan: "📋 kertas kerja", attachmentImpactReport: "📊 laporan impak",
    reportTimePlaceholder: "Masa (cth 2.30-4.30 ptg)", reportActivityPlaceholder: "Aktiviti / laporan ringkas", reportProjectOptionPrefix: "Pasca: ", reportUploadPrompt: "Pra-program: muat naik Kertas Kerja. Pasca-program: pilih projek di atas + muat naik Laporan Impak & isi maklumat.",
    sessionLabel: "Perjumpaan", attachmentLabel: "· 📎 lampiran", reportAttendanceLabel: "Kehadiran", reportViewSession: "Lihat sesi →", suNsuOnly: "Hanya untuk SU / NSU.",
    positionLabel: "Jawatan dalam projek", sessionLinkLabel: "Sesi kehadiran berkaitan (pilihan)",
    opr: {
      intro: "Isi butiran & tambah gambar. Sistem akan menjana OPR (Laporan Satu Muka Surat) sebagai eviden. Semak OPR dahulu sebelum hantar untuk pengesahan guru penasihat.",
      timeLabel: "Masa", timePlaceholder: "cth 2.30 - 4.30 ptg", placeLabel: "Tempat", placePlaceholder: "cth Dewan Kuliah 1",
      objectiveLabel: "Objektif", objectivePlaceholder: "Objektif program / perjumpaan",
      activityLabel: "Aktiviti / pengisian program", activityPlaceholder: "Apa yang dijalankan (boleh tulis satu aktiviti setiap baris)",
      reflectionLabel: "Refleksi / rumusan", reflectionPlaceholder: "Kekuatan, kelemahan & cadangan penambahbaikan",
      photosLabel: "Gambar aktiviti", photosHint: "1 hingga 4 gambar (JPG/PNG). Gambar akan dikecilkan secara automatik.", removePhoto: "Buang",
      tooManyPhotos: "Maksimum 4 gambar.", needPhoto: "Sila tambah sekurang-kurangnya 1 gambar.",
      generate: "Jana OPR", generating: "Menjana OPR...", previewTitle: "Pratonton OPR", previewHint: "Semak semua butiran dan gambar. Jika perlu pembetulan, ubah borang dan jana semula.",
      openNewTab: "Buka OPR dalam tab baharu ↗", previewError: "Pratonton tidak dapat dipaparkan — sila buka OPR dalam tab baharu.",checkConfirm: "Saya telah menyemak OPR ini dan maklumatnya betul.",
      submit: "Hantar untuk pengesahan", submitting: "Menghantar...", edit: "Ubah butiran", staleNotice: "Borang telah diubah — sila jana semula OPR sebelum hantar.",
      projectLabel: "Projek", projectPlaceholder: "— Pilih projek yang anda di-tag —", noProject: "Anda belum di-tag sebagai SU/NSU bagi mana-mana projek. Laporan Projek hanya boleh diisi selepas guru penasihat men-tag anda.", projectUnits: "Unit terlibat",
      participantsLabel: "Peserta & jawatan", participantsHint: "AJK teras (ditetapkan guru) disenaraikan automatik. Tambah pelajar lain yang terlibat dan jawatan masing-masing. Markah projek diberi ikut jawatan selepas laporan disahkan guru.", setByTeacher: "ditetapkan guru", yourPosition: "Jawatan anda",
      searchStudent: "Cari nama atau kelas…", noMatch: "Tiada padanan.", removeParticipant: "Buang",
    },
    projekUrus: {
      title: "Projek", sub: "Cipta projek (boleh merentas pelbagai unit) dan tetapkan AJK teras. Hanya SU/NSU projek boleh menghantar Laporan Projek.",
      newTitle: "Projek baharu", nameLabel: "Nama projek", unitsLabel: "Unit terlibat", myUnits: "Unit seliaan anda", create: "Cipta projek", creating: "Mencipta...",
      empty: "Tiada projek lagi.", createdBy: "Dicipta oleh", reports: "Laporan", tagTitle: "AJK teras projek", tagHint: "Guru tetapkan Pengerusi, Naib Pengerusi, SU dan NSU. Jawatan lain diisi oleh SU/NSU dalam Laporan Projek. Markah jawatan diberi selepas laporan disahkan.", noTag: "Belum ada AJK ditetapkan.", addTag: "Tetapkan",
      searchStudent: "Cari nama atau kelas pelajar…", roleLabel: "Peranan", remove: "Buang", deleteProject: "Padam projek",
      confirmDelete: "Padam projek ini?", confirmRemoveTag: "Buang tag pelajar ini?", networkError: "Ralat rangkaian",
      editUnits: "Ubah", save: "Simpan", cancel: "Batal",
      saveAjk: "Simpan & sahkan AJK", saving: "Menyimpan...", unsaved: "Belum disimpan", saved: "AJK disimpan — pelajar telah dimaklumkan",
    },
    programKolej: {
      tab: "Program Kolej", tabProjek: "Projek Unit", sub: "Program kolej / luar yang diurus Admin. Pelajar yang dipilih menerima markah penglibatan ikut peringkat program bagi semua unit bidang (KP/SP/BU) — diambil yang tertinggi antara peringkat unit dan program.",
      newTitle: "Program baharu", nameLabel: "Nama program", dateLabel: "Tarikh", levelLabel: "Peringkat", collegeLevel: "Kolej",
      marks: "markah penglibatan", create: "Cipta program", creating: "Mencipta...", empty: "Tiada program lagi.", participants: "Pelajar terlibat",
      choose: "Pilih pelajar", close: "Tutup senarai", classFilter: "Kelas", allClasses: "Semua kelas", search: "Cari nama…",
      selectFiltered: "Pilih semua (ditapis)", clearFiltered: "Nyahpilih (ditapis)", selected: "dipilih",
      save: "Simpan pelajar & markah", saving: "Menyimpan...", unsaved: "Belum disimpan", edit: "Ubah", cancel: "Batal", delete: "Padam",
      confirmDelete: "Padam program ini? Markah penglibatan pelajar akan dikira semula.", networkError: "Ralat rangkaian",
      recalcNote: "Markah dikira semula di latar belakang — muat semula halaman pelajar selepas seketika.",
    },
    semakan: {
      title: "Laporan SU/NSU", sub: "Semua laporan mingguan & projek yang dihantar SU/NSU — lihat butiran, eviden dan sahkan atau kuiri.",
      all: "Semua", pending: "Menunggu", approved: "Disahkan", query: "Kuiri",
      by: "oleh", evidence: "Lihat eviden", workPlan: "Kertas kerja", approve: "Sahkan", queryBtn: "Kuiri", queryPrompt: "Komen kuiri:",
      commentBtn: "Tulis komen", editCommentBtn: "Ubah komen", commentPlaceholder: "Komen guru untuk laporan ini…", save: "Simpan", cancel: "Batal",
      openEvidenceFirst: "Buka & semak eviden dahulu sebelum sahkan ({n} belum dibuka)", evidenceChecked: "✓ Eviden telah dibuka — sahkan jika betul, kuiri jika salah",
      queryReasonLabel: "Sebab kuiri (akan dihantar kepada SU/NSU untuk dibetulkan)", queryReasonPlaceholder: "Cth: Gambar eviden tidak jelas / tarikh tidak sepadan / laporan tidak lengkap…",
      queryReasonRequired: "Sila nyatakan sebab kuiri", sendQuery: "Hantar kuiri kepada SU/NSU",
      empty: "Tiada laporan untuk tapisan ini.", notAllowed: "Tidak dibenarkan.", networkError: "Ralat rangkaian",
      position: "Jawatan", filterBtn: "Tapis", statusLabel: "Status", typeLabel: "Jenis laporan", approvedBy: "Disahkan oleh",
    },
  },
  insights: {
    title: "Analitik Pintar", badge: "AI · BERASASKAN DATA", footerNote: "Cerapan dijana automatik daripada data semasa (analitik berasaskan peraturan).",
    aiLabel: "Ringkasan AI", aiLoading: "Menjana ringkasan…",
    kpiPajskAvg: "Purata PAJSK T6", kpiGradeA: "Pelajar Gred A", kpiAvgAttendance: "Purata Kehadiran", kpiPendingActions: "Menunggu Tindakan",
    unitMarksSuffix: "/ 100 markah", studentsSuffix: "pelajar", noIssues: "Tiada isu dikesan. Semua metrik dalam keadaan baik.",
    avgHigh: (avg, pct) => `Purata markah PAJSK kohort ${avg}/100 — ${pct}% pelajar mencapai Gred A.`,
    avgLow: (avg) => `Purata markah PAJSK kohort ${avg}/100 (di bawah 40) — perlu pemantauan rapi.`,
    attendanceHighest: (unit, pct) => `Kehadiran tertinggi: ${unit} (${pct}%).`,
    attendanceLowest: (unit, pct) => `Kehadiran terendah: ${unit} (${pct}%) — di bawah 70%, disarankan intervensi.`,
    notSelected: (n) => `${n} rekod unit belum mempunyai pilihan T6 — ingatkan pelajar melengkapkan pendaftaran.`,
    pendingActionsText: (n) => `${n} item menunggu tindakan guru (pertukaran, cadangan jawatan, pencapaian, aktiviti, laporan).`,
  },
  analitik: {
    pageTitle: "Analitik Unit Seliaan", back: "← Kembali", scopeSchool: "Skop: Seluruh Sekolah",
    scopeUnit: (units) => `Skop: ${units}`, noUnit: "tiada unit",
    exportExcel: "⬇ Eksport Excel", exportPdf: "⬇ Eksport PDF",
    totalStudents: "Jumlah Pelajar", avgMark: "Purata Markah PAJSK", gradeAStudents: "Pelajar Gred A", avgAttendance: "Purata Kehadiran",
    gradeDist: "Taburan Gred (A–E)", achievementByLevel: "Pencapaian Mengikut Peringkat", attendanceByUnit: "Kehadiran Mengikut Unit (%)", projectReportStatus: "Status Laporan Projek",
    unitSelectionStatus: "Status Pilihan Unit T6", attendanceTrend: "Tren Kehadiran Mengikut Perjumpaan", weeklyReportCompliance: "Pematuhan Laporan Mingguan",
    total: "Jumlah", verified: "Disahkan", pending: "Pending", complianceRate: "Kadar Pematuhan",
    demographicsPrefix: "Demografi: ", crosstabTitle: "Jadual Silang: Jantina × Jenis Kokurikulum", gender: "Jantina",
    noChartData: "Tiada data untuk dipaparkan.", valueIn: "Nilai dalam",
    allSections: "Semua", sectionFilter: "Tapis mengikut bahagian",
  },
  bantuan: {
    subtitle: "Panduan ringkas penggunaan sistem EzKokoT6.",
    pelajar: {
      title: "Bantuan — Pelajar", back: "/pelajar",
      sections: [
        { h: "Dashboard", isi: ["Lihat markah PAJSK T6, gred, pecahan komponen (Kehadiran, Jawatan, Penglibatan, Pencapaian, Projek), dan carta markah."] },
        { h: "Pencapaian & Aktiviti", isi: ["Isi aktiviti peringkat kolej/aktiviti luar: nama, peringkat, tarikh, laporan ringkas + eviden.", "Aktiviti luar boleh menjana e-Cert selepas guru sahkan."] },
        { h: "Pendaftaran Unit", isi: ["Daftar satu unit bagi Sukan, Kelab/Persatuan dan Badan Beruniform melalui menu Pendaftaran Unit Kokurikulum; berkuat kuasa serta-merta selagi unit belum penuh.", "Unit tidak boleh ditukar selepas didaftar. Hubungi pentadbir jika perlu membuat perubahan.", "Unit Perkhidmatan (pilihan) didaftar dari Dashboard dan perlu kelulusan guru."] },
        { h: "e-Cert & Butiran Diri", isi: ["Jana e-Cert PDF untuk aktiviti yang diluluskan.", "Cetak Butiran Diri PDF dari dashboard."] },
        { h: "SU/NSU", isi: ["Menu Kehadiran (sesi + QR) dan Laporan (mingguan/projek) jika anda Setiausaha."] },
      ],
    },
    guru: {
      title: "Bantuan — Guru", back: "/guru",
      sections: [
        { h: "Semakan", isi: ["Dashboard memaparkan item Pending dalam skop seliaan anda.", "Lulus/Tolak pertukaran; Sahkan/Kuiri pencapaian, aktiviti luar, laporan & sesi kehadiran."] },
        { h: "Markah", isi: ["Pengesahan mengira semula markah PAJSK T6 pelajar secara automatik."] },
        { h: "Analitik", isi: ["Lihat & eksport analitik kehadiran, projek, laporan (dan demografi jika skop seluruh sekolah)."] },
      ],
    },
    admin: {
      title: "Bantuan — Pentadbir", back: "/admin",
      sections: [
        { h: "Import Data", isi: ["Muat naik Excel PAJSK/Guru; No. IC disimpan sebagai teks; rekod di-upsert."] },
        { h: "Tetapan", isi: ["Konfigur formula markah & templat e-Cert (penandatangan, tajuk, cop)."] },
        { h: "Demografi & Analitik", isi: ["Lengkapkan demografi pelajar; lihat & eksport analitik seluruh kohort."] },
      ],
    },
  },
  tukarKataLaluan: {
    title: "Tukar Kata Laluan",
    subtitleForced: "Sila tukar kata laluan lalai sebelum meneruskan.", subtitleUpdate: "Kemas kini kata laluan anda.",
    currentPassword: "Kata Laluan Semasa", newPassword: "Kata Laluan Baru", confirmPassword: "Sahkan Kata Laluan Baru",
    submit: "Tukar Kata Laluan", submitting: "Menyimpan...",
    mismatchError: "Pengesahan kata laluan tidak sepadan", networkError: "Ralat rangkaian",
  },
};

const en: Dict = {
  langName: { ms: "BM", en: "EN" },
  common: {
    kelab: "Club/Society", sukan: "Sports", uniform: "Uniformed Body", perkhidmatan: "Service Unit", pilihan: "optional",
    jawatan: "Position", peringkat: "Level", status: "Status",
    tingkatan5: "Form 5", tingkatan6: "Form 6", kembali: "Back", dashboard: "Dashboard",
    muatTurun: "Download", disahkan: "Verified", belumDisahkan: "Not Verified", hadir: "Present", tidakHadir: "Absent",
    statusBelumPilih: "Not Selected", statusMohonTukar: "Change Requested", statusKekal: "Retained",
    tiadaData: "No data",
    simpan: "Save", menyimpan: "Saving…", padam: "Delete", memadam: "Deleting…", batal: "Cancel",
    selesai: "Done", aktif: "Active", ralatRangkaian: "Network error.",
    kaum: { melayu: "Malay", cina: "Chinese", india: "Indian", lainLain: "Other" },
    agama: { islam: "Islam", buddha: "Buddhist", hindu: "Hindu", kristian: "Christian", lainLain: "Other" },
    jawatanKoko: {
      guruPenasihat: "Adviser Teacher", guruPemantau: "Monitoring Teacher", penolongKetuaGP: "Assistant Adviser Teacher", ketuaGP: "Head Adviser Teacher",
      penolongSU: "Deputy Co-curriculum Secretary", pemantauKUPP: "KUPP/Monitor", penyelaras: "Co-curriculum Coordinator",
      ketuaUnitKoko: "Head of Co-curriculum Unit",
    },
    subRolePelajar: { pelajar: "Regular student", su: "Secretary (SU)", nsu: "Deputy Secretary (NSU)" },
    perananUnit: { penasihat: "Adviser", ketuaPenasihat: "Head Adviser", penolongKetuaGP: "Deputy Head Adviser", pemantau: "Monitor (view only)" },
    sortToggle: { newest: "Newest first", oldest: "Oldest first", ariaLabel: "Sort by date" },
    modalClose: "Close",
  },
  pajsk: {
    kehadiran: "Attendance", jawatan: "Position", penglibatan: "Participation", pencapaian: "Achievement",
    projekJawatan: "Project — Position", projekPeringkat: "Project — Level", ekstra: "Extra-curricular (bonus)",
  },
  header: { roleStudent: "Student", roleTeacher: "Advisor Teacher", roleAdmin: "Administrator", help: "Help", logout: "Log Out", changePassword: "Change Password", notifications: "Notifications", theme: "Toggle light/dark mode", chatbot: "Chatbot" },
  chrome: {
    notifTitle: "Notifications", notifEmpty: "No notifications.",
    tindakanLabel: "Actions", tindakanTitle: "Items awaiting action", kohortLabel: "Cohort", kohortArkib: "archived",
    agentChat: {
      subtitle: "Co-curriculum assistant", inputPlaceholder: "Type a message…",
      sessionExpired: "Session expired. Please log in again.", genericError: "Sorry, something went wrong.",
      networkError: "Network error. Try again.", noAnswer: "(no answer)",
      proposalsSuffix: "proposal(s) sent for approval",
      greeting: {
        Pelajar: "Hi! I'm EzKokoT6 AI. Ask me about your PAJSK score, component breakdown, or your units.",
        Guru: "Hi! I'm EzKokoT6 AI. I can help check pending items, unit analytics, and draft approval suggestions.",
        Admin: "Hi! I'm EzKokoT6 AI. Ask me about cohort analytics, demographics, or pending actions.",
      },
      suggestions: {
        Pelajar: ["What's my PAJSK score?", "What's my attendance mark?", "Explain the PAJSK formula"],
        Guru: ["How many items await review?", "Show attendance analytics", "Explain the PAJSK formula"],
        Admin: ["How many items await action?", "Show demographic analytics", "School attendance analytics"],
      },
    },
  },
  login: {
    subtitle: "Form 6 Co-curriculum Management System", heading: "Log In",
    identifier: "MyKad (IC) Number", password: "Password",
    submit: "Log In", submitting: "Logging in...", loading: "Loading...",
    footer: "Choose your role, then log in.",
    failed: "Login failed", networkError: "Network error. Please try again.",
    roleLabel: "Log in as",
    roleAdmin: "Administrator", roleGuru: "Teacher", rolePelajar: "Student",
    identifierAdmin: "Username or Email",
    identifierGuru: "Email",
    identifierPelajar: "MyKad (IC) Number",
    placeholderAdmin: "e.g. admin",
    placeholderGuru: "e.g. teacher@school.edu.my",
    placeholderPelajar: "e.g. 080917074685",
    hintAdmin: "School administrator account — manage students, teachers, data imports & settings.",
    hintGuru: "Advisor & coordinator teachers — verify achievements, attendance & reports.",
    hintPelajar: "Use your MyKad (IC) number (12 digits, no dashes).",
    roleMismatch: "This is not a {role} account. Please choose the correct role.",
    forgotPassword: "Forgot your password? Please contact your school administrator to reset it.",
    showPassword: "Show password", hidePassword: "Hide password", welcome: "Welcome! Please sign in to continue.",
    highlights: ["Co-curricular attendance & activity records", "PAJSK marks calculated automatically", "OPR reports & teacher verification"],
  },
  pelajar: {
    welcome: "Welcome,", icNo: "IC No.:",
    linkAktiviti: "Achievements & Activities", linkEkstra: "Extra-Curricular", linkEkstraSemak: "Extra-Curricular Review", linkRekodDisahkan: "Verified Records", linkKehadiran: "Attendance", linkLaporan: "Reports", linkJawatan: "Member Positions", linkButiran: "⬇ Personal Details (PDF)",
    scoreT6: "PAJSK Score (F6)", systemComputed: "system-computed", pctT6: "CGPA Percentage", fullMarks100: "/ 100 full marks", fullMarks50: "/ 50 full marks",
    gred: "Grade", finalGrade: "final grade (A–E)",
    scoreT5: "PAJSK Score (F5)", importedRecord: "imported record", change: "Change", t5ToT6: "F5 → F6",
    marksByUnit: "Marks by Participation (F6)", participationTotal: "Division Score",
    best2: "✓ Counted (best 2)", attendedOf: (n, total) => `${n}/${total} attended`, extraTotal: "Extra Marks (bonus)",
    extraCardTitle: "Extra-Curricular", extraSource: "Special award / position", extraNone: "No extra record yet",
    slip: {
      title: "Co-curricular Assessment Record (PAJSK)", sub: "For your reference — updated automatically from SU/NSU attendance records and teacher-verified positions, achievements & projects.",
      elemen: "Element", aspek: "Aspect", ekstra: "Extra-curricular",
      pelibatan: "Involvement", aktiviti: "Activity", jawatan: "Position", peringkat: "Level", tahapPencapaian: "Achievement",
      namaProjek: "Project Name", pengurusan: "Management", peringkatPelaksanaan: "Implementation Level",
      penyertaan: "Participation", kehadiran: "Attendance", kehadiranNote: "PAJSK meetings per unit, max 15 (marks /50)",
      perkhidmatan: "Service", anugerah: "Special Award", pelaporan: "Mark Reporting", jumlahSkor: "Total Score (%)", gpa: "GPA/CGPA", gpaTeks: "FORM SIX SEM 3", gred10: "10% / Grade",
      belumDaftar: "Not registered",
      note: "Numbers in brackets are marks. Attendance: 1 PAJSK meeting = 2 sessions (160 min), max 15. Overall = average of the best 2 divisions + extra (capped at 100); 10% = score ÷ 10.",
    },
    unitNote: "Note: attendance is counted per unit (unit attendance ÷ 2, max 15 meetings). Each division (Sport / Club / Uniformed Body) is scored /100. Overall score = average of the best 2 divisions + Extra-curricular (Service Unit position / special award, max 10), capped at 100.",
    attendanceTitle: "Meeting Attendance (Yearly)", present: "Present", sessionsRecorded: "sessions recorded", attendancePct: "Attendance %",
    outOf30: (total) => `out of ${total} activities (80 min)`, attendanceMark: "Attendance Mark", fullMarks40: "/ 50 full marks", pajskContribution: "PAJSK Contribution", countedInT6: "counted in F6 score",
    comparison: "F5 vs F6 Comparison", detail: "Detail", marksByCategory: "Marks by Category",
    currentUnits: "Current Co-curriculum Units (F6)", history: "History", achievements: "Achievements & Extra-curricular",
    backToDashboard: "← Back to Dashboard",
    activityTitle: "Unit & External Activities", activitySubtitle: "SU/NSU register unit activities (OPR) with participants; each student submits external activities with evidence, then waits for teacher confirmation.",
    activityTabs: { achievements: "College-Level Activities", externalActivities: "External Activities" },
    achievementSection: "College-Level Activities", externalActivitiesSection: "External Activities",
    noRecords: "No records.", commentLabel: "Comment", generateECert: "⬇ Generate e-Cert (PDF)",
    activityForm: {
      achievementName: "Achievement name", activityName: "External activity name", levelPlaceholder: "— Level —", dateLabel: "Programme/Activity Date", evidenceLabel: "Evidence",
      letterLabel: "Letter", certificateLabel: "Certificate", uploadEvidence: "⬆ Upload evidence",
      submit: "Submit", submitToReview: "Submit for Review", reportPlaceholder: "Activity / short report",
      networkError: "Network error", fileTooLarge: "File too large. Upload limit is 4MB — please compress or reduce file size.",
      uploadSizeLimit: "File too large for server (limit 4.5MB). Please shrink the file.", fetchError: "Server error. Please try again or contact your teacher.", noToken: "No token. Please scan a valid QR code.", cancel: "Cancel",
      loading: "Loading...",
      unitPlaceholder: "— Related unit —",
      programName: "Programme/Activity Name", collegeLevel: "School / College", reportLabel: "Short report", levelLabel: "Level", unitLabel: "Related unit",
    },
    attendancePageTitle: "Member Attendance", attendanceSubtitle: "Open a meeting session, mark member attendance by list, or show a QR code for self check-in.",
    attendanceRestricted: "Attendance module is only for Secretary (SU) / Deputy Secretary (NSU). Contact your advisor if you should have access.",
    attendancePanel: {
      openSessionTitle: "Open Meeting Session", unitLabel: "Unit", meetingNumber: "Meeting #", dateLabel: "Date",
      openSessionButton: "Open Session", saveAttendanceButton: "Save Attendance", memberListTitle: "Member List", attendanceCount: "present", markAll: "Mark all present", attendanceQrTitle: "Scan Attendance QR", attendanceQrInfo: "Members can scan this code (login required) to mark themselves present.",
      noUnits: "No units with members found for your account.", noToken: "No token. Please scan a valid QR code.", loading: "Recording attendance...", recording: "Session opened. Mark attendance or show the QR.", networkError: "Network error.",
    },
    reportPageTitle: "SU/NSU Reports", reportPageSubtitle: "Weekly & project reports, linked directly to related attendance sessions.",
    reportTabs: { weekly: "Weekly Reports", project: "Project Reports" },
    reportLinkSession: "View session →", reportUploadPrompt: "Pre-program: upload a Work Plan. Post-program: choose a project above + upload Impact Report & fill in details.",
    reportNoAttachment: "No records yet.",
    reportSelectSessionPlaceholder: "— Link attendance session (optional) —", reportProjectOptionPrefix: "Post: ", reportNewProjectPlaceholder: "— New project (pre-program) —",
    reportTimePlaceholder: "Time (e.g. 2.30-4.30 PM)", reportActivityPlaceholder: "Activity / short report", reportPaperLabel: "Work Plan (pre)", reportImpactLabel: "Impact Report (post)", reportFinancePlaceholder: "Financial summary (RM)", reportStrengthPlaceholder: "Strengths", reportWeaknessPlaceholder: "Weaknesses / improvements", reportSubmitReview: "Submit for Review", reportSubmit: "Submit", reportNoRecords: "No records yet.", reportAttendanceLabel: "Attendance", reportViewSession: "View session →", reportAttachmentLabel: "· 📎 attachment", loading: "Loading...", suNsuOnly: "For Secretary / Deputy Secretary only.", sessionLabel: "Meeting",
    transferTitle: "Co-curriculum Unit Registration", transferSubtitle: "Register one unit for each division: Sports/Games (SP), Clubs/Societies (KP) and Uniformed Bodies (BU).",
    daftarUnit: {
      formTitle: "Unit Registration Form", info: "Choose one unit per division. Registration takes effect immediately while the unit has space. Once registered, registration closes.",
      lockedTitle: "You are registered", lockedBody: "Unit registration is closed. Contact the administrator if changes are needed.",
      full: "full", closed: "closed", noLimit: "no limit", registered: "Registered",
      confirm: "I confirm these choices. Once submitted, units cannot be changed.", submit: "Register", submitting: "Registering…", networkError: "Network error",
    },
    transferCurrentUnits: "Current Units (F6)", transferHistory: "Application History",
    transferFormTitle: "Transfer Request Form", transferTypeLabel: "Co-curriculum Type", transferNewUnitLabel: "New Unit", transferReasonLabel: "Reason (optional)",
    transferReasonPlaceholder: "e.g. scheduling conflict", transferSubmit: "Submit Request", transferPending: "A request is pending approval", transferPendingNotice: "You must wait for the current request to be decided before submitting another.", transferNetworkError: "Network error.",
    transferCurrentUnit: "Current unit:", transferRegister: "Register", transferChange: "Change", transferNoRequest: "No requests yet.", transferNoAdvisor: "No adviser is assigned to this category. Contact admin.", transferExample: "e.g. scheduling conflict", transferWaitingNotice: "Please wait for teacher approval before applying again.", transferConfirmReplace: "I understand the current unit will be replaced, and the position will be reset to 'Active Member' after approval.", transferApplyInfo: "Apply to transfer your unit and wait for teacher approval.", transferUnitsOnlyWithAdvisor: "Only units with an adviser are listed.", transferSelectUnitPlaceholder: "— Select a unit —", transferUnitNotRegistered: "Not registered",
    scanPageTitle: "Check-in Attendance", scanLoading: "Loading...", scanNoToken: "No token. Please scan a valid QR code.", scanNetworkError: "Network error.", scanCheckinTitle: "Check-in Attendance", scanBack: "← Back",
    positionTitle: "Member Positions (F6)", positionSubtitle: "Suggest the top member positions for your unit. Suggestions are sent to teachers for approval before PAJSK marks update.",
    positionRestricted: "Position assignment is only for Secretary (SU) / Deputy Secretary (NSU).", positionNoMembers: "No unit members found.",
    positionSuggest: "Suggest", positionPending: "Pending", positionChoose: "— Choose a position —", positionChooseFirst: "Please choose a position first.", positionCurrent: "Current position:", positionPendingHint: "Pending suggestion: ", positionNoUnitFound: "No unit members found for your account.", positionSelectPrompt: "Choose a new position",
    unitSectionTitle: "Current Co-curriculum Units (F6)", unitHistoryLink: "History", unitCurrentUnitLabel: "Current unit:", unitNotRegistered: "Not registered",
    unitSwitch: "Change", unitRegister: "Register", unitChange: "Change", unitSelectPlaceholder: "— Select a unit —", unitReasonLabel: "Reason / note (optional)", unitNotes: "Only units with an adviser are listed.", unitNoAdvisorMessage: "No units with an adviser found for this category. Contact admin.", unitConfirmReplace: "I understand the current unit will be replaced, and the position will be reset to 'Active Member' after approval.", unitPendingNotice: "Request sent — awaiting teacher approval.", unitDialogTitleRegister: "Register Unit", unitDialogTitleChange: "Unit Transfer", unitRequestSuccess: "Request sent. Please wait for teacher approval.", unitRequestPending: "Awaiting approval", unitCancel: "Cancel", unitApplyInfo: "Each category has one unit. Requests need teacher approval before the unit is updated.",
  },
  guru: {
    dashboardTitle: "Teacher Dashboard", position: "Position", scopeSchool: "Scope: Whole School", scopeUnit: "Scope: Supervised Units",
    linkMembers: "👥 Member List & Positions", linkAttendance: "🗓️ Meeting Attendance", linkAnalytics: "📊 View Analytics", linkSelection: "🏆 Select Students for Competition",
    cardStudents: "Students Supervised", cardPending: "Pending Actions", cardClub: "Club/Society", cardSport: "Sports/Games", cardUniform: "Uniformed Body", cardService: "Service Unit",
    statusPilihan: "F6 Unit Selection Status", noMembers: "No members in supervised units.",
    expandAll: "Expand All", collapseAll: "Collapse All", colUnit: "Unit",
    verifiedDocs: "Verified Report Documents", noVerifiedDocs: "No verified reports yet.", weekly: "Weekly", project: "Project",
    membersTitle: "Member Name List", membersSub: "Assign member positions using the menu on each row.", unitCount: "unit(s)", memberCount: "member(s)",
    colName: "Name", colClass: "Class", colCurrentPos: "Current Position", colMark: "Mark", colSetPos: "Assign Position", setPos: "Assign",
    attendanceTitle: "Meeting Attendance", attendanceSub: "Student attendance list for each meeting of your supervised units.", noSessions: "No meeting sessions recorded yet.", meeting: "Meeting", noAttendance: "No attendance records for this session.",
    butiranPelajar: {
      colLabel: "Student Particulars", statusPending: "Not Confirmed", statusApproved: "Confirmed",
      confirmBtn: "Confirm", confirming: "Confirming…", networkError: "Network error.",
      notAllowed: "Only the Head/Assistant Head Advisor Teacher of this unit can confirm.",
    },
    livePending: {
      title: "Pending Actions (Live)", updatedAt: "Updated:", autoOn: "Auto: ON", autoOff: "Auto: OFF",
      loading: "Loading…", noItems: "✓ No items pending action.", total: "total",
      labels: {
        pencapaian: "Achievement", aktivitiLuar: "External Activity", pertukaran: "Unit Transfer",
        laporanMingguan: "Weekly Report", laporanProjek: "Project Report",
        sesiKehadiran: "Attendance Session", cadanganJawatan: "Position Suggestion",
      },
    },
    reviewPanel: {
      networkError: "Network error", emptyAll: "🎉 No items awaiting action. Everything has been reviewed.",
      unitTransferTitle: "Unit Transfer Requests", positionSuggestionTitle: "Top Position Suggestions",
      achievementTitle: "Achievements Awaiting Verification", externalActivityTitle: "External Activities Awaiting Verification",
      attendanceSessionTitle: "Unverified Attendance Sessions",
      weeklyReportTitle: "Weekly Reports", projectReportTitle: "Project Reports",
      approve: "Approve", reject: "Reject", confirm: "Confirm", query: "Query",
      rejectReasonPrompt: "Reason for rejection (optional):", queryCommentPrompt: "Query comment:",
      evidenceComplete: "Evidence complete (letter + certificate)", evidenceIncomplete: "⚠ Evidence incomplete",
      marksPlaceholder: "Marks", aiSuggestTitle: "Mark suggested by AI based on level (rubric §5.5). Adjustable before confirming.",
      viewEvidence: "📎 View evidence", viewLetter: "📎 Letter", viewCert: "📎 Certificate", noEvidence: "No evidence — please query the student",
      viewAttendance: "Review attendance", hideAttendance: "Hide list", present: "present", absent: "Absent", meeting: "Meeting",
      reviewFirst: "Review the evidence before confirming",
      reviewEvidenceLink: "Check evidence & approve →",
    },
    cadanganAiPanel: {
      title: "🤖 AI Suggestions", pendingCountTpl: "{n} pending", sortNewest: "Newest first", sortOldest: "Oldest first",
      sortAriaLabel: "Sort by date",
      descPrefix: "Suggestions are generated by EzKokoT6 AI. No marks, approvals, or e-Certs change until you",
      descBold: "approve", descSuffix: "it here.",
      emptyState: "No AI suggestions awaiting approval.", suggestedLabel: "Suggested:",
      approveBtn: "Approve", rejectBtn: "Reject", rejectPrompt: "Reason for rejection (optional):", networkError: "Network error",
      jenis: { unitTransfer: "Unit Transfer", achievement: "Achievement Verification", recalc: "Recalculate Marks", ecert: "Generate e-Cert" },
    },
    senaraiAhliTabs: { tabsAriaLabel: "Supervised units", marksComputed: "marks computed", marksNotYet: "no marks yet", downloadForm: "⬇ Mark Summary Form (Excel)" },
    jawatanAssign: { placeholder: "— Assign —", assignTitle: "Assign position", networkError: "Network error." },
    pemilihan: {
      back: "← Back to Dashboard", title: "Select Students for Competition / Sports",
      subtitle: "Select students to represent at Zone/District, State, National, or International level. Each selection creates an entry Awaiting Verification — marks & e-Cert are given after the letter & certificate are uploaded and verified.",
      noStudents: "No students in your supervised scope.",
      detailsTitle: "Competition Details", competitionName: "Competition / Sport Name",
      competitionNamePlaceholder: "e.g. MSSD Volleyball Championship",
      level: "Level", dateOptional: "Date (optional)",
      selectStudents: "Select Students", selectedSuffix: "selected", searchPlaceholder: "Search name / class / sport…",
      selectAll: "Select all", noMatch: "No matching students.", submitBtnTpl: "Select {n} Student(s)", submittingBtn: "Processing…",
      footerNote: "Entries will have status “Awaiting Verification”. Level marks are given once the certificate is verified.",
      errNameRequired: "Enter the competition name.", errNoSelection: "Select at least one student.",
      errGeneric: "Error processing.", networkError: "Network error.",
      levels: { zonDaerah: "Zone/District", daerah: "District", negeri: "State", kebangsaan: "National", antarabangsa: "International" },
      bahagian: { Kelab: "KP — Clubs/Societies", Uniform: "BU — Uniformed Bodies", Sukan: "SP — Sports/Games", Perkhidmatan: "UP — Service Units" },
      allUnits: "All units", noUnitInSection: "No students in this section for your scope.",
    },
  },
  admin: {
    dashboardTitle: "Administrator Dashboard", students: "Students", teachers: "Teachers", userAccounts: "User Accounts", kokoRecords: "Co-curriculum Records",
    genderDist: "Gender Distribution", noDemographics: "Demographic data not yet completed. Please update via the Demographics module.", male: "Male", female: "Female",
    quickActions: "Quick Actions",
    actManageStudents: "Manage Students", actAddStudent: "➕ Add Student", actAddTeacher: "➕ Add Teacher", actImport: "Import Data (CSV/Excel)",
    actFormula: "Mark Formula Settings", actDemographics: "Update Demographics", actManageTeachers: "Manage Teachers & Advisors", actAttendance: "Attendance (Per Meeting)",
    actCertTemplate: "e-Cert Template", actAnalytics: "📊 Overall Analytics", seeAlso: "See also:", teacherView: "Teacher View", studentView: "Student View",
    pelajarTitle: "Manage Students", pelajarSub: "F6 student list (latest marks, name, club, sport, uniformed body). Click Details for the full view & per-student PDF download.", downloadAll: "⬇ Download all (Excel)",
    actRawData: "Download Raw Data (Excel)", actKohort: "Cohort Management", actJawatanBelum: "Untagged Positions",
    actRumusan: "Co-curricular Mark Summary",
    rumusan: {
      title: "Co-curricular Mark Summary",
      subtitle: "Mark & grade analytics per division, unit and class. Download the Mark Summary Form (Excel) — one sheet per unit, in the official form layout.",
      bahagian: "Division", kelas: "Class", all: "All", filter: "Filter",
      download: "⬇ Download Excel", byBahagian: "By Division", byUnit: "By Unit", byKelas: "By Class", overall: "Overall",
      members: "Members", average: "Average", unit: "Unit", form: "Form", noData: "No data for this filter.",
      kohort: "Cohort", allKohort: "All cohorts", current: "current", gps: "GPS",
      gpsCurrent: "Current GPS", gpsByYear: "GPS by Year (Cohort)",
      gpsNote: "GPS (School Grade Average) = Σ(grade count × value) ÷ total graded, where A=1, B=2, C=3, D=4, E=5. Lower is better (1.00 = all A).",
      students: "students",
      bonusNote: "Service Units carry bonus (extra) marks — excluded from the average & grade distribution.",
    },
    rawData: {
      title: "Download Raw Data (Excel)",
      subtitle: "Export the complete data of every student in the PAJSK class form layout — one Excel file, one tab per class.",
      button: "⬇ Download Raw Data (Excel)", contentsTitle: "File contents",
      formatNote: "Each tab: Uniformed Body, Club / Society, Sport / Game and Extra-curricular (unit, attendance, position, participation, achievement, project), followed by the system PAJSK marks, overall mark, grade and class analysis.",
      students: "students", sheets: "class tabs",
    },
    colUnits: "Club / Sport / UB / Service", colPajsk: "PAJSK F6", colStatus: "Status", colActions: "Actions", detail: "Details", edit: "Edit",
    pelajarDetail: {
      backToList: "← Student List", downloadPdf: "⬇ Download PDF", viewPdf: "👁 View PDF", attendanceLabel: "Attendance",
      participationTitle: "Participation & Marks (F6)", notRegistered: "Not registered in any unit yet.", totalLabel: "Total",
      breakdownTitle: "PAJSK Score Breakdown (F6)", breakdownNote: "Average of each component over the best 2 counted divisions, plus extra marks.", assessmentComponent: "Assessment Component", marksCol: "Marks",
      achievementsTitle: "Achievements & Activities",
    },
    back: "← Back", backToGuru: "← Back to Manage Teachers", backToPelajarList: "← Back to Student List", backToDashboard: "← Back to Dashboard",
    analitikPage: { title: "Overall Cohort Analytics", subtitle: "Grades, marks, attendance, achievements, projects, reports & demographics school-wide." },
    demografiPage: { subtitle: "Complete student Gender, Race & Religion for demographic analytics.", colGender: "Gender", colRace: "Race", colReligion: "Religion" },
    guruPage: { title: "Manage Teachers & Advisers", subtitle: "Assign co-curriculum position and supervised units (Club/Sport/Uniformed Body) for each teacher. Only units with an adviser can be applied for by students." },
    guruClient: {
      statusAktif: "Active", unitDiselia: "Supervised Units (Club / Sport / Uniformed Body / Service Unit)",
      noUnitAssigned: "No unit assigned. This teacher cannot view/approve any students.",
      unitNamePlaceholder: "Unit name (e.g. Computer Club)", addUnit: "➕ Add unit",
      deleteConfirmTpl: `Delete teacher "{nama}"?\n\nThis action is PERMANENT and will delete the teacher's login account and unit assignments. Cannot be undone.`,
      deleteFailed: "Failed to delete teacher.", saved: "✓ Saved", save: "Save", deleteBtn: "Delete", deleting: "Deleting…",
    },
    guruTambahPage: { title: "Add New Teacher", subtitle: "Register a new teacher/adviser with co-curriculum position and supervised units. The system will create a login account for this teacher automatically." },
    guruForm: {
      fullName: "Full name *", fullNamePlaceholder: "e.g. Mr. Ahmad bin Ali", email: "Email (for login) *", emailPlaceholder: "teacher@school.edu.my",
      icOptional: "IC Number (optional)", icPlaceholder: "12 digits", position: "Co-curriculum Position *",
      unitHint: "Teachers can only view & approve students in units assigned here. You may add more than one unit.",
      credentialNote: "A login account is created automatically (username = email). A unique password is generated and shown only once after saving; the teacher must change it on first login.",
      credentialReveal: "🔑 Password shown ONCE only — copy & give it to the teacher.", usernameLabel: "Username", passwordLabel: "Password",
      copyCredentials: "Copy credentials", submitAdd: "Add Teacher", submitting: "Saving…",
      addSuccess: "Teacher added successfully.", addFailed: "Failed to add teacher.",
    },
    importPage: { title: "Import Data (CSV/Excel)", subtitle: "Upload a PAJSK file (students) or teacher registration form. IC numbers are read as text (full digits preserved). Existing records are updated (upsert)." },
    importClient: {
      kohortLabel: "Cohort", kohortHint: "New students in this file are tagged with this cohort (e.g. STPM 2028). Existing students keep their original cohort.",
      pajskTab: "PAJSK (Students)", guruTab: "Teacher Registration",
      choosePajskInfo: "The PAJSK file is previewed first — differences are shown before any marks change.",
      guruUpsertInfo: "Teacher records are updated directly (upsert).",
      previewBtn: "Preview Differences", uploadBtn: "Upload & Import", processing: "Processing...", previewTitle: "Preview Differences",
      totalRecords: "Total records", newLabel: "New", changedLabel: "Changed", unchangedLabel: "Unchanged",
      warningPrefix: "⚠️ Warning: Confirming will write", warningWillRecalcTpl: "{n1} records and recalculate marks for {n2} students",
      warningSuffix: "This operation changes many students' marks at once and cannot be undone automatically.",
      studentCol: "Student", statusCol: "Status", changesCol: "Changes", parseWarningsTpl: "{n} parsing warning(s) (problem records skipped).",
      cancel: "Cancel", confirmImport: "Confirm & Import + Recalculate", confirming: "Confirming...",
      importDoneTpl: "✓ Import complete: {ok}/{total} records written", recalcedTpl: "; {n} students recalculated.",
      warningsCountTpl: "{n} warning(s)", historyTitle: "Import History (Audit)", noHistory: "No import records yet.",
      dateCol: "Date", fileCol: "File", typeCol: "Type", recordsCol: "Records", newChangedCol: "New / Changed",
      pelajarBaruTab: "New Students (No Units)",
      pelajarBaruInfo: "Create new student accounts (Name/Class/IC only) — students register their own Club/Sport/Uniformed Body/Service Unit after first login, subject to teacher/admin approval.",
      pelajarBaruWarningTpl: "Confirming will create {n} new student account(s). First login: IC No. as both username AND password (must be changed after login). No units or PAJSK marks are created — students register themselves afterwards, subject to teacher/admin approval.",
      noFileSelected: "Please choose an Excel/CSV file first (click \"Choose File\" above).",
    },
    kehadiranPage: {
      title: "Attendance — Per Meeting", subtitle: "Click any row to see the list of present/absent names.",
      totalMeetings: "Total Meetings", avgAttendance: "Avg. Attendance", notVerified: "Not Verified",
      unitLabel: "Unit", allUnits: "All units", typeLabel: "Type", allTypes: "All", filterBtn: "Filter",
      resetBtn: "Reset", listTitle: "Meeting List", noSessions: "No attendance sessions for this filter.",
      clickToFilter: "Click to show only unverified sessions", showAllBtn: "← Show All",
      listUnverified: "unverified (all dates)", listAllDates: "all dates", listThisDate: "Show selected date only", listShowAllDates: "Show all dates →",
      dailyTitle: "Daily Attendance Summary", dailyDate: "Date", dailyShow: "Show", dailyToday: "Today",
      dailyCopy: "Copy", dailyCopyAll: "Copy all (WhatsApp)", dailyCopied: "Copied", dailyTotal: "TOTAL", dailyMeeting: "Meeting", dailyUnits: "units", dailyOverall: "Overall attendance",
      dailyNone: "No meetings recorded on this date.", dailySessions: "sessions", dailyPresent: "present",
      dailyNoMeeting: "No meetings",
    },
    kehadiranTable: {
      colUnit: "Unit", colType: "Type", colMeeting: "Meeting", colDate: "Date", colPresent: "Present",
      colPercent: "%", colStatus: "Status", meeting: "Meeting", loading: "Loading…", presentCount: "present",
      noAttendanceRecords: "No attendance records marked.", failedDetail: "Failed to load details.", present: "✓ Present", absent: "✗ Absent",
    },
    editPelajarPage: { title: "Edit Student", subtitle: "Update the student's profile information. IC number (login username) cannot be changed. PAJSK marks & co-curriculum units are managed via the related module / import." },
    pelajarForm: {
      fullName: "Full name *", icNoDisabled: "IC Number (cannot be changed)", classT6: "Form 6 Class", role: "Role",
      gender: "Gender", race: "Race", religion: "Religion", email: "Email", phone: "Phone Number", accountActive: "Account active (can log in)",
      done: "Done", saveChanges: "Save Changes", saving: "Saving…",
      updateSuccess: "Information updated.", updateFailed: "Failed to update.",
    },
    tambahPelajarPage: { title: "Add New Student", subtitleBefore: "Register a new F6 student individually. The system will create a login account (IC number) automatically. For bulk entry, use", subtitleLink: "Import Data" },
    tambahPelajarForm: {
      icForLogin: "IC Number (for login) *", classPlaceholder: "e.g. F6 Upper Science 1", emailOptional: "Email (optional)", phoneOptional: "Phone Number (optional)",
      credentialNote: "A login account is created automatically (username = IC number). A unique password is generated and shown only once after saving; the student must change it on first login. PAJSK marks & co-curriculum units can be completed later via import or the related module.",
      addSuccess: "Student added successfully.", addFailed: "Failed to add student.",
      credentialReveal: "🔑 Password shown ONCE only — copy & give it to the student.",
      usernameLabel: "Username", passwordLabel: "Password", copyCredentials: "Copy credentials",
      submitAdd: "Add Student", submitting: "Saving…",
    },
    sijilPage: { title: "e-Cert Template", subtitle: "Customize institution, certificate title, signer name & position, and stamp text." },
    sijilTabs: { template: "e-Cert Template", program: "Program e-Cert", signature: "Verifier Signature" },
    sijilTandatangan: {
      subtitle: "Upload the verifier's signature image. It is printed above the signature line on every e-Cert.",
      current: "Current signature", none: "No signature uploaded yet. e-Certs will be printed with a blank line.",
      choose: "Choose signature image", hint: "A PNG with a transparent background works best. PNG or JPG, max 300KB.",
      tooBig: "Image is larger than 300KB.", wrongType: "Only PNG or JPG files are allowed.",
      save: "Save Signature", saving: "Saving…", remove: "Remove Signature",
      removeConfirm: "Remove the verifier signature? Later e-Certs will be printed without a signature.",
      preview: "e-Cert Preview",
      programNote: "This signature belongs to the signer in the e-Cert Template. Program e-Certs that use a different signer are printed without it.",
    },
    ecertProgram: {
      subtitle: "Generate e-Certs for Form 6 students (from any school) who took part in a programme organised by the college.",
      noSaveMode: "No-save mode: e-Certs are generated directly as a PDF and no record is kept. Set the starting serial number yourself (the system does not check numbers already used). Saving & automatic numbering activate once the DB administrator runs scripts/manual-migration-ecert-program.sql.",
      startNumber: "Starting serial no.", generatePdf: "Generate e-Certs (PDF)",
      signerName: "Signer Name", signerPosition: "Signer Position",
      programName: "Programme Name", date: "Programme Date", level: "Programme Level", levels: ["Zon", "Negeri", "Kebangsaan"],
      venue: "Venue (optional)", serialYear: "Serial No. Year",
      students: "Students (Name / IC No.)", studentHint: "Type at least 3 characters, then click a name to select",
      searching: "Searching...", minChars: "Enter at least 3 characters.", noResults: "No Form 6 students found.",
      resultsCapped: "Showing the first 20 results — refine your search.", alreadyIn: "selected", noneChosen: "No students selected yet.",
      remove: "Remove", role: "Role", roles: ["Peserta", "AJK", "Fasilitator", "Urus Setia"],
      saveGenerate: "Save & Generate e-Certs", saving: "Saving...",
      previewTitle: "Preview", previewStudent: "[ Student Name ]", previewIc: "[ IC No. ]",
      previewProgram: "[ Programme Name ]", previewOf: "Preview student",
      savedPrograms: "Saved Programmes", noPrograms: "No programmes yet.", participants: "participants",
      viewParticipants: "View participants", hideParticipants: "Close", addStudents: "Add students", adding: "Adding...",
      colName: "Name", colIc: "IC No.", colSchool: "School", colRole: "Role", colSerial: "Serial No.",
      noParticipants: "No participants yet.", removeSelected: "Remove selected",
      confirmRemove: "Remove selected participants? Their e-Cert serial numbers will be voided.",
      generateAll: "📄 PDF (all)", generateOne: "PDF", deleteProgram: "Delete",
      confirmDeleteProgram: "Delete this programme with all participants & e-Cert serial numbers? This cannot be undone.",
    },
    sijilClient: {
      instName: "Institution Name", certTitle: "Certificate Title", signerName: "Signer Name", signerPosition: "Signer Position", stampText: "Stamp Text (optional)",
      saveTemplate: "Save Template", saving: "Saving...", previewTitle: "Preview", previewStudent: "[ Student Name ]", previewActivity: "[ Activity Name ]",
      previewIc: "[ IC No. · Class ]", previewLevel: "[ Level · PAJSK Marks ]", previewDate: "[ Date ]", previewSerial: "[ Serial No. ]",
    },
    tetapanPage: { title: "Mark Formula Settings", subtitle: "Configure position & level mark values in line with current PAJSK circular." },
    hadUnit: {
      title: "Unit Member Limits (SP / KP / BU)", sub: "Set the maximum members per unit for a cohort. Blank = no limit; 0 = unit closed.",
      kohort: "Cohort", show: "Show", unit: "Unit", members: "Members", limit: "Limit", save: "Save Limits", saving: "Saving…",
      noLimit: "no limit", networkError: "Network error",
      current: "current", next: "next", other: "Other cohort", copyFrom: "Copy limits from",
      copied: "Limits copied — review and press Save Limits.",
    },
    tetapanClient: { saveSettings: "Save Settings", saving: "Saving..." },
  },
  kehadiranGuru: {
    navGuru: "My Attendance",
    navAdmin: "Teacher Attendance",
    guruTitle: "My Attendance (Teacher)",
    guruSub: "Record your attendance for each meeting of your units. Attendance counts once verified by Admin.",
    summaryTitle: "Attendance Summary",
    presentVerified: "verified present",
    ofMeetings: "of {n} meetings",
    pending: "pending review",
    notFilled: "not filled",
    datesTitle: "Dates present (verified)",
    noDates: "None yet",
    noUnits: "You have not been assigned to any unit. Contact Admin.",
    listTitle: "Meeting List",
    colUnit: "Unit",
    colMeeting: "Meeting",
    colDate: "Date",
    colMyStatus: "My Attendance",
    colReview: "Admin Review",
    colAction: "Action",
    present: "Present",
    absent: "Absent",
    reasonPlaceholder: "Reason for absence",
    submit: "Submit",
    resubmit: "Update",
    saving: "Submitting…",
    notYet: "Not filled",
    notStarted: "Not yet",
    stPending: "Pending",
    stApproved: "Verified",
    stRejected: "Rejected",
    adminNote: "Admin comment",
    networkError: "Network error",
    adminTitle: "Teacher Attendance",
    adminSub: "Review and verify advisor teachers' attendance for each meeting (selected cohort).",
    adminSummaryTitle: "Teacher Attendance Summary (verified present / meetings)",
    colTeacher: "Teacher",
    colTotal: "Total",
    colPending: "Pending",
    colNotFilled: "Not Filled",
    adminListTitle: "Teacher Attendance Records",
    filterStatus: "Status",
    filterType: "Section",
    allTypes: "All sections",
    all: "All",
    filterBtn: "Filter",
    approve: "Verify",
    reject: "Reject",
    approveSelected: "Verify Selected",
    rejectPrompt: "Reason for rejection:",
    colNote: "Note",
    colReviewedAt: "Reviewed",
    empty: "No records.",
    noSessions: "No meetings recorded for your units in this cohort.",
    fNeedAction: "To fill",
    noMatch: "No meetings match this filter.",
    showing: "Showing {a}–{b} of {n}",
    prev: "‹ Previous",
    next: "Next ›",
  },
  laporan: {
    title: "SU/NSU Reports", sub: "Weekly & project reports, linked directly to related attendance sessions.", weekly: "Weekly Reports", project: "Project Reports", noRecords: "No records yet.", downloadVerified: "⬇ Download verified document", comment: "Comment",
    queriedTitle: "Queried by teacher — needs correction", fixResubmit: "✏️ Correct & resubmit",
    resubmitBanner: "You are correcting a queried report. The original details are filled in — fix them according to the teacher's comment, then generate the OPR and resubmit.",
    resubmitPhotosNote: "Evidence photos must be uploaded again.", cancelFix: "Cancel correction",
    tabWeekly: "Weekly Reports", tabProject: "Project Reports", selectSessionOptional: "— Link attendance session (optional) —", newProjectOption: "— New project (pre-program) —", projectNamePlaceholder: "Project name (for a new project)",
    projectPositionPlaceholder: "— Your position in the project —", projectLevelPlaceholder: "— Project implementation level —", projectUnitPlaceholder: "— Related unit —",
    workPlanLabel: "Work Plan (pre)", impactReportLabel: "Impact Report (post)", financialSummaryPlaceholder: "Financial summary (RM)", strengthPlaceholder: "Strengths", weaknessPlaceholder: "Weaknesses / improvements",
    submitForReview: "Submit", networkError: "Network error", loading: "Loading...", attachmentWorkPlan: "📋 work plan", attachmentImpactReport: "📊 impact report",
    reportTimePlaceholder: "Time (e.g. 2.30-4.30 PM)", reportActivityPlaceholder: "Activity / short report", reportProjectOptionPrefix: "Post: ", reportUploadPrompt: "Pre-program: upload a Work Plan. Post-program: choose a project above + upload Impact Report & fill in details.",
    sessionLabel: "Meeting", attachmentLabel: "· 📎 attachment", reportAttendanceLabel: "Attendance", reportViewSession: "View session →", suNsuOnly: "For Secretary / Deputy Secretary only.",
    positionLabel: "Position in project", sessionLinkLabel: "Related attendance session (optional)",
    opr: {
      intro: "Fill in the details & add photos. The system generates an OPR (One Page Report) as evidence. Check the OPR before submitting it for advisor verification.",
      timeLabel: "Time", timePlaceholder: "e.g. 2.30 - 4.30 PM", placeLabel: "Venue", placePlaceholder: "e.g. Lecture Hall 1",
      objectiveLabel: "Objectives", objectivePlaceholder: "Objectives of the programme / meeting",
      activityLabel: "Activities / programme content", activityPlaceholder: "What was carried out (one activity per line is fine)",
      reflectionLabel: "Reflection / summary", reflectionPlaceholder: "Strengths, weaknesses & suggestions for improvement",
      photosLabel: "Activity photos", photosHint: "1 to 4 photos (JPG/PNG). Photos are resized automatically.", removePhoto: "Remove",
      tooManyPhotos: "Maximum 4 photos.", needPhoto: "Please add at least 1 photo.",
      generate: "Generate OPR", generating: "Generating OPR...", previewTitle: "OPR preview", previewHint: "Check all details and photos. If something needs fixing, edit the form and generate again.",
      openNewTab: "Open OPR in a new tab ↗", previewError: "Preview could not be shown — please open the OPR in a new tab.",checkConfirm: "I have checked this OPR and the information is correct.",
      submit: "Submit for verification", submitting: "Submitting...", edit: "Edit details", staleNotice: "The form has changed — please generate the OPR again before submitting.",
      projectLabel: "Project", projectPlaceholder: "— Choose a project you are tagged in —", noProject: "You have not been tagged as SU/NSU for any project. Project reports can only be filled in after an advisor tags you.", projectUnits: "Units involved",
      participantsLabel: "Participants & positions", participantsHint: "The core committee (set by the teacher) is listed automatically. Add the other students involved and their positions. Project marks are awarded by position once the advisor approves the report.", setByTeacher: "set by teacher", yourPosition: "Your position",
      searchStudent: "Search name or class…", noMatch: "No match.", removeParticipant: "Remove",
    },
    projekUrus: {
      title: "Projects", sub: "Create projects (they can span several units) and set the core committee. Only the project SU/NSU can submit Project Reports.",
      newTitle: "New project", nameLabel: "Project name", unitsLabel: "Units involved", myUnits: "Your units", create: "Create project", creating: "Creating...",
      empty: "No projects yet.", createdBy: "Created by", reports: "Reports", tagTitle: "Core project committee", tagHint: "The teacher sets the Chair, Vice Chair, SU and NSU. Other positions are filled in by the SU/NSU in the Project Report. Position marks are awarded once the report is approved.", noTag: "No committee members set yet.", addTag: "Set",
      searchStudent: "Search student name or class…", roleLabel: "Role", remove: "Remove", deleteProject: "Delete project",
      confirmDelete: "Delete this project?", confirmRemoveTag: "Remove this student's tag?", networkError: "Network error",
      editUnits: "Edit", save: "Save", cancel: "Cancel",
      saveAjk: "Save & confirm committee", saving: "Saving...", unsaved: "Not saved yet", saved: "Committee saved — students notified",
    },
    programKolej: {
      tab: "College Programmes", tabProjek: "Unit Projects", sub: "College / external programmes managed by Admin. Selected students receive involvement marks by programme level for all their bidang units (KP/SP/BU) — the higher of the unit level and the programme level counts.",
      newTitle: "New programme", nameLabel: "Programme name", dateLabel: "Date", levelLabel: "Level", collegeLevel: "College",
      marks: "involvement marks", create: "Create programme", creating: "Creating...", empty: "No programmes yet.", participants: "Students involved",
      choose: "Choose students", close: "Close list", classFilter: "Class", allClasses: "All classes", search: "Search name…",
      selectFiltered: "Select all (filtered)", clearFiltered: "Deselect (filtered)", selected: "selected",
      save: "Save students & marks", saving: "Saving...", unsaved: "Not saved yet", edit: "Edit", cancel: "Cancel", delete: "Delete",
      confirmDelete: "Delete this programme? Students' involvement marks will be recalculated.", networkError: "Network error",
      recalcNote: "Marks are recalculated in the background — reload student pages after a moment.",
    },
    semakan: {
      title: "SU/NSU Reports", sub: "All weekly & project reports submitted by SU/NSU — view details and evidence, then approve or query.",
      all: "All", pending: "Pending", approved: "Approved", query: "Query",
      by: "by", evidence: "View evidence", workPlan: "Work plan", approve: "Approve", queryBtn: "Query", queryPrompt: "Query comment:",
      commentBtn: "Write comment", editCommentBtn: "Edit comment", commentPlaceholder: "Teacher's comment on this report…", save: "Save", cancel: "Cancel",
      openEvidenceFirst: "Open & check the evidence before approving ({n} not opened yet)", evidenceChecked: "✓ Evidence opened — approve if correct, query if not",
      queryReasonLabel: "Reason for query (sent to the SU/NSU to correct)", queryReasonPlaceholder: "E.g. Evidence photos unclear / date does not match / report incomplete…",
      queryReasonRequired: "Please state the reason for the query", sendQuery: "Send query to SU/NSU",
      empty: "No reports for this filter.", notAllowed: "Not allowed.", networkError: "Network error",
      position: "Position", filterBtn: "Filter", statusLabel: "Status", typeLabel: "Report type", approvedBy: "Approved by",
    },
  },
  insights: {
    title: "Smart Analytics", badge: "AI · DATA-DRIVEN", footerNote: "Insights are generated automatically from current data (rule-based analytics).",
    aiLabel: "AI Summary", aiLoading: "Generating summary…",
    kpiPajskAvg: "Avg. PAJSK (F6)", kpiGradeA: "Grade A Students", kpiAvgAttendance: "Avg. Attendance", kpiPendingActions: "Pending Actions",
    unitMarksSuffix: "/ 100 marks", studentsSuffix: "students", noIssues: "No issues detected. All metrics are healthy.",
    avgHigh: (avg, pct) => `Cohort average PAJSK score ${avg}/100 — ${pct}% of students achieved Grade A.`,
    avgLow: (avg) => `Cohort average PAJSK score ${avg}/100 (below 40) — close monitoring needed.`,
    attendanceHighest: (unit, pct) => `Highest attendance: ${unit} (${pct}%).`,
    attendanceLowest: (unit, pct) => `Lowest attendance: ${unit} (${pct}%) — below 70%, intervention recommended.`,
    notSelected: (n) => `${n} unit record(s) still lack an F6 selection — remind students to complete registration.`,
    pendingActionsText: (n) => `${n} item(s) awaiting teacher action (transfers, position suggestions, achievements, activities, reports).`,
  },
  analitik: {
    pageTitle: "Supervised Unit Analytics", back: "← Back", scopeSchool: "Scope: Whole School",
    scopeUnit: (units) => `Scope: ${units}`, noUnit: "no unit",
    exportExcel: "⬇ Export Excel", exportPdf: "⬇ Export PDF",
    totalStudents: "Total Students", avgMark: "Avg. PAJSK Score", gradeAStudents: "Grade A Students", avgAttendance: "Avg. Attendance",
    gradeDist: "Grade Distribution (A–E)", achievementByLevel: "Achievements by Level", attendanceByUnit: "Attendance by Unit (%)", projectReportStatus: "Project Report Status",
    unitSelectionStatus: "F6 Unit Selection Status", attendanceTrend: "Attendance Trend by Meeting", weeklyReportCompliance: "Weekly Report Compliance",
    total: "Total", verified: "Verified", pending: "Pending", complianceRate: "Compliance Rate",
    demographicsPrefix: "Demographics: ", crosstabTitle: "Crosstab: Gender × Co-curriculum Type", gender: "Gender",
    noChartData: "No data to display.", valueIn: "Value in",
    allSections: "All", sectionFilter: "Filter by section",
  },
  bantuan: {
    subtitle: "Quick guide to using the EzKokoT6 system.",
    pelajar: {
      title: "Help — Student", back: "/pelajar",
      sections: [
        { h: "Dashboard", isi: ["View your PAJSK F6 score, grade, component breakdown (Attendance, Position, Participation, Achievement, Project), and score chart."] },
        { h: "Achievements & Activities", isi: ["Submit college-level/external activities: name, level, date, short report + evidence.", "External activities can generate an e-Cert after teacher approval."] },
        { h: "Unit Registration", isi: ["Register one unit each for Sports, Clubs/Societies and Uniformed Bodies under Co-curricular Unit Registration; it takes effect immediately while the unit has places.", "Units cannot be changed after registration. Contact the administrator if a change is needed.", "Service Units (optional) are registered from the Dashboard and need teacher approval."] },
        { h: "e-Cert & Personal Details", isi: ["Generate a PDF e-Cert for approved activities.", "Print your Personal Details PDF from the dashboard."] },
        { h: "SU/NSU", isi: ["Attendance menu (session + QR) and Reports (weekly/project) if you are a Secretary."] },
      ],
    },
    guru: {
      title: "Help — Teacher", back: "/guru",
      sections: [
        { h: "Review", isi: ["The dashboard shows Pending items in your supervised scope.", "Approve/Reject transfers; Confirm/Query achievements, external activities, reports & attendance sessions."] },
        { h: "Marks", isi: ["Confirming automatically recalculates a student's PAJSK F6 score."] },
        { h: "Analytics", isi: ["View & export attendance, project, and report analytics (and demographics if school-wide scope)."] },
      ],
    },
    admin: {
      title: "Help — Administrator", back: "/admin",
      sections: [
        { h: "Import Data", isi: ["Upload PAJSK/Teacher Excel files; IC numbers are stored as text; records are upserted."] },
        { h: "Settings", isi: ["Configure the mark formula & e-Cert template (signer, title, stamp)."] },
        { h: "Demographics & Analytics", isi: ["Complete student demographics; view & export cohort-wide analytics."] },
      ],
    },
  },
  tukarKataLaluan: {
    title: "Change Password",
    subtitleForced: "Please change your default password before continuing.", subtitleUpdate: "Update your password.",
    currentPassword: "Current Password", newPassword: "New Password", confirmPassword: "Confirm New Password",
    submit: "Change Password", submitting: "Saving...",
    mismatchError: "Password confirmation does not match", networkError: "Network error",
  },
};

export const messages: Record<Locale, Dict> = { ms, en };
export function getDict(locale: Locale): Dict {
  return messages[locale] ?? ms;
}

// Nilai jawatan/peringkat disimpan dalam DB sebagai teks BM bebas (kes bercampur,
// cth. "AHLI AKTIF", "Kebangsaan", "DAERAH"). Terjemah untuk paparan EN sahaja;
// frasa yang tiada dalam senarai kekal seperti asal.
const JAWATAN_EN: [RegExp, string][] = [
  [/PENOLONG KETUA PATROL/g, "Assistant Patrol Leader"],
  [/PENOLONG KETUA KELAS/g, "Assistant Class Monitor"],
  [/PENOLONG KETUA MURID/g, "Assistant Head Prefect"],
  [/PENOLONG KETUA ASRAMA/g, "Assistant Hostel Head"],
  [/PENOLONG SETIAUSAHA/g, "Assistant Secretary"],
  [/PENOLONG BENDAHARI/g, "Assistant Treasurer"],
  [/PENOLONG TRUP/g, "Assistant Troop Leader"],
  [/NAIB SETIAUSAHA/g, "Deputy Secretary"],
  [/NAIB BENDAHARI/g, "Deputy Treasurer"],
  [/(TIMBALAN|NAIB) PENGERUSI/g, "Vice Chairperson"],
  [/NAIB PRESIDEN/g, "Vice President"],
  [/NAIB KAPTEN/g, "Vice Captain"],
  [/NAIB KETUA/g, "Vice Head"],
  [/PENGURUS PROJEK/g, "Project Manager"],
  [/AHLI JAWATANKUASA|\bAJK\b/g, "Committee Member"],
  [/AHLI AKTIF/g, "Active Member"],
  [/AHLI BIASA/g, "Ordinary Member"],
  [/KETUA PASUKAN/g, "Team Captain"],
  [/KETUA PATROL/g, "Patrol Leader"],
  [/KETUA PLATUN/g, "Platoon Leader"],
  [/KETUA TRUP/g, "Troop Leader"],
  [/KETUA RUMAH/g, "House Captain"],
  [/KETUA MURID/g, "Head Prefect"],
  [/KETUA ASRAMA/g, "Hostel Head"],
  [/KETUA KELAS/g, "Class Monitor"],
  [/KETUA TINGKATAN/g, "Form Monitor"],
  [/KETUA BIRO/g, "Bureau Head"],
  [/PEGAWAI WARAN/g, "Warrant Officer"],
  [/SARJAN MEJAR/g, "Sergeant Major"],
  [/STAF SARJAN/g, "Staff Sergeant"],
  [/LANS KOPERAL/g, "Lance Corporal"],
  [/BINTARA KANAN/g, "Senior NCO"],
  [/BINTARA MUDA/g, "Junior NCO"],
  [/LASKAR KANAN/g, "Senior Private"],
  [/PENGAWAS KOPERASI/g, "Cooperative Prefect"],
  [/PENGAWAS PUSAT SUMBER/g, "Resource Centre Prefect"],
  [/PENGAWAS/g, "Prefect"],
  [/SETIAUSAHA/g, "Secretary"],
  [/BENDAHARI/g, "Treasurer"],
  [/PENGERUSI/g, "Chairperson"],
  [/PRESIDEN/g, "President"],
  [/KAPTEN/g, "Captain"],
  [/KOPERAL/g, "Corporal"],
  [/SARJAN/g, "Sergeant"],
  [/KETUA/g, "Head"],
  [/AHLI/g, "Member"],
];

const PERINGKAT_EN: Record<string, string> = {
  SEKOLAH: "School", DAERAH: "District", "ZON/DAERAH": "Zone/District", ZON: "Zone",
  BAHAGIAN: "Division", NEGERI: "State", KEBANGSAAN: "National",
  ANTARABANGSA: "International", "LAIN-LAIN": "Others",
};

export function labelJawatan(raw: string | null | undefined, locale: Locale): string {
  if (!raw) return "";
  if (locale === "ms") return raw;
  let s = raw.trim().toUpperCase();
  for (const [re, en] of JAWATAN_EN) s = s.replace(re, en);
  // Jika tiada padanan langsung, kekalkan teks asal (kes asal).
  return s === raw.trim().toUpperCase() ? raw : s;
}

export function labelPeringkat(raw: string | null | undefined, locale: Locale): string {
  if (!raw) return "";
  if (locale === "ms") return raw;
  return PERINGKAT_EN[raw.trim().toUpperCase()] ?? raw;
}

export function getLocaleFromCookie(): Locale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]+)`));
  const locale = match ? decodeURIComponent(match[1]) : undefined;
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}
