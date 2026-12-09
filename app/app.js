(() => {
  const translations = {
    en: {
      workspaceNav: 'WORKSPACE', tenderWorkspace: 'Tender workspace', requirements: 'Requirements', documents: 'Documents',
      language: 'Language', workspaces: 'Workspaces', overview: 'Overview', prototype: 'Prototype', aboutBuild: 'About this build', showSidebar: 'Show sidebar',
      tenderDesk: 'TENDER REVIEW DESK', headline: 'One tender, one clear workspace.', intro: 'Keep the RFP and its annexes together while your team reviews requirements and evidence.', newWorkspace: 'New workspace',
      internalPrototype: 'Internal prototype.', privacyNotice: 'PDFs are stored on this server and converted there. Checklist generation uses the Hermes model configured by the administrator.',
      yourWorkspaces: 'Your workspaces', workspaceSubhead: 'Tender documents, gathered in one place.', recentlyUpdated: 'Recently updated', noWorkspaces: 'No workspaces yet', startWorkspace: 'Start with the tender opportunity your team is reviewing. Keep its RFP and annexes together in one place.', createWorkspace: 'Create a workspace', noDocsSession: 'No tender documents have been added in this session.', footerLine: 'Evidence first. Decisions stay with your team.',
      reviewQueue: 'REVIEW QUEUE', requirementsIntro: 'Candidate items need a source citation and human review before they become commitments.', noChecklist: 'No checklist selected', noChecklistHelp: 'Select a tender workspace below to view its existing checklist or create one.', goTenderWorkspace: 'Go to tender workspace', viewChecklist: 'View requirement checklist', buildNewChecklist: 'Build new checklist', draftReview: 'DRAFT FOR HUMAN REVIEW', sourceMaterial: 'SOURCE MATERIAL', documentsIntro: 'Keep each RFP and annex in the tender package it belongs to.', noDocuments: 'No documents yet', noDocumentsHelp: 'Upload tender PDFs to a workspace to see their extraction status here.',
      newPackage: 'NEW PACKAGE', createTenderWorkspace: 'Create a tender workspace', workspaceRule: 'Use one workspace for one tender opportunity and all its related files.', workspaceName: 'Workspace name', required: 'Required', optional: 'Optional', workspacePlaceholder: 'e.g. MASTRAN ITS - RFP', buyerOrg: 'Buyer or organization', buyerPlaceholder: 'Organization name', closingDate: 'Tender closing date', cancel: 'Cancel', closeDialog: 'Close dialog', tenderPackage: 'TENDER PACKAGE', sourceDocuments: 'Source documents', sourceDocumentsHelp: 'Original PDFs are stored on this server; page-marked Markdown and local OCR text are extracted there.', addTenderPdfs: 'Add tender PDFs', dropFiles: 'Choose files or drop them here · PDF · up to 100 MB each', done: 'Done', buildChecklist: 'Build requirement checklist', buildStatus: 'BUILD STATUS', prototypeFeatures: 'What works in this prototype', featureWorkspace: 'Create persistent tender workspaces on this server.', featureUpload: 'Upload PDFs and keep the original files unchanged.', featureExtract: 'Extract page-marked Markdown and run local OCR on pages without selectable text.', featureChecklist: 'Generate a sales screening checklist, open its source pages, and record reviewer feedback.', prototypeLimit: 'Internal prototype: it has no sign-in. Only expose it inside a trusted, access-controlled network. OCR and local visual findings need human verification; CPU visual analysis may take several minutes per page. Full technical compliance review is not included.', understood: 'Understood',
      created: 'Created', buyer: 'Buyer', closing: 'Closing', saved: 'Saved', document: 'document', documentsPlural: 'documents', pdf: 'PDF', pdfs: 'PDFs',
      savedServerReady: 'Saved on this server · page-marked Markdown ready', checkOcrNeeded: 'Check/OCR needed', textMissingPages: 'Text missing on PDF pages', savedServer: 'Saved on the server. Page-marked Markdown is ready for Hermes.', textExtracted: 'Text extracted', reviewNeeded: 'Review needed', selectableTextMissing: 'Selectable text missing', visualReview: 'OCR or visual review needed', page: 'page', pages: 'pages', pageMarkdownReady: 'page-marked Markdown ready', openWorkspace: 'Open workspace', tenderWorkspaceLabel: 'TENDER WORKSPACE', pdfAcross: 'PDFs across', tenderWorkspacePlural: 'tender workspaces',
      uploading: 'Uploading and extracting pages on the server…', uploadFailed: 'Upload failed', onlyPdf: 'PDF files only', exceedsLimit: 'exceeds 100 MB', savedConverted: 'Saved and converted.', docsNeedReview: 'document(s) have pages without selectable text; review/OCR is needed.', visualPages: 'Pages with images', reviewVisualPage: 'Review page locally', visualQueued: 'Visual review queued. It may take several minutes on this server.', visualProcessing: 'Local visual review in progress…', visualComplete: 'Local visual findings · verify against the source PDF.', visualFailed: 'Local visual review failed. Try again later.', sourcePage: 'Open source page', visualRetry: 'Retry visual review', buildQueued: 'Saving a checklist job. Hermes will read the page-marked Markdown files.', starting: 'Starting…', hermesReviewing: 'Hermes is reviewing…', hermesPreparing: 'Hermes is preparing the sales screening checklist. You can close this panel; the job will continue on the server.', checklistReady: 'Checklist is ready for review.',
      draftChecklist: 'Draft checklist for human review.', savedAs: 'Saved as', inWorkspace: 'in this workspace.', reviewCoverage: 'Review source coverage', needsReview: 'Needs review', priorityAssess: 'Priority not assessed', criticalGroup: 'Critical bid gates', criticalDesc: 'Pass/fail conditions, submission deadlines, or rules that may make a bid non-responsive.', highGroup: 'High evaluation impact', highDesc: 'Scored criteria and material thresholds that affect qualification or award.', standardGroup: 'Other bid requirements', standardDesc: 'Address these requirements; the source does not state a pass/fail or scoring impact.', afterAward: 'After award', afterAwardDesc: 'Contract delivery obligations. These are not bid/no-bid gates.', priorityMissing: 'This saved checklist has no source-grounded priority labels.', personnelDetails: 'Personnel details', personnelRole: 'Position', personnelQuantity: 'Required quantity', personnelEducation: 'Education', personnelExperience: 'Experience', personnelCertifications: 'Certifications',
      criticalBadge: 'Critical gate', highBadge: 'High impact', standardBadge: 'Standard', afterAwardBadge: 'After award', whyMatters: 'Why it matters:', evidenceUnspecified: 'Evidence not specified', citationReview: 'Citation needs review', pdfPage: 'PDF p.', noDeadline: 'No deadline stated', notAssessed: 'Not assessed', fulfillmentLabel: 'Fulfillment', priorityNotAssessedMessage: 'Priority was not assessed in this saved checklist.', rebuildSeparate: 'Rebuild it to separate disqualification risks, scored criteria, routine requirements, and post-award work.', rebuildPriorities: 'Rebuild with priorities', criticalGates: 'Critical gates', highImpact: 'High impact', otherBidItems: 'Other bid items', noChecklistItems: 'No checklist items were returned. Review the coverage notes or try again.', teamQuestions: 'Questions for the team', prioritySummary: 'Checklist priority summary', coordination: 'Coordination', coordinationProgress: 'Coordination progress', workStatusLabel: 'Follow-up status', workNotAssigned: 'Unassigned', workNotStarted: 'Not started', workInProgress: 'In progress', workDone: 'Done', division: 'Division/Department', divisionPlaceholder: 'e.g. Legal, Finance, Engineering', assignee: 'PIC', assigneePlaceholder: 'Name (optional)', coordinationDeadline: 'Deadline', coordinationNote: 'Coordination context', coordinationNotePlaceholder: 'Add context or next step', coordinationUpdates: 'Updates', noCoordinationUpdates: 'No updates yet.', updatePlaceholder: 'Add a progress update or explain a delay', addUpdate: 'Add update', addingUpdate: 'Adding…', saving: 'Saving…', saveFailed: 'Could not save', workflowSummary: '{done} done · {inProgress} in progress · {notStarted} not started · {notAssigned} unassigned', openCoordination: 'Open coordination', coordinationTask: 'TASK COORDINATION', closeDialog: 'Close dialog',
      backendUnavailable: 'DocIntel backend is unavailable', couldNotRemove: 'Could not remove document', couldNotCreate: 'Could not create workspace', pdfOnly: 'PDF files only', fileTooLarge: 'exceeds 100 MB', uploadSaved: 'PDF(s) saved to this server.', pdfsSaved: 'PDF(s) saved', failedToProcess: 'could not be processed.', uploadStatus: 'saved; processing failed', sortNotice: 'Workspaces are shown newest first in this prototype.', atLeastOnePdf: 'Upload at least one PDF before generating a checklist.',
      overviewCrumb: 'Overview', sortWorkspaces: 'Sort workspaces',
      checklistReview: 'Checklist review', markMissing: 'Report a missing requirement', reviewAction: 'Review item', reviewUnreviewed: 'Not reviewed', reviewConfirmed: 'Confirmed accurate', reviewCorrection: 'Needs correction', reviewDuplicate: 'Duplicate', reviewReset: 'Not reviewed', reviewConfirmChoice: 'Choose a review result', reviewComment: 'What should be corrected?', reviewCommentPlaceholder: 'Describe what is inaccurate or missing in this item', duplicateComment: 'Optional note', suggestedRequirement: 'Suggested wording (optional)', duplicateTarget: 'Duplicate of requirement', saveReview: 'Save review', reviewSaved: 'Review saved', reviewSaveFailed: 'Could not save review', sourcePageTitle: 'Source page', sourceNoLink: 'Source link unavailable or ambiguous', openPdfNewTab: 'Open PDF in a new tab', sourceEvidence: 'Checklist evidence to verify', sourceSection: 'Source section', evidenceLabel: 'Evidence note', reportMissingTitle: 'Report a missing requirement', reportMissingHelp: 'Record the source page and what the checklist missed. This report stays with this checklist.', sourceDocument: 'Source document', sourcePageNumber: 'PDF page number', missingDescription: 'What requirement was missed?', missingDescriptionPlaceholder: 'Describe the source statement that should be reviewed', submitMissing: 'Save report', missingSaved: 'Missing requirement reported', missingSaveFailed: 'Could not save report', missingReports: 'Reported missing requirements', noMissingReports: 'No missing requirements reported.', reviewCounts: 'Review progress', citationAmbiguous: 'This filename matches multiple documents; source link needs clarification.',
      categoryPersonnel: 'Personnel', categoryAdministrative: 'Administrative', categoryEligibility: 'Eligibility', categoryQualification: 'Qualification', categoryTechnical: 'Technical', categoryFinancial: 'Financial', categorySchedule: 'Schedule', categoryContract: 'Contract', categoryNeedsReview: 'Needs review', noProjectDocuments: 'No PDFs have been uploaded to this project yet.',
    },
    id: {
      workspaceNav: 'RUANG KERJA', tenderWorkspace: 'Ruang tender', requirements: 'Persyaratan', documents: 'Dokumen',
      language: 'Bahasa', workspaces: 'Ruang kerja', overview: 'Ringkasan', prototype: 'Prototipe', aboutBuild: 'Tentang versi ini', showSidebar: 'Tampilkan sidebar',
      tenderDesk: 'MEJA TINJAUAN TENDER', headline: 'Satu tender, satu ruang kerja yang jelas.', intro: 'Satukan RFP dan lampirannya saat tim meninjau persyaratan dan bukti.', newWorkspace: 'Ruang kerja baru',
      internalPrototype: 'Prototipe internal.', privacyNotice: 'PDF disimpan dan dikonversi di server ini. Pembuatan checklist menggunakan model Hermes yang dikonfigurasi administrator.',
      yourWorkspaces: 'Ruang kerja Anda', workspaceSubhead: 'Dokumen tender terkumpul di satu tempat.', recentlyUpdated: 'Terakhir diperbarui', noWorkspaces: 'Belum ada ruang kerja', startWorkspace: 'Mulai dari tender yang sedang ditinjau tim. Simpan RFP dan lampirannya bersama-sama.', createWorkspace: 'Buat ruang kerja', noDocsSession: 'Belum ada dokumen tender yang ditambahkan.', footerLine: 'Utamakan bukti. Keputusan tetap di tangan tim Anda.',
      reviewQueue: 'ANTREAN TINJAUAN', requirementsIntro: 'Setiap butir perlu kutipan sumber dan tinjauan manusia sebelum menjadi komitmen.', noChecklist: 'Belum ada checklist yang dipilih', noChecklistHelp: 'Pilih ruang tender di bawah untuk melihat checklist yang sudah ada atau membuat checklist baru.', goTenderWorkspace: 'Buka ruang tender', viewChecklist: 'Lihat checklist persyaratan', buildNewChecklist: 'Buat checklist baru', draftReview: 'DRAF UNTUK DITINJAU', sourceMaterial: 'MATERI SUMBER', documentsIntro: 'Kelompokkan setiap RFP dan lampiran dalam paket tender yang sesuai.', noDocuments: 'Belum ada dokumen', noDocumentsHelp: 'Unggah PDF tender ke ruang kerja untuk melihat status ekstraksinya.',
      newPackage: 'PAKET BARU', createTenderWorkspace: 'Buat ruang tender', workspaceRule: 'Gunakan satu ruang kerja untuk satu peluang tender beserta semua berkasnya.', workspaceName: 'Nama ruang kerja', required: 'Wajib', optional: 'Opsional', workspacePlaceholder: 'mis. MASTRAN ITS - RFP', buyerOrg: 'Instansi atau pembeli', buyerPlaceholder: 'Nama instansi', closingDate: 'Batas akhir tender', cancel: 'Batal', closeDialog: 'Tutup dialog', tenderPackage: 'PAKET TENDER', sourceDocuments: 'Dokumen sumber', sourceDocumentsHelp: 'PDF asli disimpan di server ini; Markdown per halaman dan hasil OCR lokal diekstrak di server.', addTenderPdfs: 'Tambah PDF tender', dropFiles: 'Pilih atau letakkan file di sini · PDF · maks. 100 MB per file', done: 'Selesai', buildChecklist: 'Buat checklist persyaratan', buildStatus: 'STATUS VERSI', prototypeFeatures: 'Fitur prototipe ini', featureWorkspace: 'Membuat ruang tender yang tersimpan di server ini.', featureUpload: 'Mengunggah PDF tanpa mengubah berkas aslinya.', featureExtract: 'Mengekstrak Markdown per halaman dan menjalankan OCR lokal pada halaman tanpa teks yang dapat dipilih.', featureChecklist: 'Membuat checklist, membuka halaman sumber, dan mencatat feedback peninjau.', prototypeLimit: 'Prototipe internal tanpa login. Gunakan hanya di jaringan tepercaya dengan akses terbatas. Hasil OCR dan analisis visual lokal perlu ditinjau manusia; analisis visual CPU bisa memakan beberapa menit per halaman. Tinjauan kepatuhan teknis penuh belum tersedia.', understood: 'Mengerti',
      created: 'Dibuat', buyer: 'Pembeli', closing: 'Batas akhir', saved: 'Tersimpan', document: 'dokumen', documentsPlural: 'dokumen', pdf: 'PDF', pdfs: 'PDF',
      savedServerReady: 'Tersimpan di server · Markdown per halaman siap', checkOcrNeeded: 'Perlu diperiksa/OCR', textMissingPages: 'Teks tidak terbaca pada halaman PDF', savedServer: 'Tersimpan di server. Markdown per halaman siap dibaca Hermes.', textExtracted: 'Teks diekstrak', reviewNeeded: 'Perlu ditinjau', selectableTextMissing: 'Teks tidak dapat dipilih', visualReview: 'Perlu OCR atau pemeriksaan visual', page: 'halaman', pages: 'halaman', pageMarkdownReady: 'Markdown per halaman siap', openWorkspace: 'Buka ruang kerja', tenderWorkspaceLabel: 'RUANG TENDER', pdfAcross: 'PDF di', tenderWorkspacePlural: 'ruang tender',
      uploading: 'Mengunggah dan mengekstrak halaman di server…', uploadFailed: 'Gagal mengunggah', onlyPdf: 'Hanya file PDF', exceedsLimit: 'melebihi 100 MB', savedConverted: 'Tersimpan dan dikonversi.', docsNeedReview: 'dokumen memiliki halaman tanpa teks yang dapat dipilih; perlu ditinjau atau OCR.', visualPages: 'Halaman dengan gambar', reviewVisualPage: 'Tinjau halaman secara lokal', visualQueued: 'Tinjauan visual masuk antrean. Proses bisa memakan beberapa menit di server ini.', visualProcessing: 'Tinjauan visual lokal sedang berjalan…', visualComplete: 'Temuan visual lokal · periksa kembali PDF sumber.', visualFailed: 'Tinjauan visual lokal gagal. Coba lagi nanti.', sourcePage: 'Buka halaman sumber', visualRetry: 'Ulangi tinjauan visual', buildQueued: 'Menyiapkan tugas checklist. Hermes akan membaca file Markdown per halaman.', starting: 'Memulai…', hermesReviewing: 'Hermes sedang meninjau…', hermesPreparing: 'Hermes sedang menyiapkan checklist penyaringan penjualan. Panel ini boleh ditutup; proses berlanjut di server.', checklistReady: 'Checklist siap ditinjau.',
      draftChecklist: 'Draf checklist untuk ditinjau manusia.', savedAs: 'Tersimpan sebagai', inWorkspace: 'di ruang kerja ini.', reviewCoverage: 'Tinjau cakupan sumber', needsReview: 'Perlu ditinjau', priorityAssess: 'Prioritas belum dinilai', criticalGroup: 'Syarat kritis tender', criticalDesc: 'Syarat gugur, tenggat penyerahan, atau aturan yang dapat membuat penawaran tidak responsif.', highGroup: 'Dampak besar pada evaluasi', highDesc: 'Kriteria bernilai dan ambang penting yang memengaruhi kualifikasi atau penetapan pemenang.', standardGroup: 'Persyaratan tender lainnya', standardDesc: 'Tetap dipenuhi; sumber tidak menyatakan dampak gugur atau penilaian.', afterAward: 'Setelah penetapan', afterAwardDesc: 'Kewajiban pelaksanaan kontrak. Ini bukan syarat ikut atau tidak ikut tender.', priorityMissing: 'Checklist tersimpan ini belum memiliki label prioritas berbasis sumber.', personnelDetails: 'Detail tenaga ahli', personnelRole: 'Posisi', personnelQuantity: 'Jumlah', personnelEducation: 'Pendidikan', personnelExperience: 'Pengalaman', personnelCertifications: 'Sertifikasi',
      criticalBadge: 'Syarat kritis', highBadge: 'Dampak besar', standardBadge: 'Standar', afterAwardBadge: 'Setelah penetapan', whyMatters: 'Alasan penting:', evidenceUnspecified: 'Bukti belum disebutkan', citationReview: 'Kutipan perlu ditinjau', pdfPage: 'PDF hlm.', noDeadline: 'Tidak ada tenggat yang disebutkan', notAssessed: 'Belum dinilai', fulfillmentLabel: 'Pemenuhan', priorityNotAssessedMessage: 'Prioritas belum dinilai pada checklist tersimpan ini.', rebuildSeparate: 'Buat ulang untuk memisahkan risiko gugur, kriteria bernilai, persyaratan rutin, dan pekerjaan setelah penetapan.', rebuildPriorities: 'Buat ulang dengan prioritas', criticalGates: 'Syarat kritis', highImpact: 'Dampak besar', otherBidItems: 'Persyaratan lainnya', noChecklistItems: 'Tidak ada butir checklist. Tinjau catatan cakupan atau coba lagi.', teamQuestions: 'Pertanyaan untuk tim', prioritySummary: 'Ringkasan prioritas checklist', coordination: 'Koordinasi', coordinationProgress: 'Progres koordinasi', workStatusLabel: 'Status tindak lanjut', workNotAssigned: 'Belum ditugaskan', workNotStarted: 'Belum dimulai', workInProgress: 'Dalam proses', workDone: 'Selesai', division: 'Divisi/Departemen', divisionPlaceholder: 'mis. Legal, Keuangan, Teknik', assignee: 'PIC', assigneePlaceholder: 'Nama (opsional)', coordinationDeadline: 'Tenggat', coordinationNote: 'Konteks koordinasi', coordinationNotePlaceholder: 'Tambahkan konteks atau langkah berikutnya', coordinationUpdates: 'Catatan pembaruan', noCoordinationUpdates: 'Belum ada pembaruan.', updatePlaceholder: 'Tulis perkembangan atau alasan keterlambatan', addUpdate: 'Tambah catatan', addingUpdate: 'Menambahkan…', saving: 'Menyimpan…', saveFailed: 'Gagal menyimpan', workflowSummary: '{done} selesai · {inProgress} dalam proses · {notStarted} belum dimulai · {notAssigned} belum ditugaskan', openCoordination: 'Buka koordinasi', coordinationTask: 'KOORDINASI TUGAS', closeDialog: 'Tutup dialog',
      backendUnavailable: 'Backend DocIntel tidak tersedia', couldNotRemove: 'Dokumen tidak dapat dihapus', couldNotCreate: 'Ruang kerja tidak dapat dibuat', pdfOnly: 'Hanya file PDF', fileTooLarge: 'melebihi 100 MB', uploadSaved: 'PDF tersimpan di server.', pdfsSaved: 'PDF tersimpan', failedToProcess: 'gagal diproses.', uploadStatus: 'tersimpan; pemrosesan gagal', sortNotice: 'Ruang kerja ditampilkan dari yang terbaru pada prototipe ini.', atLeastOnePdf: 'Unggah setidaknya satu PDF sebelum membuat checklist.',
      overviewCrumb: 'Ringkasan', sortWorkspaces: 'Urutkan ruang kerja',
      checklistReview: 'Tinjauan checklist', markMissing: 'Laporkan persyaratan terlewat', reviewAction: 'Tinjau butir', reviewUnreviewed: 'Belum ditinjau', reviewConfirmed: 'Akurat', reviewCorrection: 'Perlu koreksi', reviewDuplicate: 'Duplikat', reviewReset: 'Belum ditinjau', reviewConfirmChoice: 'Pilih hasil tinjauan', reviewComment: 'Apa yang perlu dikoreksi?', reviewCommentPlaceholder: 'Jelaskan bagian yang tidak akurat atau terlewat pada butir ini', duplicateComment: 'Catatan opsional', suggestedRequirement: 'Usulan redaksi (opsional)', duplicateTarget: 'Duplikat dari persyaratan', saveReview: 'Simpan tinjauan', reviewSaved: 'Tinjauan tersimpan', reviewSaveFailed: 'Tinjauan gagal disimpan', sourcePageTitle: 'Halaman sumber', sourceNoLink: 'Tautan sumber tidak tersedia atau ambigu', openPdfNewTab: 'Buka PDF di tab baru', sourceEvidence: 'Bukti checklist untuk diperiksa', sourceSection: 'Bagian sumber', evidenceLabel: 'Catatan bukti', reportMissingTitle: 'Laporkan persyaratan terlewat', reportMissingHelp: 'Catat halaman sumber dan hal yang terlewat dari checklist. Laporan ini tersimpan pada checklist ini.', sourceDocument: 'Dokumen sumber', sourcePageNumber: 'Nomor halaman PDF', missingDescription: 'Persyaratan apa yang terlewat?', missingDescriptionPlaceholder: 'Jelaskan pernyataan sumber yang perlu ditinjau', submitMissing: 'Simpan laporan', missingSaved: 'Laporan persyaratan terlewat tersimpan', missingSaveFailed: 'Laporan gagal disimpan', missingReports: 'Laporan persyaratan terlewat', noMissingReports: 'Belum ada persyaratan terlewat yang dilaporkan.', reviewCounts: 'Progres tinjauan', citationAmbiguous: 'Nama file cocok dengan beberapa dokumen; tautan sumber perlu diperjelas.',
      categoryPersonnel: 'Tenaga ahli', categoryAdministrative: 'Administratif', categoryEligibility: 'Kelayakan', categoryQualification: 'Kualifikasi', categoryTechnical: 'Teknis', categoryFinancial: 'Keuangan', categorySchedule: 'Jadwal', categoryContract: 'Kontrak', categoryNeedsReview: 'Perlu ditinjau', noProjectDocuments: 'Belum ada PDF yang diunggah ke project ini.',
    },
  }
  Object.assign(translations.en, {
    noDocsSession: 'Create a workspace to keep the tender package saved on this server.',
    newestFirst: 'Newest workspaces first', loadingWorkspaces: 'Loading workspaces…', loadingChecklist: 'Loading this workspace’s checklist…',
    workspaceLoadFailed: 'Workspaces could not be loaded. Check the connection and retry.', retry: 'Retry',
    deleteDocumentTitle: 'Delete this document?', deleteDocumentWarning: 'The PDF and its extracted text will be removed from this workspace.', deleteDocumentAction: 'Delete document',
    pdfBrowserNotice: 'PDF controls come from your browser. Avoid browser AI tools with tender documents unless your organization has approved that provider.',
    checkingChecklist: 'Checking checklist…', checkChecklistStatus: 'Check checklist status', checklistStatusFailed: 'Could not check the checklist status. Retry before starting another checklist.',
    checklistLoadFailed: 'Could not load this checklist.', checklistFailed: 'Checklist could not be generated', checklistSlow: 'This checklist is still processing. You can close this window and check its status later; do not start another job.', viewJobStatus: 'View job status',
    sourcePdfFrameTitle: 'Tender source PDF page', checklistReadyCount: 'Checklist ready to review · {count} items',
  })
  Object.assign(translations.id, {
    noDocsSession: 'Buat ruang kerja untuk menyimpan paket tender di server ini.',
    newestFirst: 'Ruang kerja terbaru dahulu', loadingWorkspaces: 'Memuat ruang kerja…', loadingChecklist: 'Memuat checklist ruang kerja ini…',
    workspaceLoadFailed: 'Ruang kerja gagal dimuat. Periksa koneksi lalu coba lagi.', retry: 'Coba lagi',
    deleteDocumentTitle: 'Hapus dokumen ini?', deleteDocumentWarning: 'PDF dan teks hasil ekstraksinya akan dihapus dari ruang kerja ini.', deleteDocumentAction: 'Hapus dokumen',
    pdfBrowserNotice: 'Kontrol PDF disediakan oleh browser. Jangan gunakan fitur AI browser untuk dokumen tender kecuali penyedianya telah disetujui perusahaan.',
    checkingChecklist: 'Memeriksa checklist…', checkChecklistStatus: 'Cek status checklist', checklistStatusFailed: 'Status checklist gagal diperiksa. Coba lagi sebelum memulai checklist lain.',
    checklistLoadFailed: 'Checklist gagal dimuat.', checklistFailed: 'Checklist gagal dibuat', checklistSlow: 'Checklist masih diproses. Anda dapat menutup jendela ini dan memeriksa statusnya nanti; jangan mulai tugas lain.', viewJobStatus: 'Lihat status tugas',
    sourcePdfFrameTitle: 'Halaman PDF sumber tender', checklistReadyCount: 'Checklist siap ditinjau · {count} butir',
  })

  let language = localStorage.getItem('docintel.language') === 'id' ? 'id' : 'en'
  const workspaces = []
  let workspacesLoadState = 'loading'
  let activeWorkspaceId = null
  let activeView = 'workspace'
  let currentChecklist = null
  let currentChecklistPath = ''
  let toastTimer
  const pollingChecklistJobIds = new Set()
  let currentChecklistJobId = null
  let currentChecklistWorkspaceId = null
  let currentChecklistWorkflow = {}
  let currentChecklistReview = { items: {}, issues: [] }
  const workflowSaveTimers = new Map()
  const workflowSaveQueues = new Map()
  const byId = (id) => document.getElementById(id)
  const workspaceDialog = byId('workspace-dialog')
  const detailDialog = byId('detail-dialog')
  const deleteDocumentDialog = byId('delete-document-dialog')
  const aboutDialog = byId('about-dialog')
  const coordinationDialog = byId('coordination-dialog')
  const pdfInput = byId('pdf-input')
  const workspaceForm = byId('workspace-form')
  let pendingDeleteDocumentId = null

  function t(key) { return translations[language][key] || translations.en[key] || key }

  function applyLanguage() {
    document.documentElement.lang = language
    document.title = language === 'id' ? 'DocIntel · Meja tender' : 'DocIntel · Tender desk'
    byId('language-select').value = language
    document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n) })
    document.querySelectorAll('[data-i18n-aria]').forEach((node) => { node.setAttribute('aria-label', t(node.dataset.i18nAria)) })
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder) })
    document.querySelectorAll('[data-i18n-title]').forEach((node) => { node.title = t(node.dataset.i18nTitle) })
    byId('sidebar').setAttribute('aria-label', language === 'id' ? 'Navigasi utama' : 'Primary navigation')
    byId('brand-home').setAttribute('aria-label', language === 'id' ? 'Beranda DocIntel' : 'DocIntel home')
    byId('crumb-current').textContent = activeView === 'workspace' ? t('overview') : t(activeView === 'checklist' ? 'requirements' : 'documents')
    syncSidebarBehavior()
    renderWorkspaces()
    renderDocuments()
    const workspace = activeWorkspace()
    if (workspace) {
      renderWorkspaceMeta(workspace)
      renderFiles()
      if (detailDialog.open) syncWorkspaceChecklistActions(workspace)
    }
    if (currentChecklist && byId('checklist-loading').classList.contains('hidden')) renderChecklist(currentChecklist, currentChecklistPath, false)
    if (activeView === 'checklist' && activeWorkspace()?.activeChecklistJob) {
      byId('checklist-loading-message').textContent = t(pollingChecklistJobIds.has(activeWorkspace().activeChecklistJob.jobId) ? 'hermesPreparing' : 'checklistSlow')
    }
  }

  function syncSidebarBehavior() {
    const enabled = window.matchMedia('(hover: hover) and (min-width: 781px)').matches
    document.body.classList.toggle('sidebar-hover-mode', enabled)
    if (!enabled) document.body.classList.remove('sidebar-revealed')
    byId('sidebar-reveal-trigger').setAttribute('aria-label', t('showSidebar'))
  }

  function renderWorkspaceMeta(workspace) {
    byId('detail-meta').innerHTML = [workspace.buyer && `${t('buyer')} · ${safeText(workspace.buyer)}`, workspace.closingDate && `${t('closing')} · ${safeText(workspace.closingDate)}`, `${t('created')} · ${safeText(workspace.createdLabel)}`].filter(Boolean).map((item) => `<span>${item}</span>`).join('')
  }

  async function api(path, options = {}) {
    const response = await fetch(path, options)
    const payload = response.status === 204 ? null : await response.json().catch(() => null)
    if (!response.ok) throw new Error(payload?.detail || `Request failed (${response.status})`)
    return payload
  }

  async function loadWorkspaces() {
    workspacesLoadState = 'loading'
    renderWorkspaces()
    renderDocuments()
    try {
      const saved = await api('/api/v1/workspaces')
      workspaces.splice(0, workspaces.length, ...saved)
      workspacesLoadState = 'loaded'
      renderWorkspaces()
      renderDocuments()
      if (activeView === 'checklist' && !activeWorkspaceId) showChecklistWorkspaceState()
    } catch (error) {
      workspacesLoadState = 'error'
      renderWorkspaces()
      renderDocuments()
      if (activeView === 'checklist' && !activeWorkspaceId) showChecklistWorkspaceState()
      showToast(`${t('backendUnavailable')}: ${error.message}`)
    }
  }

  function showToast(message) {
    const toast = byId('toast')
    toast.textContent = message
    toast.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200)
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
  }

  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`
    const units = ['KB', 'MB', 'GB']
    let size = bytes / 1024
    let index = 0
    while (size >= 1024 && index < units.length - 1) { size /= 1024; index += 1 }
    return `${size >= 10 ? Math.round(size) : size.toFixed(1)} ${units[index]}`
  }

  function activeWorkspace() {
    return workspaces.find((workspace) => workspace.id === activeWorkspaceId) || null
  }

  function renderWorkspaces() {
    const list = byId('workspace-list')
    const empty = byId('empty-state')
    const loaded = workspacesLoadState === 'loaded'
    byId('workspace-loading').classList.toggle('hidden', workspacesLoadState !== 'loading')
    byId('workspace-error').classList.toggle('hidden', workspacesLoadState !== 'error')
    list.classList.toggle('hidden', !loaded || workspaces.length === 0)
    byId('workspace-count').textContent = String(workspaces.length)
    empty.classList.toggle('hidden', !loaded || workspaces.length > 0)
    list.innerHTML = workspaces.map((workspace) => `
      <article class="workspace-card" tabindex="0" role="button" data-open="${workspace.id}" aria-label="${safeText(language === 'id' ? 'Buka' : 'Open')} ${safeText(workspace.name)}">
        <span class="folder-icon" aria-hidden="true">▤</span>
        <div class="workspace-info"><strong>${safeText(workspace.name)}</strong><small>${workspace.buyer ? safeText(workspace.buyer) + ' · ' : ''}${t('created')} ${safeText(workspace.createdLabel)}</small></div>
        <div class="workspace-meta"><span>${workspace.files.length} ${workspace.files.length === 1 ? t('document') : t('documentsPlural')}</span><span class="status-pill"><i></i> ${t('saved')}</span></div>
      </article>`).join('')
    list.querySelectorAll('[data-open]').forEach((card) => {
      card.addEventListener('click', () => openWorkspace(card.dataset.open))
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openWorkspace(card.dataset.open) }
      })
    })
    renderRequirementsWorkspacePicker()
  }

  function renderRequirementsWorkspacePicker() {
    const picker = byId('requirements-workspaces')
    if (!picker) return
    picker.innerHTML = workspaces.map((workspace) => `<button class="secondary-button" type="button" data-requirements-workspace="${workspace.id}">${safeText(workspace.name)}</button>`).join('')
    picker.querySelectorAll('[data-requirements-workspace]').forEach((button) => button.addEventListener('click', () => openWorkspace(button.dataset.requirementsWorkspace)))
  }

  function syncWorkspaceChecklistActions(workspace) {
    if (!workspace || workspace.id !== activeWorkspaceId) return
    const buildButton = byId('generate-button')
    const viewButton = byId('view-checklist-button')
    const hasChecklist = Boolean(workspace?.latestChecklist)
    const activeJob = workspace?.activeChecklistJob
    const statusLoading = workspace?.checklistStatus === 'loading'
    const statusFailed = workspace?.checklistStatus === 'error'
    const jobPolling = activeJob && pollingChecklistJobIds.has(activeJob.jobId)
    buildButton.textContent = statusLoading ? t('checkingChecklist') : statusFailed ? t('checkChecklistStatus') : activeJob ? jobPolling ? t('hermesReviewing') : t('checkChecklistStatus') : hasChecklist ? t('buildNewChecklist') : t('buildChecklist')
    buildButton.disabled = statusLoading || Boolean(jobPolling)
    viewButton.textContent = t('viewChecklist')
    buildButton.classList.toggle('primary-button', !hasChecklist && !activeJob)
    buildButton.classList.toggle('secondary-button', hasChecklist || Boolean(activeJob))
    buildButton.classList.remove('hidden')
    viewButton.classList.toggle('hidden', !hasChecklist)
    viewButton.disabled = statusLoading
  }

  async function refreshWorkspaceChecklistState(workspace) {
    workspace.checklistStatus = 'loading'
    syncWorkspaceChecklistActions(workspace)
    try {
      const [latest, active] = await Promise.all([
        api(`/api/v1/workspaces/${workspace.id}/checklist/latest`),
        api(`/api/v1/workspaces/${workspace.id}/checklist/active`),
      ])
      workspace.latestChecklist = latest
      workspace.activeChecklistJob = active
      workspace.checklistStatus = 'ready'
      syncWorkspaceChecklistActions(workspace)
      if (active) void monitorChecklistJob(workspace, active.jobId)
      return true
    } catch (error) {
      workspace.checklistStatus = 'error'
      if (activeWorkspaceId === workspace.id) byId('processing-message').textContent = t('checklistStatusFailed')
      syncWorkspaceChecklistActions(workspace)
      if (activeWorkspaceId === workspace.id) showToast(`${t('checklistStatusFailed')} ${error.message}`)
      return false
    }
  }

  async function openWorkspace(id) {
    const workspace = workspaces.find((item) => item.id === id)
    if (!workspace) return
    activeWorkspaceId = id
    byId('detail-title').textContent = workspace.name
    renderWorkspaceMeta(workspace)
    byId('upload-state').textContent = ''
    byId('upload-state').classList.remove('visible')
    byId('processing-message').innerHTML = language === 'id'
      ? '<strong>Berkas tetap di server ini.</strong> Teks PDF dan OCR halaman pindai diekstrak lokal. Halaman bergambar dapat ditinjau dengan model visual lokal; hasilnya perlu dicocokkan dengan PDF sumber. Tombol “Buat checklist persyaratan” mengirim Markdown hasil ekstraksi ke Hermes yang dikonfigurasi.'
      : '<strong>Files stay on this server.</strong> PDF text and OCR for scanned pages are extracted locally. Pages with images can be reviewed with the local visual model; verify findings against the source PDF. “Build requirement checklist” sends the extracted Markdown to the configured Hermes API.'
    renderFiles()
    detailDialog.showModal()
    await refreshWorkspaceChecklistState(workspace)
  }

  function openWorkspaceDialog() {
    workspaceForm.reset()
    workspaceDialog.showModal()
    byId('workspace-name').focus()
  }

  function renderFiles() {
    const workspace = activeWorkspace()
    if (!workspace) return
    byId('document-count').textContent = String(workspace.files.length)
    byId('file-list').innerHTML = workspace.files.map((file) => {
      const unrecognizedPages = (file.pagesWithoutText || []).filter((page) => !(file.ocrPages || []).includes(page))
      const extraction = file.status === 'needs_review'
        ? unrecognizedPages.length
          ? `${t('textMissingPages')} ${unrecognizedPages.join(', ')} · ${t('checkOcrNeeded')}`
          : `${language === 'id' ? 'OCR selesai; perlu tinjauan manusia' : 'OCR complete; human review needed'} · PDF ${t('pages')} ${file.ocrPages.join(', ')}`
        : t('savedServerReady')
      const visual = (file.visualPages || []).map((page) => {
        const result = file.visualReview?.[String(page)] || { status: 'not_started' }
        const sourceUrl = `/api/v1/workspaces/${workspace.id}/documents/${file.id}/source#page=${page}`
        const resultHtml = result.status === 'completed'
          ? `<p class="visual-result-label">${t('visualComplete')}</p><ul>${(result.blocks || []).map((block) => `<li><strong>${safeText(block.type)}</strong> · ${safeText(block.text)}</li>`).join('')}</ul>`
          : result.status === 'failed' ? `<p>${t('visualFailed')}</p>`
            : result.status === 'queued' ? `<p>${t('visualQueued')}</p>`
              : result.status === 'processing' ? `<p>${t('visualProcessing')}</p>` : ''
        const button = ['queued', 'processing', 'completed'].includes(result.status) ? ''
          : `<button class="visual-review-button" type="button" data-visual-review="${file.id}" data-page="${page}">${result.status === 'failed' ? t('visualRetry') : t('reviewVisualPage')}</button>`
        return `<div class="visual-page-review" aria-live="polite"><div><span>${t('visualPages')} · PDF ${t('page')} ${page}</span><a href="${sourceUrl}" target="_blank" rel="noopener">${t('sourcePage')} ↗</a>${button}</div>${resultHtml}</div>`
      }).join('')
      const ocr = file.ocrPages?.length ? `<small>${language === 'id' ? 'OCR lokal' : 'Local OCR'} · PDF ${t('pages')} ${file.ocrPages.join(', ')}</small>` : ''
      return `<div class="file-row"><span class="pdf-mark" aria-hidden="true">PDF</span><div class="file-copy"><strong title="${safeText(file.name)}">${safeText(file.name)}</strong><small>${formatSize(file.size)} · ${safeText(file.storedName)} · ${safeText(extraction)}</small>${ocr}${visual}</div><button class="remove-file" type="button" data-remove="${file.id}" aria-label="${safeText(language === 'id' ? 'Hapus' : 'Remove')} ${safeText(file.name)}">×</button></div>`
    }).join('')
    byId('file-list').querySelectorAll('[data-remove]').forEach((button) => button.addEventListener('click', () => {
      pendingDeleteDocumentId = button.dataset.remove
      const selectedFile = workspace.files.find((file) => file.id === pendingDeleteDocumentId)
      byId('delete-document-name').textContent = selectedFile?.name || ''
      byId('delete-document-confirm').disabled = false
      deleteDocumentDialog.showModal()
    }))
    byId('file-list').querySelectorAll('[data-visual-review]').forEach((button) => button.addEventListener('click', async () => {
      const documentId = button.dataset.visualReview
      const page = Number(button.dataset.page)
      button.disabled = true
      try {
        await api(`/api/v1/workspaces/${workspace.id}/documents/${documentId}/visual-review?page=${page}`, { method: 'POST' })
        const poll = async () => {
          try {
            const state = await api(`/api/v1/workspaces/${workspace.id}/documents/${documentId}/visual-review?page=${page}`)
            const current = workspace.files.find((item) => item.id === documentId)
            current.visualReview ||= {}
            current.visualReview[String(page)] = state
            renderFiles()
            if (state.status === 'queued' || state.status === 'processing') window.setTimeout(poll, 4000)
          } catch (error) {
            showToast(`${t('visualFailed')} ${error.message}`)
          }
        }
        poll()
      } catch (error) {
        button.disabled = false
        showToast(`${t('visualFailed')} ${error.message}`)
      }
    }))
    renderDocuments()
  }

  function renderDocuments() {
    const empty = byId('documents-empty')
    const content = byId('documents-content')
    byId('documents-loading').classList.toggle('hidden', workspacesLoadState !== 'loading')
    byId('documents-load-error').classList.toggle('hidden', workspacesLoadState !== 'error')
    if (workspacesLoadState !== 'loaded') {
      empty.classList.add('hidden')
      content.classList.add('hidden')
      return
    }
    const entries = workspaces
    const totalFiles = entries.reduce((sum, workspace) => sum + workspace.files.length, 0)
    empty.classList.toggle('hidden', entries.length > 0)
    content.classList.toggle('hidden', entries.length === 0)
    if (!entries.length) return

    byId('documents-overview').textContent = language === 'id'
      ? `${totalFiles} PDF di ${entries.length} project.`
      : `${totalFiles} ${totalFiles === 1 ? 'PDF' : 'PDFs'} across ${entries.length} ${entries.length === 1 ? 'project' : 'projects'}.`
    byId('documents-list').innerHTML = entries.map((workspace) => `
      <section class="workspace-document-group" aria-labelledby="documents-${workspace.id}">
        <header class="workspace-document-heading">
          <div><p class="eyebrow">${t('tenderWorkspaceLabel')}</p><h2 id="documents-${workspace.id}">${safeText(workspace.name)}</h2><small>${workspace.files.length} PDF${workspace.buyer ? ` · ${safeText(workspace.buyer)}` : ''}</small></div>
          <button class="secondary-button" type="button" data-open-workspace="${workspace.id}">${t('openWorkspace')}</button>
        </header>
        ${workspace.files.length ? `<div class="workspace-document-files">${workspace.files.map((file) => {
          const review = file.status === 'needs_review'
          const unrecognizedPages = (file.pagesWithoutText || []).filter((page) => !(file.ocrPages || []).includes(page))
          const detail = review
            ? unrecognizedPages.length
              ? `${t('selectableTextMissing')} · PDF ${language === 'id' ? 'hlm.' : 'pages'} ${unrecognizedPages.join(', ')} · ${t('visualReview')}`
              : `${language === 'id' ? 'OCR selesai; perlu tinjauan manusia' : 'OCR complete; human review needed'} · PDF ${t('pages')} ${file.ocrPages.join(', ')}`
            : `${file.pageCount} ${file.pageCount === 1 ? t('page') : t('pages')} · ${t('pageMarkdownReady')}`
          return `<article class="workspace-document-row"><span class="pdf-mark" aria-hidden="true">PDF</span><div class="file-copy"><strong title="${safeText(file.name)}">${safeText(file.name)}</strong><small>${formatSize(file.size)} · ${safeText(detail)}</small></div><span class="document-extraction ${review ? 'needs-review' : 'ready'}">${review ? t('reviewNeeded') : t('textExtracted')}</span></article>`
        }).join('')}</div>` : `<p class="project-documents-empty">${t('noProjectDocuments')}</p>`}
      </section>`).join('')
    byId('documents-list').querySelectorAll('[data-open-workspace]').forEach((button) => button.addEventListener('click', () => openWorkspace(button.dataset.openWorkspace)))
  }

  async function createWorkspace(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    if (!name) return
    const button = byId('create-button')
    button.disabled = true
    try {
      const workspace = await api('/api/v1/workspaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, buyer: String(data.get('buyer') || '').trim(), closingDate: String(data.get('closingDate') || '') }),
      })
      workspaces.unshift(workspace)
      workspacesLoadState = 'loaded'
      activeWorkspaceId = workspace.id
      form.reset()
      workspaceDialog.close()
      renderWorkspaces()
      renderDocuments()
      openWorkspace(workspace.id)
    } catch (error) {
      showToast(`${t('couldNotCreate')}: ${error.message}`)
    } finally {
      button.disabled = false
    }
  }

  async function addFiles(files) {
    const workspace = activeWorkspace()
    if (!workspace) return
    const rejected = []
    const accepted = []
    Array.from(files).forEach((file) => {
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
      if (!isPdf) { rejected.push(`${file.name}: ${t('pdfOnly')}`); return }
      if (file.size > 100 * 1024 * 1024) { rejected.push(`${file.name}: ${t('fileTooLarge')}`); return }
      accepted.push(file)
    })
    if (rejected.length) showToast(rejected.slice(0, 2).join('. '))
    if (!accepted.length) return
    byId('upload-state').textContent = t('uploading')
    byId('upload-state').classList.add('visible')
    const input = pdfInput
    input.disabled = true
    try {
      const form = new FormData()
      accepted.forEach((file) => form.append('files', file, file.name))
      const result = await api(`/api/v1/workspaces/${workspace.id}/documents`, { method: 'POST', body: form })
      workspace.files = result.workspace.files
      workspace.latestChecklist = null
      syncWorkspaceChecklistActions(workspace)
      renderFiles()
      renderWorkspaces()
      const needsReview = result.documents.filter((file) => file.status === 'needs_review').length
      const extractionMessage = needsReview
        ? `${t('savedConverted')} ${needsReview} ${language === 'id' ? t('documentsPlural') : `document${needsReview === 1 ? '' : 's'}`} ${t('docsNeedReview')}`
        : t('savedServer')
      const failureMessage = result.errors?.length ? ` ${result.errors.join(' · ')}` : ''
      byId('upload-state').textContent = `${extractionMessage}${failureMessage}`
      showToast(result.errors?.length
        ? `${result.documents.length} PDF ${language === 'id' ? 'tersimpan' : 'saved'}; ${result.errors.length} ${t('failedToProcess')}`
        : `${result.documents.length} PDF ${language === 'id' ? 'tersimpan di server.' : 'saved to this server.'}`)
    } catch (error) {
      byId('upload-state').textContent = `${t('uploadFailed')}: ${error.message}`
      showToast(`${t('uploadFailed')}: ${error.message}`)
    } finally {
      input.disabled = false
    }
  }

  function reviewLabel(reviewType) {
    return ({
      confirmed: t('reviewConfirmed'),
      correction_needed: t('reviewCorrection'),
      duplicate: t('reviewDuplicate'),
    })[reviewType] || t('reviewUnreviewed')
  }

  function reviewDetailText(review) {
    const duplicate = review.duplicateOfItemId ? `${t('duplicateTarget')}: ${review.duplicateOfItemId}` : ''
    const suggestion = review.suggestedRequirement ? `${t('suggestedRequirement')}: ${review.suggestedRequirement}` : ''
    return [review.comment, suggestion, duplicate].filter(Boolean).join('\n')
  }

  function sourceDocumentId(source) {
    const workspace = workspaces.find((entry) => entry.id === currentChecklistWorkspaceId)
    if (!workspace) return ''
    if (source?.document_id) return workspace.files.some((file) => file.id === source.document_id) ? source.document_id : ''
    const matches = workspace.files.filter((file) => file.name === source?.document)
    return matches.length === 1 ? matches[0].id : ''
  }

  function canOpenSourcePage(source, page) {
    const pageNumber = Number(page)
    const documentId = sourceDocumentId(source)
    const workspace = workspaces.find((entry) => entry.id === currentChecklistWorkspaceId)
    const file = workspace?.files.find((entry) => entry.id === documentId)
    return Boolean(file && Number.isInteger(pageNumber) && pageNumber >= 1 && pageNumber <= Number(file.pageCount))
  }

  function openSourceDialog(source, page, item = null) {
    const documentId = sourceDocumentId(source)
    if (!documentId || !currentChecklistWorkspaceId) {
      showToast(source?.ambiguous_document ? t('citationAmbiguous') : t('sourceNoLink'))
      return
    }
    const dialog = byId('source-dialog')
    const file = workspaces.find((entry) => entry.id === currentChecklistWorkspaceId)?.files.find((entry) => entry.id === documentId)
    byId('source-document-name').textContent = file?.name || source.document || ''
    byId('source-section-label').textContent = source.section ? `${t('sourceSection')}: ${source.section}` : ''
    byId('source-requirement').textContent = item?.requirement || ''
    byId('source-evidence').textContent = item?.evidence || t('evidenceUnspecified')
    const pages = Array.isArray(source.pages) && source.pages.length ? source.pages : [page]
    byId('source-page-picker').innerHTML = pages.map((sourcePage) => `<button class="source-page-chip ${Number(sourcePage) === Number(page) ? 'active' : ''}" type="button" data-source-page="${Number(sourcePage)}">${t('pdfPage')} ${Number(sourcePage)}</button>`).join('')
    byId('source-page-picker').querySelectorAll('[data-source-page]').forEach((button) => button.addEventListener('click', () => {
      const nextPage = Number(button.dataset.sourcePage)
      byId('source-pdf-frame').src = `/api/v1/workspaces/${currentChecklistWorkspaceId}/documents/${documentId}/source#page=${nextPage}`
      byId('source-open-new-tab').href = `/api/v1/workspaces/${currentChecklistWorkspaceId}/documents/${documentId}/source#page=${nextPage}`
      byId('source-pdf-frame').title = `${file?.name || source.document} · ${t('pdfPage')} ${nextPage}`
      dialog.querySelectorAll('[data-source-page]').forEach((chip) => chip.classList.toggle('active', chip === button))
    }))
    byId('source-pdf-frame').src = `/api/v1/workspaces/${currentChecklistWorkspaceId}/documents/${documentId}/source#page=${Number(page)}`
    byId('source-open-new-tab').href = `/api/v1/workspaces/${currentChecklistWorkspaceId}/documents/${documentId}/source#page=${Number(page)}`
    byId('source-pdf-frame').title = `${file?.name || source.document} · ${t('pdfPage')} ${Number(page)}`
    dialog.showModal()
  }

  function renderChecklist(checklist, savedPath = '', remember = true, jobId = null, workflow = {}, review = null, workspaceId = null) {
    const empty = byId('checklist-empty')
    const content = byId('checklist-content')
    byId('checklist-loading').classList.add('hidden')
    byId('checklist-active-status').classList.add('hidden')
    byId('checklist-load-error').classList.add('hidden')
    if (!checklist) {
      if (remember) {
        currentChecklist = null
        currentChecklistPath = ''
        currentChecklistJobId = null
        currentChecklistWorkspaceId = null
        currentChecklistWorkflow = {}
        currentChecklistReview = { items: {}, issues: [] }
      }
      empty.classList.remove('hidden')
      content.classList.add('hidden')
      return
    }
    if (remember) {
      currentChecklist = checklist
      currentChecklistPath = savedPath
      currentChecklistJobId = jobId
      currentChecklistWorkspaceId = workspaceId || activeWorkspaceId
      currentChecklistWorkflow = workflow || {}
      currentChecklistReview = review || { items: {}, issues: [] }
    }
    empty.classList.add('hidden')
    content.classList.remove('hidden')
    byId('checklist-summary').textContent = checklist.summary || t('draftChecklist')
    byId('checklist-path').textContent = savedPath ? `${t('savedAs')} ${savedPath} ${t('inWorkspace')}` : ''
    const gaps = Array.isArray(checklist.coverage_gaps) ? checklist.coverage_gaps : []
    byId('checklist-gaps').innerHTML = gaps.length
      ? `<div class="coverage-warning"><strong>${t('reviewCoverage')}</strong><ul>${gaps.map((gap) => `<li>${safeText(typeof gap === 'string' ? gap : `${gap.document || t('documents')} · ${language === 'id' ? 'hlm.' : 'pages'} ${(gap.pages || []).join(', ')}: ${gap.reason || t('needsReview')}`)}</li>`).join('')}</ul></div>`
      : ''
    const items = Array.isArray(checklist.items) ? checklist.items : []
    const groupDefinitions = [
      { key: 'critical', title: t('criticalGroup'), description: t('criticalDesc') },
      { key: 'high', title: t('highGroup'), description: t('highDesc') },
      { key: 'standard', title: t('standardGroup'), description: t('standardDesc') },
      { key: 'post_award', title: t('afterAward'), description: t('afterAwardDesc') },
      { key: 'unclassified', title: t('priorityAssess'), description: t('priorityMissing') },
    ]
    const validPriorities = new Set(groupDefinitions.map((group) => group.key).filter((key) => key !== 'unclassified'))
    const priorityOf = (item) => item.phase === 'post_award' ? 'post_award' : validPriorities.has(item.priority) ? item.priority : 'unclassified'
    const counts = Object.fromEntries(groupDefinitions.map(({ key }) => [key, items.filter((item) => priorityOf(item) === key).length]))
    const unclassifiedCount = counts.unclassified
    byId('checklist-count').textContent = language === 'id'
      ? `${items.length} butir${unclassifiedCount ? ` · ${unclassifiedCount} perlu dinilai` : ` · ${counts.critical} kritis · ${counts.high} berdampak besar`}`
      : `${items.length} items${unclassifiedCount ? ` · ${unclassifiedCount} need priority review` : ` · ${counts.critical} critical · ${counts.high} high`}`
    byId('checklist-priority-overview').innerHTML = unclassifiedCount
      ? `<div class="priority-legacy-note"><div><strong>${t('priorityNotAssessedMessage')}</strong><p>${t('rebuildSeparate')}</p></div>${currentChecklistWorkspaceId ? `<button class="secondary-button" type="button" data-rebuild-checklist>${t('rebuildPriorities')}</button>` : ''}</div>`
      : `<div class="priority-counts" aria-label="${t('prioritySummary')}"><div class="priority-count critical-count"><strong>${counts.critical}</strong><span>${t('criticalGates')}</span></div><div class="priority-count high-count"><strong>${counts.high}</strong><span>${t('highImpact')}</span></div><div class="priority-count standard-count"><strong>${counts.standard}</strong><span>${t('otherBidItems')}</span></div><div class="priority-count post-award-count"><strong>${counts.post_award}</strong><span>${t('afterAward')}</span></div></div>`

    const workflowState = (itemId) => currentChecklistWorkflow[itemId] || { workStatus: 'not_assigned', division: '', assignee: '', deadline: '', note: '' }
    const workStatusLabel = (value) => ({ not_assigned: t('workNotAssigned'), not_started: t('workNotStarted'), in_progress: t('workInProgress'), done: t('workDone') })[value] || t('workNotAssigned')
    const workflowCounts = items.reduce((result, item) => {
      const state = workflowState(item.id)
      const status = ['not_assigned', 'not_started', 'in_progress', 'done'].includes(state.workStatus) ? state.workStatus : 'not_assigned'
      result[status] += 1
      return result
    }, { not_assigned: 0, not_started: 0, in_progress: 0, done: 0 })
    const summaryText = t('workflowSummary')
      .replace('{done}', workflowCounts.done)
      .replace('{inProgress}', workflowCounts.in_progress)
      .replace('{notStarted}', workflowCounts.not_started)
      .replace('{notAssigned}', workflowCounts.not_assigned)
    byId('checklist-coordination-summary').innerHTML = items.length
      ? `<div class="coordination-overview"><div><strong>${t('coordinationProgress')}</strong><span>${workflowCounts.done}/${items.length} ${t('workDone')}</span></div><progress max="${items.length}" value="${workflowCounts.done}" aria-label="${t('coordinationProgress')}"></progress><small>${summaryText}</small></div>`
      : ''

    const categoryKeys = { personnel: 'categoryPersonnel', administrative: 'categoryAdministrative', eligibility: 'categoryEligibility', qualification: 'categoryQualification', technical: 'categoryTechnical', financial: 'categoryFinancial', schedule: 'categorySchedule', contract: 'categoryContract', 'needs review': 'categoryNeedsReview' }
    const categoryOf = (item) => {
      if (item.personnel && typeof item.personnel === 'object') return 'personnel'
      const category = String(item.category || 'needs review').toLowerCase()
      return categoryKeys[category] ? category : 'needs review'
    }
    const itemMarkup = (item) => {
      const priority = priorityOf(item)
      const source = item.source || {}
      const sourceId = sourceDocumentId(source)
      const citation = [safeText(source.document), Array.isArray(source.pages) && source.pages.length
        ? source.pages.map((page) => sourceId && canOpenSourcePage(source, page)
          ? `<button class="source-inline-link" type="button" data-open-source="${safeText(item.id)}" data-source-page="${Number(page)}">${t('pdfPage')} ${Number(page)}</button>`
          : `<span class="source-unavailable" title="${safeText(source?.ambiguous_document ? t('citationAmbiguous') : t('sourceNoLink'))}">${t('pdfPage')} ${Number(page)}</span>`).join(', ')
        : t('citationReview'), source.section ? safeText(source.section) : ''].filter(Boolean).join(' · ')
      const priorityLabels = { critical: t('criticalBadge'), high: t('highBadge'), standard: t('standardBadge'), post_award: t('afterAwardBadge'), unclassified: t('priorityAssess') }
      const phase = item.phase === 'post_award' ? t('afterAwardBadge') : language === 'id' ? 'Penawaran' : 'Bid'
      const category = categoryKeys[categoryOf(item)]
      const status = String(item.status || '').toLowerCase() === 'not assessed' ? t('notAssessed') : item.status || t('notAssessed')
      const personnel = item.personnel && typeof item.personnel === 'object' ? item.personnel : null
      const personnelFields = personnel ? [
        ['personnelRole', personnel.role],
        ['personnelQuantity', personnel.quantity],
        ['personnelEducation', personnel.education],
        ['personnelExperience', personnel.experience],
        ['personnelCertifications', personnel.certifications],
      ].filter(([, value]) => value) : []
      const personnelMarkup = personnelFields.length ? `<section class="personnel-details"><h4>${t('personnelDetails')}</h4><dl>${personnelFields.map(([label, value]) => `<div><dt>${t(label)}</dt><dd>${safeText(value)}</dd></div>`).join('')}</dl></section>` : ''
      const state = workflowState(item.id)
      const review = currentChecklistReview.items?.[item.id] || { reviewType: 'unreviewed' }
      const coordination = currentChecklistJobId ? `<div class="requirement-coordination"><div class="coordination-preview"><span class="coordination-state">${safeText(workStatusLabel(state.workStatus))}${state.division ? ` · ${safeText(state.division)}` : ''}</span><button class="quiet-button coordination-open" type="button" data-open-coordination="${safeText(item.id)}">${t('openCoordination')}<svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4.5 11.5 11.25 4.75M5.5 4.75h5.75v5.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>` : ''
      const compactTitle = personnel?.role || item.requirement
      const compactFacts = [personnel?.quantity ? `${t('personnelQuantity')}: ${personnel.quantity}` : '', workStatusLabel(state.workStatus), state.division || ''].filter(Boolean)
      const compactMeta = `<small>${safeText(compactFacts.join(' · '))}</small>`
      const reviewDetail = reviewDetailText(review)
      return `<details class="requirement-row compact-requirement"><summary class="compact-requirement-summary"><span class="requirement-id">${safeText(item.id)}</span><span class="priority-badge priority-${priority}">${priorityLabels[priority]}</span><span class="compact-requirement-title"><strong>${safeText(compactTitle)}</strong>${compactMeta}</span><span class="accordion-chevron" aria-hidden="true">⌄</span></summary><div class="requirement-detail"><div class="requirement-topline"><span class="requirement-category">${safeText(category ? t(category) : item.category)}</span><span class="requirement-phase">${phase}</span></div><h3>${safeText(item.requirement)}</h3>${personnelMarkup}<p>${safeText(item.evidence || t('evidenceUnspecified'))}</p>${item.priority_reason ? `<p class="priority-reason"><strong>${t('whyMatters')}</strong> ${safeText(item.priority_reason)}</p>` : ''}<div class="requirement-footer"><span class="requirement-citation">${citation}</span><span>${safeText(item.deadline || t('noDeadline'))} · ${t('fulfillmentLabel')}: ${safeText(status)}</span></div>${item.review_note ? `<p class="requirement-review">${safeText(item.review_note)}</p>` : ''}${currentChecklistJobId ? `<div class="requirement-review-action"><span class="review-state-label" data-review-label-for="${safeText(item.id)}">${reviewLabel(review.reviewType)}</span><button class="secondary-button" type="button" data-open-review="${safeText(item.id)}">${t('reviewAction')}</button><p data-review-comment-for="${safeText(item.id)}" class="review-comment ${reviewDetail ? '' : 'hidden'}">${safeText(reviewDetail)}</p></div>` : ''}${coordination}</div></details>`
    }
    const categoryOrder = ['personnel', 'eligibility', 'qualification', 'administrative', 'technical', 'financial', 'schedule', 'contract', 'needs review']
    byId('checklist-items').innerHTML = categoryOrder.map((categoryKey) => {
      const groupItems = items.filter((item) => categoryOf(item) === categoryKey)
      if (!groupItems.length) return ''
      return `<details class="requirement-category-group"><summary><span>${t(categoryKeys[categoryKey] || 'categoryNeedsReview')}</span><span class="count-chip" aria-label="${groupItems.length} ${t('requirements')}">${groupItems.length}</span><span class="accordion-chevron" aria-hidden="true">⌄</span></summary><div class="requirement-group-items">${groupItems.map(itemMarkup).join('')}</div></details>`
    }).join('') || `<p class="muted-copy">${t('noChecklistItems')}</p>`
    renderChecklistReviewOverview()
    const rebuildButton = byId('checklist-items').querySelector('[data-rebuild-checklist]') || byId('checklist-priority-overview').querySelector('[data-rebuild-checklist]')
    rebuildButton?.addEventListener('click', () => openWorkspace(currentChecklistWorkspaceId))
    const questions = Array.isArray(checklist.questions) ? checklist.questions : []
    byId('checklist-questions').innerHTML = questions.length
      ? `<h3>${t('teamQuestions')}</h3><ul>${questions.map((question) => `<li>${safeText(question)}</li>`).join('')}</ul>`
      : ''
    bindWorkflowEditor(currentChecklistJobId)
    bindChecklistReviewControls(currentChecklistJobId)
  }

  function renderChecklistReviewOverview() {
    const container = byId('checklist-review-overview')
    if (!currentChecklistJobId || !currentChecklist) {
      container.innerHTML = ''
      return
    }
    const items = Array.isArray(currentChecklist.items) ? currentChecklist.items : []
    const reviews = currentChecklistReview.items || {}
    const counts = { unreviewed: 0, confirmed: 0, correction_needed: 0, duplicate: 0 }
    items.forEach((item) => {
      const type = reviews[item.id]?.reviewType || 'unreviewed'
      counts[type in counts ? type : 'unreviewed'] += 1
    })
    const countText = language === 'id'
      ? `${counts.unreviewed} belum ditinjau · ${counts.confirmed} akurat · ${counts.correction_needed} perlu koreksi · ${counts.duplicate} duplikat · ${currentChecklistReview.issues?.length || 0} terlewat`
      : `${counts.unreviewed} not reviewed · ${counts.confirmed} accurate · ${counts.correction_needed} need correction · ${counts.duplicate} duplicates · ${currentChecklistReview.issues?.length || 0} missed`
    const issues = (currentChecklistReview.issues || []).map((issue, index) => `<li><button class="review-issue-source" type="button" data-view-review-issue="${index}">${safeText(issue.document)} · ${t('pdfPage')} ${Number(issue.page)} · ${safeText(issue.comment)}</button></li>`).join('')
    container.innerHTML = `<section class="checklist-review-overview" aria-label="${t('checklistReview')}"><div><div><strong>${t('reviewCounts')}</strong><p>${countText}</p></div><button class="primary-button" id="report-missing-open" type="button">${t('markMissing')}</button></div>${issues ? `<details class="review-issues-list"><summary>${t('missingReports')} (${currentChecklistReview.issues.length})</summary><ul>${issues}</ul></details>` : ''}</section>`
    byId('report-missing-open')?.addEventListener('click', openMissingRequirementDialog)
    container.querySelectorAll('[data-view-review-issue]').forEach((button) => button.addEventListener('click', () => {
      const issue = currentChecklistReview.issues[Number(button.dataset.viewReviewIssue)]
      if (issue) openSourceDialog({ document: issue.document, document_id: issue.documentId, pages: [issue.page] }, issue.page)
    }))
  }

  function bindChecklistReviewControls(jobId) {
    if (!jobId) return
    byId('checklist-items').querySelectorAll('[data-open-source]').forEach((button) => button.addEventListener('click', () => {
      const item = currentChecklist?.items?.find((entry) => String(entry.id) === String(button.dataset.openSource))
      if (item) openSourceDialog(item.source || {}, Number(button.dataset.sourcePage), item)
    }))
    byId('checklist-items').querySelectorAll('[data-open-review]').forEach((button) => button.addEventListener('click', () => openRequirementReviewDialog(button.dataset.openReview)))
  }

  function openRequirementReviewDialog(itemId) {
    const item = currentChecklist?.items?.find((entry) => String(entry.id) === String(itemId))
    if (!item || !currentChecklistJobId) return
    const review = currentChecklistReview.items?.[itemId] || { reviewType: 'unreviewed' }
    const dialog = byId('review-dialog')
    dialog.dataset.itemId = itemId
    dialog.dataset.jobId = currentChecklistJobId
    byId('review-item-id').textContent = item.id
    byId('review-dialog-title').textContent = item.requirement || item.id
    byId('review-type').value = review.reviewType || 'unreviewed'
    byId('review-comment').value = review.reviewType === 'correction_needed' ? review.comment || '' : ''
    byId('review-duplicate-comment').value = review.reviewType === 'duplicate' ? review.comment || '' : ''
    byId('review-suggested').value = review.suggestedRequirement || ''
    byId('review-duplicate-target').innerHTML = `<option value="">${t('duplicateTarget')}…</option>` + (currentChecklist.items || []).filter((entry) => String(entry.id) !== String(itemId)).map((entry) => `<option value="${safeText(entry.id)}">${safeText(entry.id)} · ${safeText(entry.personnel?.role || entry.requirement)}</option>`).join('')
    byId('review-duplicate-target').value = review.duplicateOfItemId || ''
    byId('review-save-state').textContent = ''
    syncReviewFields()
    dialog.showModal()
  }

  function syncReviewFields() {
    const type = byId('review-type').value
    const correction = type === 'correction_needed'
    const duplicate = type === 'duplicate'
    byId('review-correction-fields').classList.toggle('hidden', !correction)
    byId('review-comment').required = correction
    byId('review-duplicate-fields').classList.toggle('hidden', !duplicate)
    byId('review-duplicate-target').required = duplicate
  }

  async function saveRequirementReview(event) {
    event.preventDefault()
    const dialog = byId('review-dialog')
    const itemId = dialog.dataset.itemId
    const jobId = dialog.dataset.jobId
    const button = byId('review-save')
    button.disabled = true
    byId('review-save-state').textContent = t('saving')
    const payload = {
      reviewType: byId('review-type').value,
      comment: payloadReviewComment(),
      suggestedRequirement: byId('review-type').value === 'correction_needed' ? byId('review-suggested').value.trim() : '',
      duplicateOfItemId: byId('review-duplicate-target').value,
    }
    try {
      const result = await api(`/api/v1/jobs/${jobId}/requirements/${encodeURIComponent(itemId)}/review`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      currentChecklistReview.items ||= {}
      currentChecklistReview.items[itemId] = result.review
      const label = [...byId('checklist-items').querySelectorAll('[data-review-label-for]')].find((node) => node.dataset.reviewLabelFor === itemId)
      const note = [...byId('checklist-items').querySelectorAll('[data-review-comment-for]')].find((node) => node.dataset.reviewCommentFor === itemId)
      if (label) label.textContent = reviewLabel(result.review.reviewType)
      if (note) {
        const detail = reviewDetailText(result.review)
        note.textContent = detail
        note.classList.toggle('hidden', !detail)
      }
      dialog.close()
      renderChecklistReviewOverview()
      showToast(t('reviewSaved'))
    } catch (error) {
      byId('review-save-state').textContent = `${t('reviewSaveFailed')}: ${error.message}`
    } finally {
      button.disabled = false
    }
  }

  function payloadReviewComment() {
    const type = byId('review-type').value
    if (type === 'duplicate') return byId('review-duplicate-comment').value.trim()
    if (type === 'correction_needed') return byId('review-comment').value.trim()
    return ''
  }

  function openMissingRequirementDialog() {
    const workspace = workspaces.find((entry) => entry.id === currentChecklistWorkspaceId)
    if (!workspace?.files.length || !currentChecklistJobId) return
    const dialog = byId('missing-dialog')
    byId('missing-document').innerHTML = workspace.files.map((file) => `<option value="${safeText(file.id)}" data-page-count="${Number(file.pageCount)}">${safeText(file.name)}</option>`).join('')
    const selected = byId('missing-document').selectedOptions[0]
    byId('missing-page').max = selected?.dataset.pageCount || ''
    byId('missing-page').value = '1'
    byId('missing-description').value = ''
    byId('missing-save-state').textContent = ''
    dialog.showModal()
  }

  async function saveMissingRequirement(event) {
    event.preventDefault()
    const button = byId('missing-save')
    button.disabled = true
    byId('missing-save-state').textContent = t('saving')
    const payload = {
      documentId: byId('missing-document').value,
      page: Number(byId('missing-page').value),
      description: byId('missing-description').value.trim(),
    }
    try {
      const result = await api(`/api/v1/jobs/${currentChecklistJobId}/review-issues`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      currentChecklistReview.issues ||= []
      currentChecklistReview.issues.push(result.issue)
      byId('missing-dialog').close()
      renderChecklistReviewOverview()
      showToast(t('missingSaved'))
    } catch (error) {
      byId('missing-save-state').textContent = `${t('missingSaveFailed')}: ${error.message}`
    } finally {
      button.disabled = false
    }
  }

  function bindWorkflowEditor(jobId) {
    if (!jobId) return
    const dialog = byId('coordination-dialog')
    byId('checklist-items').querySelectorAll('[data-open-coordination]').forEach((button) => {
      button.addEventListener('click', () => openCoordinationDialog(jobId, button.dataset.openCoordination, button.closest('.requirement-row')))
    })
    dialog.querySelectorAll('[data-workflow-field]').forEach((field) => {
      field.oninput = () => {
        const itemId = dialog.dataset.itemId
        const card = dialog._requirementCard
        const key = `${jobId}:${itemId}`
        clearTimeout(workflowSaveTimers.get(key))
        workflowSaveTimers.set(key, setTimeout(() => {
          workflowSaveTimers.delete(key)
          saveWorkflowState(jobId, itemId, dialog, card)
        }, 700))
      }
      field.onchange = () => {
        const itemId = dialog.dataset.itemId
        const key = `${jobId}:${itemId}`
        clearTimeout(workflowSaveTimers.get(key))
        workflowSaveTimers.delete(key)
        saveWorkflowState(jobId, itemId, dialog, dialog._requirementCard)
      }
    })
  }

  function openCoordinationDialog(jobId, itemId, card) {
    const dialog = byId('coordination-dialog')
    const item = (currentChecklist?.items || []).find((entry) => String(entry.id) === String(itemId))
    if (!item) return
    const previousItemId = dialog.dataset.itemId
    const previousJobId = dialog.dataset.jobId
    if (previousItemId && previousJobId) {
      const previousKey = `${previousJobId}:${previousItemId}`
      if (workflowSaveTimers.has(previousKey)) {
        clearTimeout(workflowSaveTimers.get(previousKey))
        workflowSaveTimers.delete(previousKey)
        saveWorkflowState(previousJobId, previousItemId, dialog, dialog._requirementCard)
      }
    }
    const state = currentChecklistWorkflow[itemId] || { workStatus: 'not_assigned', division: '', assignee: '', deadline: '', note: '' }
    dialog.dataset.itemId = itemId
    dialog.dataset.jobId = jobId
    dialog._requirementCard = card
    byId('coordination-item-id').textContent = item.id
    byId('coordination-item-title').textContent = item.requirement || ''
    byId('coordination-item-evidence').textContent = item.evidence || t('evidenceUnspecified')
    const source = item.source || {}
    const pageLabel = Array.isArray(source.pages) && source.pages.length ? `${t('pdfPage')} ${source.pages.join(', ')}` : t('citationReview')
    byId('coordination-item-source').textContent = [source.document, pageLabel, source.section].filter(Boolean).join(' · ')
    const values = { workStatus: state.workStatus || 'not_assigned', division: state.division || '', assignee: state.assignee || '', deadline: state.deadline || '', note: state.note || '' }
    dialog.querySelectorAll('[data-workflow-field]').forEach((field) => { field.value = values[field.dataset.workflowField] || '' })
    byId('coordination-update-text').value = ''
    byId('coordination-update-state').textContent = ''
    renderCoordinationNotes(state.notes || [])
    byId('coordination-save-state').textContent = state.updatedAt ? t('saved') : ''
    dialog.showModal()
  }

  function renderCoordinationNotes(notes) {
    const container = byId('coordination-note-list')
    container.innerHTML = notes.length
      ? notes.map((entry) => {
        const createdAt = new Date(entry.createdAt)
        const timestamp = Number.isNaN(createdAt.getTime()) ? entry.createdAt : createdAt.toLocaleString(language === 'id' ? 'id-ID' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' })
        return `<article class="coordination-note-entry"><time datetime="${safeText(entry.createdAt)}">${safeText(timestamp)}</time><p>${safeText(entry.note)}</p></article>`
      }).join('')
      : `<p class="coordination-no-updates">${t('noCoordinationUpdates')}</p>`
  }

  async function addCoordinationNote() {
    const dialog = byId('coordination-dialog')
    const itemId = dialog.dataset.itemId
    const jobId = dialog.dataset.jobId
    const note = byId('coordination-update-text').value.trim()
    if (!itemId || !jobId || !note) return
    const button = byId('coordination-add-update')
    const stateLabel = byId('coordination-update-state')
    button.disabled = true
    stateLabel.textContent = t('addingUpdate')
    try {
      const result = await api(`/api/v1/jobs/${jobId}/requirements/${encodeURIComponent(itemId)}/workflow/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note }),
      })
      const workflow = currentChecklistWorkflow[itemId] || { workStatus: 'not_assigned', division: '', assignee: '', deadline: '', note: '' }
      workflow.notes = [result.note, ...(workflow.notes || [])]
      currentChecklistWorkflow[itemId] = workflow
      if (dialog.dataset.itemId === itemId) {
        byId('coordination-update-text').value = ''
        renderCoordinationNotes(workflow.notes)
        stateLabel.textContent = t('saved')
      }
    } catch (error) {
      if (dialog.dataset.itemId === itemId) stateLabel.textContent = `${t('saveFailed')}: ${error.message}`
    } finally {
      button.disabled = false
    }
  }

  function saveWorkflowState(jobId, itemId, editor, card) {
    const queueKey = `${jobId}:${itemId}`
    const previous = workflowSaveQueues.get(queueKey) || Promise.resolve()
    const payload = Object.fromEntries(Array.from(editor.querySelectorAll('[data-workflow-field]'), (field) => [field.dataset.workflowField, field.value]))
    const save = previous.catch(() => {}).then(() => persistWorkflowState(jobId, itemId, payload, editor.querySelector('[data-workflow-save-state]'), card))
    workflowSaveQueues.set(queueKey, save)
    return save.finally(() => {
      if (workflowSaveQueues.get(queueKey) === save) workflowSaveQueues.delete(queueKey)
    })
  }

  async function persistWorkflowState(jobId, itemId, payload, stateLabel, card) {
    const timerKey = `${jobId}:${itemId}`
    clearTimeout(workflowSaveTimers.get(timerKey))
    if (stateLabel) stateLabel.textContent = t('saving')
    try {
      const result = await api(`/api/v1/jobs/${jobId}/requirements/${encodeURIComponent(itemId)}/workflow`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      currentChecklistWorkflow[itemId] = { ...result.workflow, notes: currentChecklistWorkflow[itemId]?.notes || [] }
      if (stateLabel) stateLabel.textContent = t('saved')
      const statusLabel = card?.querySelector('.coordination-state')
      if (statusLabel) statusLabel.textContent = `${({ not_assigned: t('workNotAssigned'), not_started: t('workNotStarted'), in_progress: t('workInProgress'), done: t('workDone') })[result.workflow.workStatus] || t('workNotAssigned')}${result.workflow.division ? ` · ${result.workflow.division}` : ''}`
      renderChecklistCoordinationSummary()
    } catch (error) {
      if (stateLabel) stateLabel.textContent = `${t('saveFailed')}: ${error.message}`
    }
  }

  function renderChecklistCoordinationSummary() {
    const items = Array.isArray(currentChecklist?.items) ? currentChecklist.items : []
    if (!items.length) return
    const counts = items.reduce((result, item) => {
      const state = currentChecklistWorkflow[item.id] || { workStatus: 'not_assigned' }
      const status = ['not_assigned', 'not_started', 'in_progress', 'done'].includes(state.workStatus) ? state.workStatus : 'not_assigned'
      result[status] += 1
      return result
    }, { not_assigned: 0, not_started: 0, in_progress: 0, done: 0 })
    const summary = t('workflowSummary').replace('{done}', counts.done).replace('{inProgress}', counts.in_progress).replace('{notStarted}', counts.not_started).replace('{notAssigned}', counts.not_assigned)
    const container = byId('checklist-coordination-summary')
    container.innerHTML = `<div class="coordination-overview"><div><strong>${t('coordinationProgress')}</strong><span>${counts.done}/${items.length} ${t('workDone')}</span></div><progress max="${items.length}" value="${counts.done}" aria-label="${t('coordinationProgress')}"></progress><small>${summary}</small></div>`
  }

  async function loadLatestChecklist(workspaceId) {
    const loading = byId('checklist-loading')
    const errorState = byId('checklist-load-error')
    byId('checklist-loading-message').textContent = t('loadingChecklist')
    byId('checklist-active-status').classList.add('hidden')
    loading.classList.remove('hidden')
    errorState.classList.add('hidden')
    byId('checklist-empty').classList.add('hidden')
    byId('checklist-content').classList.add('hidden')
    const workspace = workspaces.find((item) => item.id === workspaceId)
    try {
      const [latest, active] = await Promise.all([
        api(`/api/v1/workspaces/${workspaceId}/checklist/latest`),
        api(`/api/v1/workspaces/${workspaceId}/checklist/active`),
      ])
      if (workspace) {
        workspace.latestChecklist = latest
        workspace.activeChecklistJob = active
        workspace.checklistStatus = 'ready'
      }
      if (active && workspace) {
        byId('checklist-loading-message').textContent = t('hermesPreparing')
        byId('checklist-active-status').classList.remove('hidden')
        void monitorChecklistJob(workspace, active.jobId)
        return
      }
      renderChecklist(latest?.checklist, latest?.checklistPath, true, latest?.jobId, latest?.workflow, latest?.review, latest?.workspaceId || workspaceId)
    } catch (error) {
      loading.classList.add('hidden')
      byId('checklist-load-error-message').textContent = `${t('checklistLoadFailed')} ${error.message}`
      errorState.classList.remove('hidden')
    }
  }

  function showChecklistWorkspaceState() {
    const loading = byId('checklist-loading')
    const errorState = byId('checklist-load-error')
    if (workspacesLoadState === 'loading') {
      byId('checklist-loading-message').textContent = t('loadingWorkspaces')
      byId('checklist-active-status').classList.add('hidden')
      loading.classList.remove('hidden')
      errorState.classList.add('hidden')
      byId('checklist-empty').classList.add('hidden')
      byId('checklist-content').classList.add('hidden')
    } else if (workspacesLoadState === 'error') {
      loading.classList.add('hidden')
      byId('checklist-active-status').classList.add('hidden')
      byId('checklist-load-error-message').textContent = t('workspaceLoadFailed')
      errorState.classList.remove('hidden')
      byId('checklist-empty').classList.add('hidden')
      byId('checklist-content').classList.add('hidden')
    } else {
      renderChecklist(null)
    }
  }

  async function monitorChecklistJob(workspace, jobId) {
    if (pollingChecklistJobIds.has(jobId)) return
    pollingChecklistJobIds.add(jobId)
    workspace.activeChecklistJob = { jobId, status: 'processing' }
    workspace.checklistStatus = 'ready'
    const note = () => activeWorkspaceId === workspace.id ? byId('processing-message') : null
    if (note()) note().textContent = t('hermesPreparing')
    syncWorkspaceChecklistActions(workspace)
    const timeoutAt = Date.now() + 15 * 60 * 1000
    try {
      while (Date.now() < timeoutAt && workspace.activeChecklistJob?.jobId === jobId) {
        await new Promise((resolve) => setTimeout(resolve, 2500))
        const job = await api(`/api/v1/jobs/${jobId}`)
        if (job.status === 'completed') {
          workspace.latestChecklist = { checklist: job.checklist, checklistPath: job.checklistPath, jobId: job.id, workflow: job.workflow, review: job.review, workspaceId: workspace.id }
          workspace.activeChecklistJob = null
          workspace.checklistStatus = 'ready'
          if (note()) note().textContent = t('checklistReady')
          syncWorkspaceChecklistActions(workspace)
          if (activeWorkspaceId === workspace.id && activeView === 'checklist') {
            renderChecklist(job.checklist, job.checklistPath, true, job.id, job.workflow, job.review, workspace.id)
          } else if (detailDialog.open && activeWorkspaceId === workspace.id) {
            renderChecklist(job.checklist, job.checklistPath, true, job.id, job.workflow, job.review, workspace.id)
            detailDialog.close()
            navigate('checklist')
          }
          showToast(t('checklistReadyCount').replace('{count}', job.checklist?.items?.length || 0))
          return
        }
        if (job.status === 'failed' || job.status === 'superseded') {
          workspace.activeChecklistJob = null
          workspace.checklistStatus = 'ready'
          if (note()) note().textContent = `${t('checklistFailed')}: ${job.error || job.status}`
          syncWorkspaceChecklistActions(workspace)
          if (activeView === 'checklist' && activeWorkspaceId === workspace.id) {
            if (workspace.latestChecklist?.checklist) {
              const latest = workspace.latestChecklist
              renderChecklist(latest.checklist, latest.checklistPath, true, latest.jobId, latest.workflow, latest.review, workspace.id)
            } else {
              byId('checklist-loading').classList.add('hidden')
              byId('checklist-active-status').classList.add('hidden')
              byId('checklist-load-error-message').textContent = `${t('checklistFailed')}: ${job.error || job.status}`
              byId('checklist-load-error').classList.remove('hidden')
            }
          }
          if (activeWorkspaceId === workspace.id) showToast(`${t('checklistFailed')}: ${job.error || job.status}`)
          return
        }
      }
      if (note()) note().textContent = t('checklistSlow')
      if (activeView === 'checklist' && activeWorkspaceId === workspace.id) {
        byId('checklist-loading-message').textContent = t('checklistSlow')
        byId('checklist-active-status').classList.remove('hidden')
      }
    } catch (error) {
      if (note()) note().textContent = t('checklistStatusFailed')
      if (activeView === 'checklist' && activeWorkspaceId === workspace.id) {
        byId('checklist-loading-message').textContent = t('checklistStatusFailed')
        byId('checklist-active-status').classList.remove('hidden')
      }
      if (activeWorkspaceId === workspace.id) showToast(`${t('checklistStatusFailed')} ${error.message}`)
    } finally {
      pollingChecklistJobIds.delete(jobId)
      syncWorkspaceChecklistActions(workspace)
    }
  }

  async function generateChecklist() {
    const workspace = activeWorkspace()
    if (!workspace) return
    if (workspace.checklistStatus === 'loading') return
    if (workspace.checklistStatus === 'error') {
      await refreshWorkspaceChecklistState(workspace)
      return
    }
    if (workspace.activeChecklistJob) {
      await monitorChecklistJob(workspace, workspace.activeChecklistJob.jobId)
      return
    }
    if (!workspace.files.length) {
      showToast(t('atLeastOnePdf'))
      return
    }
    const button = byId('generate-button')
    const note = byId('processing-message')
    button.disabled = true
    button.textContent = t('starting')
    note.textContent = t('buildQueued')
    try {
      const started = await api(`/api/v1/workspaces/${workspace.id}/checklist`, { method: 'POST' })
      workspace.activeChecklistJob = { jobId: started.jobId, status: started.status }
      workspace.checklistStatus = 'ready'
      note.textContent = t('hermesPreparing')
      syncWorkspaceChecklistActions(workspace)
      await monitorChecklistJob(workspace, started.jobId)
    } catch (error) {
      note.textContent = `${t('checklistFailed')}: ${error.message}`
      showToast(`${t('checklistFailed')}: ${error.message}`)
      syncWorkspaceChecklistActions(workspace)
    }
  }

  function navigate(view) {
    const names = { workspace: t('overview'), checklist: t('requirements'), documents: t('documents') }
    activeView = names[view] ? view : 'workspace'
    Object.keys(names).forEach((key) => byId(`view-${key}`).classList.toggle('hidden', key !== view))
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === view))
    byId('crumb-current').textContent = names[view] || 'Overview'
    if (view === 'checklist') {
      if (activeWorkspaceId) loadLatestChecklist(activeWorkspaceId)
      else showChecklistWorkspaceState()
    }
    if (view === 'documents') renderDocuments()
  }

  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.view)))
  document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.go)))
  const sidebar = byId('sidebar')
  const sidebarRevealTrigger = byId('sidebar-reveal-trigger')
  const revealSidebar = () => document.body.classList.add('sidebar-revealed')
  const hideSidebar = () => document.body.classList.remove('sidebar-revealed')
  sidebarRevealTrigger.addEventListener('pointerenter', revealSidebar)
  sidebarRevealTrigger.addEventListener('focus', () => {
    revealSidebar()
    sidebar.querySelector('.nav-item')?.focus()
  })
  sidebar.addEventListener('pointerleave', () => {
    if (!sidebar.contains(document.activeElement)) hideSidebar()
  })
  sidebar.addEventListener('focusout', (event) => {
    if (!sidebar.contains(event.relatedTarget) && event.relatedTarget !== sidebarRevealTrigger) hideSidebar()
  })
  window.matchMedia('(hover: hover) and (min-width: 781px)').addEventListener('change', syncSidebarBehavior)
  byId('language-select').addEventListener('change', (event) => {
    language = event.target.value === 'id' ? 'id' : 'en'
    localStorage.setItem('docintel.language', language)
    applyLanguage()
  })
  byId('new-workspace').addEventListener('click', openWorkspaceDialog)
  byId('empty-create').addEventListener('click', openWorkspaceDialog)
  byId('workspace-close').addEventListener('click', () => workspaceDialog.close('cancel'))
  byId('workspace-cancel').addEventListener('click', () => workspaceDialog.close('cancel'))
  workspaceForm.addEventListener('submit', createWorkspace)
  workspaceDialog.addEventListener('close', () => workspaceForm.reset())
  byId('workspace-retry').addEventListener('click', loadWorkspaces)
  byId('documents-retry').addEventListener('click', loadWorkspaces)
  byId('delete-document-close').addEventListener('click', () => deleteDocumentDialog.close())
  byId('delete-document-cancel').addEventListener('click', () => deleteDocumentDialog.close())
  deleteDocumentDialog.addEventListener('close', () => { pendingDeleteDocumentId = null })
  byId('delete-document-confirm').addEventListener('click', async () => {
    const workspace = activeWorkspace()
    const documentId = pendingDeleteDocumentId
    if (!workspace || !documentId) return
    const button = byId('delete-document-confirm')
    button.disabled = true
    try {
      await api(`/api/v1/workspaces/${workspace.id}/documents/${documentId}`, { method: 'DELETE' })
      workspace.files = workspace.files.filter((file) => file.id !== documentId)
      workspace.latestChecklist = null
      syncWorkspaceChecklistActions(workspace)
      deleteDocumentDialog.close()
      renderFiles()
      renderWorkspaces()
      renderDocuments()
    } catch (error) {
      showToast(`${t('couldNotRemove')}: ${error.message}`)
    } finally {
      button.disabled = false
    }
  })
  byId('dismiss-notice').addEventListener('click', () => byId('build-notice').remove())
  byId('about-button').addEventListener('click', () => aboutDialog.showModal())
  byId('about-close').addEventListener('click', () => aboutDialog.close())
  byId('about-done').addEventListener('click', () => aboutDialog.close())
  byId('coordination-close').addEventListener('click', () => coordinationDialog.close())
  byId('coordination-done').addEventListener('click', () => coordinationDialog.close())
  byId('coordination-add-update').addEventListener('click', addCoordinationNote)
  coordinationDialog.addEventListener('close', () => {
    const { itemId, jobId } = coordinationDialog.dataset
    const timerKey = `${jobId}:${itemId}`
    if (!workflowSaveTimers.has(timerKey)) return
    clearTimeout(workflowSaveTimers.get(timerKey))
    workflowSaveTimers.delete(timerKey)
    saveWorkflowState(jobId, itemId, coordinationDialog, coordinationDialog._requirementCard)
  })
  byId('source-close').addEventListener('click', () => byId('source-dialog').close())
  byId('source-dialog').addEventListener('close', () => { byId('source-pdf-frame').src = 'about:blank' })
  byId('checklist-retry').addEventListener('click', () => {
    if (activeWorkspaceId) loadLatestChecklist(activeWorkspaceId)
    else if (currentChecklistWorkspaceId) loadLatestChecklist(currentChecklistWorkspaceId)
    else loadWorkspaces()
  })
  byId('checklist-active-status').addEventListener('click', () => {
    if (activeWorkspaceId) openWorkspace(activeWorkspaceId)
  })
  byId('review-close').addEventListener('click', () => byId('review-dialog').close())
  byId('review-cancel').addEventListener('click', () => byId('review-dialog').close())
  byId('review-type').addEventListener('change', syncReviewFields)
  byId('review-form').addEventListener('submit', saveRequirementReview)
  byId('missing-close').addEventListener('click', () => byId('missing-dialog').close())
  byId('missing-cancel').addEventListener('click', () => byId('missing-dialog').close())
  byId('missing-form').addEventListener('submit', saveMissingRequirement)
  byId('missing-document').addEventListener('change', () => {
    const selected = byId('missing-document').selectedOptions[0]
    const pageInput = byId('missing-page')
    pageInput.max = selected?.dataset.pageCount || ''
    if (Number(pageInput.value) > Number(pageInput.max)) pageInput.value = pageInput.max || '1'
  })
  byId('detail-close').addEventListener('click', () => detailDialog.close())
  byId('detail-done').addEventListener('click', () => detailDialog.close())
  byId('generate-button').addEventListener('click', generateChecklist)
  byId('view-checklist-button').addEventListener('click', () => {
    const latest = activeWorkspace()?.latestChecklist
    if (!latest) return
    detailDialog.close()
    renderChecklist(latest.checklist, latest.checklistPath, true, latest.jobId, latest.workflow, latest.review, latest.workspaceId || activeWorkspaceId)
    navigate('checklist')
  })
  pdfInput.addEventListener('change', (event) => { addFiles(event.target.files); event.target.value = '' })
  const dropZone = byId('drop-zone')
  dropZone.addEventListener('dragover', (event) => { event.preventDefault(); dropZone.classList.add('dragging') })
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragging'))
  dropZone.addEventListener('drop', (event) => { event.preventDefault(); dropZone.classList.remove('dragging'); addFiles(event.dataTransfer.files) })
  dropZone.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pdfInput.click() } })

  ;[workspaceDialog, detailDialog, deleteDocumentDialog, aboutDialog, coordinationDialog, byId('source-dialog'), byId('review-dialog'), byId('missing-dialog')].forEach((dialog) => dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect()
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
    if (outside) dialog.close()
  }))
  byId('upload-state').classList.remove('visible')
  syncSidebarBehavior()
  applyLanguage()
  loadWorkspaces()
})()
