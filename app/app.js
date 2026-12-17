import { createChecklistReviewFeature } from './checklist-review.js'
import { createCoordinationFeature } from './coordination.js'
import { createChecklistView } from './checklist-view.js'

(() => {
  const translations = {
    en: {
      workspaceNav: 'WORKSPACE', tenderWorkspace: 'Tender workspace', requirements: 'Requirements', documents: 'Documents',
      language: 'Language', workspaces: 'Workspaces', workspaceSections: 'Workspace tabs', overview: 'Overview', prototype: 'Prototype', aboutBuild: 'About this build', collapseSidebar: 'Collapse sidebar', expandSidebar: 'Expand sidebar',
      tenderDesk: 'TENDER REVIEW DESK', headline: 'One tender, one clear workspace.', intro: 'Keep the RFP and its annexes together while your team reviews requirements and evidence.', newWorkspace: 'New workspace',
      internalPrototype: 'Internal prototype.', privacyNotice: 'PDFs are stored on this server and converted there. Checklist generation uses the Hermes model configured by the administrator.',
      yourWorkspaces: 'Your workspaces', sharedWorkspaces: 'Shared workspaces', workspacesHeading: 'Workspaces', workspaceSubhead: 'Tender documents, gathered in one place.', recentlyUpdated: 'Recently updated', noWorkspaces: 'No workspaces yet', startWorkspace: 'Start with the tender opportunity your team is reviewing. Keep its RFP and annexes together in one place.', createWorkspace: 'Create a workspace', noDocsSession: 'No tender documents have been added in this session.', footerLine: 'Evidence first. Decisions stay with your team.',
      reviewQueue: 'REVIEW QUEUE', requirementsIntro: 'Candidate items need a source citation and human review before they become commitments.', noChecklist: 'No checklist yet', noChecklistHelp: 'Build a checklist from the Documents tab.', goTenderWorkspace: 'Go to documents', viewChecklist: 'View checklist', buildNewChecklist: 'Build new checklist', draftReview: 'DRAFT FOR HUMAN REVIEW', sourceMaterial: 'SOURCE MATERIAL', documentsIntro: 'Keep each RFP and annex in the tender package it belongs to.', noDocuments: 'No documents yet', noDocumentsHelp: 'Upload tender PDFs to a workspace to see their extraction status here.',
      newPackage: 'NEW PACKAGE', createTenderWorkspace: 'Create a tender workspace', workspaceRule: 'Use one workspace for one tender opportunity and all its related files.', workspaceName: 'Workspace name', required: 'Required', optional: 'Optional', workspacePlaceholder: 'e.g. MASTRAN ITS - RFP', buyerOrg: 'Buyer or organization', buyerPlaceholder: 'Organization name', closingDate: 'Tender closing date', cancel: 'Cancel', closeDialog: 'Close dialog', tenderPackage: 'TENDER PACKAGE', sourceDocuments: 'Source documents', sourceDocumentsHelp: 'Original PDFs are stored on this server; page-marked Markdown and local OCR text are extracted there.', addTenderPdfs: 'Add tender PDFs', dropFiles: 'Choose files or drop them here · PDF · up to 100 MB each', done: 'Done', buildChecklist: 'Build requirement checklist', buildStatus: 'BUILD STATUS', prototypeFeatures: 'What works in this prototype', featureWorkspace: 'Create persistent tender workspaces on this server.', featureUpload: 'Upload PDFs and keep the original files unchanged.', featureExtract: 'Extract page-marked Markdown and run local OCR on pages without selectable text.', featureChecklist: 'Generate a sales screening checklist, open its source pages, and record reviewer feedback.', prototypeLimit: 'Local sign-in and owner-controlled read-only sharing are enabled. Accounts are provisioned by an operator; there is no Zimbra connection or public registration. Use HTTPS before sending credentials over a network. OCR and local visual findings need human verification; CPU visual analysis may take several minutes per page. Full technical compliance review is not included.', understood: 'Understood',
      created: 'Created', buyer: 'Buyer', closing: 'Closing', saved: 'Saved', document: 'document', documentsPlural: 'documents', pdf: 'PDF', pdfs: 'PDFs',
      savedServerReady: 'Saved on this server · page-marked Markdown ready', checkOcrNeeded: 'Check/OCR needed', textMissingPages: 'Text missing on PDF pages', savedServer: 'Saved on the server. Page-marked Markdown is ready for Hermes.', textExtracted: 'Text extracted', reviewNeeded: 'Review needed', selectableTextMissing: 'Selectable text missing', visualReview: 'OCR or visual review needed', page: 'page', pages: 'pages', pageMarkdownReady: 'page-marked Markdown ready', openWorkspace: 'Open workspace', tenderWorkspaceLabel: 'TENDER WORKSPACE', pdfAcross: 'PDFs across', tenderWorkspacePlural: 'tender workspaces',
      uploading: 'Uploading and extracting pages on the server…', uploadFailed: 'Upload failed', onlyPdf: 'PDF files only', exceedsLimit: 'exceeds 100 MB', savedConverted: 'Saved and converted.', docsNeedReview: 'document(s) have pages without selectable text; review/OCR is needed.', visualPages: 'Pages with images', reviewVisualPage: 'Review page locally', visualQueued: 'Visual review queued. It may take several minutes on this server.', visualProcessing: 'Local visual review in progress…', visualComplete: 'Local visual findings · verify against the source PDF.', visualFailed: 'Local visual review failed. Try again later.', sourcePage: 'Open source page', visualRetry: 'Retry visual review', buildQueued: 'Saving a checklist job. Hermes will read the page-marked Markdown files.', starting: 'Starting…', hermesReviewing: 'Hermes is reviewing…', hermesPreparing: 'Hermes is preparing the sales screening checklist. The job continues on the server; avoid starting another checklist.', checklistReady: 'Checklist is ready for review.',
      draftChecklist: 'Draft checklist for human review.', savedAs: 'Saved as', inWorkspace: 'in this workspace.', reviewCoverage: 'Review source coverage', needsReview: 'Needs review', priorityAssess: 'Priority not assessed', criticalGroup: 'Critical bid gates', criticalDesc: 'Pass/fail conditions, submission deadlines, or rules that may make a bid non-responsive.', highGroup: 'High evaluation impact', highDesc: 'Scored criteria and material thresholds that affect qualification or award.', standardGroup: 'Other bid requirements', standardDesc: 'Address these requirements; the source does not state a pass/fail or scoring impact.', afterAward: 'After award', afterAwardDesc: 'Contract delivery obligations. These are not bid/no-bid gates.', priorityMissing: 'This saved checklist has no source-grounded priority labels.', personnelDetails: 'Personnel details', personnelRole: 'Position', personnelQuantity: 'Required quantity', personnelEducation: 'Education', personnelExperience: 'Experience', personnelCertifications: 'Certifications',
      criticalBadge: 'Critical gate', highBadge: 'High impact', standardBadge: 'Standard', afterAwardBadge: 'After award', whyMatters: 'Why it matters:', evidenceUnspecified: 'Evidence not specified', citationReview: 'Citation needs review', pdfPage: 'PDF p.', noDeadline: 'No deadline stated', notAssessed: 'Not assessed', fulfillmentLabel: 'Fulfillment', priorityNotAssessedMessage: 'Priority was not assessed in this saved checklist.', rebuildSeparate: 'Rebuild it to separate disqualification risks, scored criteria, routine requirements, and post-award work.', rebuildPriorities: 'Rebuild with priorities', criticalGates: 'Critical gates', highImpact: 'High impact', otherBidItems: 'Other bid items', noChecklistItems: 'No checklist items were returned. Review the coverage notes or try again.', teamQuestions: 'Questions for the team', prioritySummary: 'Checklist priority summary', coordination: 'Coordination', coordinationProgress: 'Coordination progress', workStatusLabel: 'Follow-up status', workNotAssigned: 'Unassigned', workNotStarted: 'Not started', workInProgress: 'In progress', workDone: 'Done', division: 'Division/Department', divisionPlaceholder: 'e.g. Legal, Finance, Engineering', assignee: 'PIC', assigneePlaceholder: 'Name (optional)', coordinationDeadline: 'Deadline', coordinationNote: 'Coordination context', coordinationNotePlaceholder: 'Add context or next step', coordinationUpdates: 'Updates', noCoordinationUpdates: 'No updates yet.', updatePlaceholder: 'Add a progress update or explain a delay', addUpdate: 'Add update', addingUpdate: 'Adding…', saving: 'Saving…', saveFailed: 'Could not save', workflowSummary: '{done} done · {inProgress} in progress · {notStarted} not started · {notAssigned} unassigned', openCoordination: 'Open coordination', coordinationTask: 'TASK COORDINATION', closeDialog: 'Close dialog',
      backendUnavailable: 'DocIntel backend is unavailable', couldNotRemove: 'Could not remove document', couldNotCreate: 'Could not create workspace', pdfOnly: 'PDF files only', fileTooLarge: 'exceeds 100 MB', uploadSaved: 'PDF(s) saved to this server.', pdfsSaved: 'PDF(s) saved', failedToProcess: 'could not be processed.', uploadStatus: 'saved; processing failed', sortNotice: 'Workspaces are shown newest first in this prototype.', atLeastOnePdf: 'Upload at least one PDF before generating a checklist.',
      overviewCrumb: 'Overview', sortWorkspaces: 'Sort workspaces',
      checklistReview: 'Checklist review', markMissing: 'Report a missing requirement', reviewAction: 'Review item', reviewUnreviewed: 'Not reviewed', reviewConfirmed: 'Confirmed accurate', reviewCorrection: 'Needs correction', reviewDuplicate: 'Duplicate', reviewReset: 'Not reviewed', reviewConfirmChoice: 'Choose a review result', reviewComment: 'What should be corrected?', reviewCommentPlaceholder: 'Describe what is inaccurate or missing in this item', duplicateComment: 'Optional note', suggestedRequirement: 'Suggested wording (optional)', duplicateTarget: 'Duplicate of requirement', saveReview: 'Save review', reviewSaved: 'Review saved', reviewSaveFailed: 'Could not save review', sourcePageTitle: 'Source page', sourceNoLink: 'Source link unavailable or ambiguous', openPdfNewTab: 'Open PDF in a new tab', sourceEvidence: 'Checklist evidence to verify', sourceSection: 'Source section', evidenceLabel: 'Evidence note', reportMissingTitle: 'Report a missing requirement', reportMissingHelp: 'Record the source page and what the checklist missed. This report stays with this checklist.', sourceDocument: 'Source document', sourcePageNumber: 'PDF page number', missingDescription: 'What requirement was missed?', missingDescriptionPlaceholder: 'Describe the source statement that should be reviewed', submitMissing: 'Save report', missingSaved: 'Missing requirement reported', missingSaveFailed: 'Could not save report', missingReports: 'Reported missing requirements', noMissingReports: 'No missing requirements reported.', reviewCounts: 'Review progress', citationAmbiguous: 'This filename matches multiple documents; source link needs clarification.',
      categoryPersonnel: 'Personnel', categoryAdministrative: 'Administrative', categoryEligibility: 'Eligibility', categoryQualification: 'Qualification', categoryTechnical: 'Technical', categoryFinancial: 'Financial', categorySchedule: 'Schedule', categoryContract: 'Contract', categoryNeedsReview: 'Needs review', noProjectDocuments: 'No PDFs have been uploaded to this project yet.',
    },
    id: {
      workspaceNav: 'RUANG KERJA', tenderWorkspace: 'Ruang tender', requirements: 'Persyaratan', documents: 'Dokumen',
      language: 'Bahasa', workspaces: 'Ruang kerja', workspaceSections: 'Tab ruang kerja', overview: 'Ringkasan', prototype: 'Prototipe', aboutBuild: 'Tentang versi ini', collapseSidebar: 'Ciutkan sidebar', expandSidebar: 'Buka sidebar',
      tenderDesk: 'MEJA TINJAUAN TENDER', headline: 'Satu tender, satu ruang kerja yang jelas.', intro: 'Satukan RFP dan lampirannya saat tim meninjau persyaratan dan bukti.', newWorkspace: 'Ruang kerja baru',
      internalPrototype: 'Prototipe internal.', privacyNotice: 'PDF disimpan dan dikonversi di server ini. Pembuatan checklist menggunakan model Hermes yang dikonfigurasi administrator.',
      yourWorkspaces: 'Ruang kerja Anda', sharedWorkspaces: 'Ruang kerja yang dibagikan', workspacesHeading: 'Ruang kerja', workspaceSubhead: 'Dokumen tender terkumpul di satu tempat.', recentlyUpdated: 'Terakhir diperbarui', noWorkspaces: 'Belum ada ruang kerja', startWorkspace: 'Mulai dari tender yang sedang ditinjau tim. Simpan RFP dan lampirannya bersama-sama.', createWorkspace: 'Buat ruang kerja', noDocsSession: 'Belum ada dokumen tender yang ditambahkan.', footerLine: 'Utamakan bukti. Keputusan tetap di tangan tim Anda.',
      reviewQueue: 'ANTREAN TINJAUAN', requirementsIntro: 'Setiap butir perlu kutipan sumber dan tinjauan manusia sebelum menjadi komitmen.', noChecklist: 'Belum ada checklist', noChecklistHelp: 'Buat checklist dari tab Dokumen.', goTenderWorkspace: 'Buka dokumen', viewChecklist: 'Lihat checklist', buildNewChecklist: 'Buat checklist baru', draftReview: 'DRAF UNTUK DITINJAU', sourceMaterial: 'MATERI SUMBER', documentsIntro: 'Kelompokkan setiap RFP dan lampiran dalam paket tender yang sesuai.', noDocuments: 'Belum ada dokumen', noDocumentsHelp: 'Unggah PDF tender ke ruang kerja untuk melihat status ekstraksinya.',
      newPackage: 'PAKET BARU', createTenderWorkspace: 'Buat ruang tender', workspaceRule: 'Gunakan satu ruang kerja untuk satu peluang tender beserta semua berkasnya.', workspaceName: 'Nama ruang kerja', required: 'Wajib', optional: 'Opsional', workspacePlaceholder: 'mis. MASTRAN ITS - RFP', buyerOrg: 'Instansi atau pembeli', buyerPlaceholder: 'Nama instansi', closingDate: 'Batas akhir tender', cancel: 'Batal', closeDialog: 'Tutup dialog', tenderPackage: 'PAKET TENDER', sourceDocuments: 'Dokumen sumber', sourceDocumentsHelp: 'File sumber disimpan di server ini dan teks diekstrak secara lokal.', addTenderPdfs: 'Tambah dokumen tender', dropFiles: 'Pilih atau letakkan file di sini · PDF, DOCX, XLSX · maks. 100 MB per file', done: 'Selesai', buildChecklist: 'Buat checklist persyaratan', buildStatus: 'STATUS VERSI', prototypeFeatures: 'Fitur prototipe ini', featureWorkspace: 'Membuat ruang tender yang tersimpan di server ini.', featureUpload: 'Mengunggah PDF, DOCX, dan XLSX tanpa mengubah berkas aslinya.', featureExtract: 'Mengekstrak teks lokal dengan rujukan halaman, paragraf, tabel, sheet, dan sel.', featureChecklist: 'Membuat checklist, membuka sumber, dan mencatat tinjauan.', prototypeLimit: 'Login lokal dan berbagi baca-saja oleh pemilik sudah tersedia. Akun dibuat operator; tidak ada koneksi Zimbra atau pendaftaran publik. Gunakan HTTPS sebelum mengirim kredensial melalui jaringan. Hasil OCR dan analisis visual perlu ditinjau manusia; tinjauan kepatuhan teknis penuh belum tersedia.', understood: 'Mengerti',
      created: 'Dibuat', buyer: 'Pembeli', closing: 'Batas akhir', saved: 'Tersimpan', document: 'dokumen', documentsPlural: 'dokumen', pdf: 'PDF', pdfs: 'PDF',
      savedServerReady: 'Tersimpan di server · Markdown per halaman siap', checkOcrNeeded: 'Perlu diperiksa/OCR', textMissingPages: 'Teks tidak terbaca pada halaman PDF', savedServer: 'Tersimpan di server. Markdown per halaman siap dibaca Hermes.', textExtracted: 'Teks diekstrak', reviewNeeded: 'Perlu ditinjau', selectableTextMissing: 'Teks tidak dapat dipilih', visualReview: 'Perlu OCR atau pemeriksaan visual', page: 'halaman', pages: 'halaman', pageMarkdownReady: 'Markdown per halaman siap', openWorkspace: 'Buka ruang kerja', tenderWorkspaceLabel: 'RUANG TENDER', pdfAcross: 'PDF di', tenderWorkspacePlural: 'ruang tender',
      uploading: 'Mengunggah dan mengekstrak halaman di server…', uploadFailed: 'Gagal mengunggah', onlyPdf: 'Hanya file PDF', exceedsLimit: 'melebihi 100 MB', savedConverted: 'Tersimpan dan dikonversi.', docsNeedReview: 'dokumen memiliki halaman tanpa teks yang dapat dipilih; perlu ditinjau atau OCR.', visualPages: 'Halaman dengan gambar', reviewVisualPage: 'Tinjau halaman secara lokal', visualQueued: 'Tinjauan visual masuk antrean. Proses bisa memakan beberapa menit di server ini.', visualProcessing: 'Tinjauan visual lokal sedang berjalan…', visualComplete: 'Temuan visual lokal · periksa kembali PDF sumber.', visualFailed: 'Tinjauan visual lokal gagal. Coba lagi nanti.', sourcePage: 'Buka halaman sumber', visualRetry: 'Ulangi tinjauan visual', buildQueued: 'Menyiapkan tugas checklist. Hermes akan membaca file Markdown per halaman.', starting: 'Memulai…', hermesReviewing: 'Hermes sedang meninjau…', hermesPreparing: 'Hermes sedang menyiapkan checklist penyaringan penjualan. Proses berlanjut di server; jangan mulai checklist lain.', checklistReady: 'Checklist siap ditinjau.',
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
    checklistLoadFailed: 'Could not load this checklist.', checklistFailed: 'Checklist could not be generated', checklistSlow: 'This checklist is still processing. The job continues on the server; do not start another checklist.', viewJobStatus: 'View job status',
    sourcePdfFrameTitle: 'Tender source PDF page', checklistReadyCount: 'Checklist ready to review · {count} items',
    sourceDocumentsHelp: 'Original files stay on this server; text is extracted locally with references to pages, sections, and cells.',
    privacyNotice: 'Source files stay on this server. Checklist generation uses the Hermes model configured by the administrator.',
    noDocumentsHelp: 'Upload tender documents in PDF, DOCX, or XLSX format to a workspace to see their extraction status here.',
    savedServerReady: 'Saved on this server · searchable Markdown ready', savedServer: 'Saved on the server. Extracted Markdown is ready for Hermes.',
    uploading: 'Uploading and extracting text on the server…',
    featureUpload: 'Upload PDF, DOCX, and XLSX while preserving each original file.',
    featureExtract: 'Extract searchable Markdown locally with page, paragraph, table, sheet, and cell references.',
    buildQueued: 'Saving a checklist job. Hermes will read the extracted Markdown files.',
    deleteDocumentWarning: 'The original document and its extracted text will be removed from this workspace.',
    reportMissingHelp: 'Record the source location and what the checklist missed. This report stays with this checklist.',
    addTenderPdfs: 'Add tender documents', dropFiles: 'Choose files or drop them here · PDF, DOCX, XLSX · up to 100 MB each',
    pdfOnly: 'Supported formats: PDF, DOCX, XLSX', onlyPdf: 'Supported formats: PDF, DOCX, XLSX', atLeastOnePdf: 'Upload and extract at least one document before generating a checklist.',
    uploadSaved: 'Document(s) saved to this server.', pdfsSaved: 'Documents saved', sourcePageNumber: 'PDF page number',
    docxSourceLocator: 'Section, paragraph, or table row', docxSourcePlaceholder: 'e.g. Personnel section or Table 2 row 4', xlsxSourceLocator: 'Worksheet and cell range', sourceLocatorPlaceholder: 'e.g. Sheet Personnel!A1:D12',
    missingSourceLocator: 'Source section, paragraph, table row, or worksheet/cell range',
      openPdfNewTab: 'Open source file in a new tab', processingNote: '<strong>Files stay on this server.</strong> PDF pages, DOCX paragraphs and tables, and XLSX sheets and cells are extracted locally. Checklist generation sends the extracted Markdown to the configured Hermes API.',
  })
  Object.assign(translations.id, {
    noDocsSession: 'Buat ruang kerja untuk menyimpan paket tender di server ini.',
    newestFirst: 'Ruang kerja terbaru dahulu', loadingWorkspaces: 'Memuat ruang kerja…', loadingChecklist: 'Memuat checklist ruang kerja ini…',
    workspaceLoadFailed: 'Ruang kerja gagal dimuat. Periksa koneksi lalu coba lagi.', retry: 'Coba lagi',
    deleteDocumentTitle: 'Hapus dokumen ini?', deleteDocumentWarning: 'PDF dan teks hasil ekstraksinya akan dihapus dari ruang kerja ini.', deleteDocumentAction: 'Hapus dokumen',
    pdfBrowserNotice: 'Kontrol PDF disediakan oleh browser. Jangan gunakan fitur AI browser untuk dokumen tender kecuali penyedianya telah disetujui perusahaan.',
    checkingChecklist: 'Memeriksa checklist…', checkChecklistStatus: 'Cek status checklist', checklistStatusFailed: 'Status checklist gagal diperiksa. Coba lagi sebelum memulai checklist lain.',
    checklistLoadFailed: 'Checklist gagal dimuat.', checklistFailed: 'Checklist gagal dibuat', checklistSlow: 'Checklist masih diproses. Proses berlanjut di server; jangan mulai checklist lain.', viewJobStatus: 'Lihat status tugas',
    sourcePdfFrameTitle: 'Halaman PDF sumber tender', checklistReadyCount: 'Checklist siap ditinjau · {count} butir',
    sourceDocumentsHelp: 'File asli tersimpan di server ini; teks diekstrak secara lokal dengan rujukan halaman, bagian, dan sel.',
    privacyNotice: 'File sumber tetap tersimpan di server ini. Pembuatan checklist menggunakan model Hermes yang dikonfigurasi administrator.',
    noDocumentsHelp: 'Unggah dokumen tender berformat PDF, DOCX, atau XLSX untuk melihat status ekstraksinya.',
    savedServerReady: 'Tersimpan di server · Markdown hasil ekstraksi siap', savedServer: 'Tersimpan di server. Markdown hasil ekstraksi siap dibaca Hermes.',
    uploading: 'Mengunggah dan mengekstrak teks di server…',
    featureUpload: 'Unggah PDF, DOCX, dan XLSX dengan tetap menyimpan berkas aslinya.',
    featureExtract: 'Ekstrak Markdown secara lokal dengan rujukan halaman, paragraf, tabel, sheet, dan sel.',
    buildQueued: 'Menyiapkan tugas checklist. Hermes akan membaca file Markdown hasil ekstraksi.',
    deleteDocumentWarning: 'Dokumen asli dan teks hasil ekstraksinya akan dihapus dari ruang kerja ini.',
    reportMissingHelp: 'Catat lokasi sumber dan hal yang terlewat dari checklist. Laporan ini tersimpan pada checklist ini.',
    addTenderPdfs: 'Tambah dokumen tender', dropFiles: 'Pilih atau letakkan file di sini · PDF, DOCX, XLSX · maks. 100 MB per file',
    pdfOnly: 'Format yang didukung: PDF, DOCX, XLSX', onlyPdf: 'Format yang didukung: PDF, DOCX, XLSX', atLeastOnePdf: 'Unggah dan ekstrak setidaknya satu dokumen sebelum membuat checklist.',
    uploadSaved: 'Dokumen tersimpan di server.', pdfsSaved: 'Dokumen tersimpan', sourcePageNumber: 'Nomor halaman PDF',
    docxSourceLocator: 'Bagian, paragraf, atau baris tabel', docxSourcePlaceholder: 'mis. Bagian Tenaga Ahli atau Tabel 2 baris 4', xlsxSourceLocator: 'Nama sheet dan rentang sel', sourceLocatorPlaceholder: 'mis. Sheet Personel!A1:D12',
    missingSourceLocator: 'Bagian, paragraf, baris tabel, atau sheet/rentang sel sumber',
      openPdfNewTab: 'Buka file sumber di tab baru', processingNote: '<strong>File tetap tersimpan di server ini.</strong> Halaman PDF, paragraf dan tabel DOCX, serta sheet dan sel XLSX diekstrak secara lokal. Pembuatan checklist mengirim Markdown hasil ekstraksi ke Hermes yang dikonfigurasi.',
  })

  let language = localStorage.getItem('docintel.language') === 'id' ? 'id' : 'en'
  let sidebarCollapsed = localStorage.getItem('docintel.sidebar-collapsed') === 'true'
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
  let csrfToken = ''
  let signedInUser = null
  const byId = (id) => document.getElementById(id)
  const workspaceDialog = byId('workspace-dialog')
  const deleteDocumentDialog = byId('delete-document-dialog')
  const aboutDialog = byId('about-dialog')
  const coordinationDialog = byId('coordination-dialog')
  const documentInput = byId('document-input')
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
    document.querySelectorAll('[data-nav-label]').forEach((node) => {
      const label = t(node.dataset.navLabel)
      node.setAttribute('aria-label', label)
      node.title = label
    })
    byId('sidebar').setAttribute('aria-label', language === 'id' ? 'Navigasi utama' : 'Primary navigation')
    byId('brand-home').setAttribute('aria-label', language === 'id' ? 'Beranda DocIntel' : 'DocIntel home')
    byId('auth-title').textContent = language === 'id' ? 'Masuk ke DocIntel' : 'Sign in'
    byId('auth-description').textContent = language === 'id' ? 'Gunakan akun yang diberikan operator DocIntel.' : 'Use an account provided by your DocIntel administrator.'
    byId('auth-no-register').textContent = language === 'id' ? 'Akun dibuat oleh operator DocIntel. Pendaftaran publik dinonaktifkan.' : 'Accounts are created by the DocIntel operator. Public registration is disabled.'
    byId('login-submit').textContent = language === 'id' ? 'Masuk' : 'Sign in'
    byId('password-change-title').textContent = language === 'id' ? 'Ubah kata sandi' : 'Change your password'
    byId('password-change-copy').textContent = language === 'id' ? 'Buat kata sandi baru sebelum melanjutkan.' : 'Set a new password before continuing.'
    byId('new-password-label').textContent = language === 'id' ? 'Kata sandi baru' : 'New password'
    byId('confirm-password-label').textContent = language === 'id' ? 'Masukkan ulang kata sandi baru' : 'Re-enter new password'
    byId('password-guidance').textContent = language === 'id'
      ? 'Gunakan minimal 12 karakter, termasuk satu huruf besar dan satu karakter spesial (mis. ! atau #).'
      : 'Use at least 12 characters, including one uppercase letter and one special character (e.g. ! or #).'
    updatePasswordToggleLabels()
    byId('password-submit').textContent = language === 'id' ? 'Simpan kata sandi' : 'Update password'
    byId('logout-button').textContent = language === 'id' ? 'Keluar' : 'Sign out'
    byId('share-workspace-button').textContent = activeWorkspace()?.isShared ? (language === 'id' ? 'Hentikan berbagi' : 'Stop sharing') : (language === 'id' ? 'Bagikan baca-saja' : 'Share read-only')
    byId('crumb-current').textContent = activeView === 'workspace' ? t('overview') : activeWorkspace()?.name || t(activeView === 'checklist' ? 'requirements' : 'documents')
    syncSidebarBehavior()
    renderWorkspaces()
    const workspace = activeWorkspace()
    if (workspace) {
      renderWorkspaceMeta(workspace)
      renderFiles()
      syncWorkspaceChecklistActions(workspace)
    }
    if (currentChecklist && byId('checklist-loading').classList.contains('hidden')) checklistView.renderChecklist(currentChecklist, currentChecklistPath, false)
    if (activeView === 'checklist' && activeWorkspace()?.activeChecklistJob) {
      byId('checklist-loading-message').textContent = t(pollingChecklistJobIds.has(activeWorkspace().activeChecklistJob.jobId) ? 'hermesPreparing' : 'checklistSlow')
    }
  }

  function syncSidebarBehavior() {
    const desktop = window.matchMedia('(min-width: 781px)').matches
    const collapsed = desktop && sidebarCollapsed
    const toggle = byId('sidebar-toggle')
    const languageSelect = byId('language-select')
    document.body.classList.toggle('sidebar-collapsed', collapsed)
    toggle.hidden = !desktop
    toggle.setAttribute('aria-expanded', String(!collapsed))
    const label = t(collapsed ? 'expandSidebar' : 'collapseSidebar')
    toggle.setAttribute('aria-label', label)
    toggle.title = label
    languageSelect.querySelectorAll('option[data-full-label]').forEach((option) => {
      option.textContent = collapsed ? option.dataset.compactLabel : option.dataset.fullLabel
    })
  }

  function renderWorkspaceMeta(workspace) {
    byId('detail-meta').innerHTML = [workspace.buyer && `${t('buyer')} · ${safeText(workspace.buyer)}`, workspace.closingDate && `${t('closing')} · ${safeText(workspace.closingDate)}`, `${t('created')} · ${safeText(workspace.createdLabel)}`].filter(Boolean).map((item) => `<span>${item}</span>`).join('')
  }

  function syncWorkspaceTabCounts(workspace) {
    if (!workspace) return
    byId('workspace-documents-count').textContent = String(workspace.files.length)
    byId('workspace-requirements-count').textContent = String(workspace.latestChecklist?.checklist?.items?.length || 0)
  }

  async function api(path, options = {}) {
    const method = (options.method || 'GET').toUpperCase()
    const headers = new Headers(options.headers || {})
    if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && csrfToken && !path.startsWith('/api/v1/auth/login')) headers.set('X-CSRF-Token', csrfToken)
    const response = await fetch(path, { ...options, headers, credentials: 'same-origin' })
    const payload = response.status === 204 ? null : await response.json().catch(() => null)
    if (response.status === 401 && !path.startsWith('/api/v1/auth/')) showAuthScreen()
    if (!response.ok) {
      const detail = Array.isArray(payload?.detail) ? payload.detail.map((entry) => entry.msg).filter(Boolean).join('. ') : payload?.detail
      throw new Error(detail || `Request failed (${response.status})`)
    }
    return payload
  }

  function updatePasswordToggleLabels() {
    document.querySelectorAll('[data-password-toggle]').forEach((button) => {
      const input = document.querySelector(button.dataset.passwordToggle)
      const shown = input?.type === 'text'
      button.textContent = shown ? (language === 'id' ? 'Sembunyikan' : 'Hide') : (language === 'id' ? 'Tampilkan' : 'Show')
      button.setAttribute('aria-label', shown
        ? (language === 'id' ? 'Sembunyikan kata sandi' : 'Hide password')
        : (language === 'id' ? 'Tampilkan kata sandi' : 'Show password'))
      button.setAttribute('aria-pressed', String(Boolean(shown)))
    })
  }

  function validateNewPassword() {
    const password = byId('new-password')
    const confirm = byId('confirm-password')
    const value = password.value
    const meetsPolicy = value.length >= 12 && /[A-Z]/.test(value) && /[^A-Za-z0-9]/.test(value)
    password.setCustomValidity(value && !meetsPolicy
      ? (language === 'id' ? 'Kata sandi harus memiliki minimal 12 karakter, satu huruf besar, dan satu karakter spesial.' : 'Use at least 12 characters, one uppercase letter, and one special character.')
      : '')
    confirm.setCustomValidity(confirm.value && confirm.value !== value
      ? (language === 'id' ? 'Kata sandi belum sama.' : 'The passwords do not match.')
      : '')
  }

  function showAuthScreen(forceLogin = false) {
    signedInUser = null
    csrfToken = ''
    byId('app-shell').classList.add('hidden')
    byId('auth-screen').classList.remove('hidden')
    byId('password-change-form').classList.add('hidden')
    byId('login-form').classList.remove('hidden')
    byId('login-password').value = ''
    if (forceLogin) byId('login-form').classList.remove('hidden')
  }

  function showSignedIn(user, token) {
    signedInUser = user
    csrfToken = token
    byId('auth-screen').classList.add('hidden')
    byId('app-shell').classList.remove('hidden')
    byId('account-email').textContent = user.email
    byId('password-change-form').classList.toggle('hidden', !user.mustChangePassword)
    byId('login-form').classList.add('hidden')
    if (user.mustChangePassword) {
      byId('auth-screen').classList.remove('hidden')
      byId('app-shell').classList.add('hidden')
    } else {
      loadWorkspaces()
    }
  }

  async function initializeAuth() {
    try {
      const session = await api('/api/v1/auth/me')
      showSignedIn(session.user, session.csrfToken)
    } catch {
      showAuthScreen(true)
    }
  }

  async function loadWorkspaces() {
    workspacesLoadState = 'loading'
    renderWorkspaces()
    try {
      const saved = await api('/api/v1/workspaces')
      workspaces.splice(0, workspaces.length, ...saved)
      workspacesLoadState = 'loaded'
      renderWorkspaces()
    } catch (error) {
      workspacesLoadState = 'error'
      renderWorkspaces()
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

  const coordination = createCoordinationFeature({
    api,
    byId,
    getChecklist: () => currentChecklist,
    getChecklistWorkflow: () => currentChecklistWorkflow,
    getLanguage: () => language,
    safeText,
    showToast,
    t,
  })
  let checklistView
  const checklistReview = createChecklistReviewFeature({
    api,
    byId,
    getChecklist: () => currentChecklist,
    getChecklistJobId: () => currentChecklistJobId,
    getChecklistReview: () => currentChecklistReview,
    getChecklistWorkspaceId: () => currentChecklistWorkspaceId,
    getLanguage: () => language,
    getWorkspaces: () => workspaces,
    openSourceDialog: (...args) => checklistView.openSourceDialog(...args),
    safeText,
    setChecklistReview: (review) => { currentChecklistReview = review },
    showToast,
    t,
  })
  checklistView = createChecklistView({
    byId,
    checklistReview,
    coordination,
    getActiveWorkspaceId: () => activeWorkspaceId,
    getChecklistJobId: () => currentChecklistJobId,
    getChecklistReview: () => currentChecklistReview,
    getChecklistWorkflow: () => currentChecklistWorkflow,
    getChecklistWorkspaceId: () => currentChecklistWorkspaceId,
    getLanguage: () => language,
    getWorkspaces: () => workspaces,
    openWorkspace,
    safeText,
    setChecklistState: (state) => {
      currentChecklist = state?.checklist || null
      currentChecklistPath = state?.savedPath || ''
      currentChecklistJobId = state?.jobId || null
      currentChecklistWorkspaceId = state?.workspaceId || null
      currentChecklistWorkflow = state?.workflow || {}
      currentChecklistReview = state?.review || { items: {}, issues: [] }
    },
    showToast,
    t,
  })

  function renderWorkspaces() {
    const list = byId('workspace-list')
    const empty = byId('empty-state')
    const loaded = workspacesLoadState === 'loaded'
    const hasOwned = workspaces.some((workspace) => workspace.canEdit)
    const hasShared = workspaces.some((workspace) => !workspace.canEdit)
    const headingKey = hasShared && !hasOwned ? 'sharedWorkspaces' : hasOwned && hasShared ? 'workspacesHeading' : 'yourWorkspaces'
    byId('list-title').textContent = t(headingKey)
    byId('workspace-loading').classList.toggle('hidden', workspacesLoadState !== 'loading')
    byId('workspace-error').classList.toggle('hidden', workspacesLoadState !== 'error')
    list.classList.toggle('hidden', !loaded || workspaces.length === 0)
    byId('workspace-count').textContent = String(workspaces.length)
    empty.classList.toggle('hidden', !loaded || workspaces.length > 0)
    list.innerHTML = workspaces.map((workspace) => `
      <article class="workspace-card" tabindex="0" role="button" data-open="${workspace.id}" aria-label="${safeText(language === 'id' ? 'Buka' : 'Open')} ${safeText(workspace.name)}">
        <span class="folder-icon" aria-hidden="true">▤</span>
        <div class="workspace-info"><strong>${safeText(workspace.name)}</strong><small>${workspace.buyer ? safeText(workspace.buyer) + ' · ' : ''}${t('created')} ${safeText(workspace.createdLabel)}${workspace.isShared ? ` · ${language === 'id' ? 'Dibagikan' : 'Shared'}` : ''}${workspace.canEdit ? '' : ` · ${language === 'id' ? 'Baca-saja' : 'Read-only'}`}</small></div>
        <div class="workspace-meta"><span>${workspace.files.length} ${workspace.files.length === 1 ? t('document') : t('documentsPlural')}</span><span class="status-pill"><i></i> ${t('saved')}</span></div>
      </article>`).join('')
    list.querySelectorAll('[data-open]').forEach((card) => {
      card.addEventListener('click', () => openWorkspace(card.dataset.open))
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openWorkspace(card.dataset.open) }
      })
    })
  }

  function syncWorkspaceChecklistActions(workspace) {
    if (!workspace || workspace.id !== activeWorkspaceId) return
    syncWorkspaceTabCounts(workspace)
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
    buildButton.classList.toggle('hidden', !workspace.canEdit)
    byId('share-workspace-button').classList.toggle('hidden', !workspace.canEdit)
    byId('share-workspace-button').textContent = workspace.isShared ? (language === 'id' ? 'Hentikan berbagi' : 'Stop sharing') : (language === 'id' ? 'Bagikan baca-saja' : 'Share read-only')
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
    document.body.classList.toggle('shared-readonly', !workspace.canEdit)
    activeView = 'documents'
    byId('detail-title').textContent = workspace.name
    byId('crumb-current').textContent = workspace.name
    renderWorkspaceMeta(workspace)
    byId('upload-state').textContent = ''
    byId('upload-state').classList.remove('visible')
    byId('processing-message').innerHTML = t('processingNote')
    renderFiles()
    syncWorkspaceTabCounts(workspace)
    navigate('documents')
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
    byId('workspace-documents-count').textContent = String(workspace.files.length)
    byId('file-list').innerHTML = workspace.files.map((file) => {
      const fileType = String(file.fileType || file.name.split('.').pop() || 'pdf').toLowerCase()
      const isPdf = fileType === 'pdf'
      const unrecognizedPages = (file.pagesWithoutText || []).filter((page) => !(file.ocrPages || []).includes(page))
      const extraction = isPdf && file.status === 'needs_review'
        ? unrecognizedPages.length
          ? `${t('textMissingPages')} ${unrecognizedPages.join(', ')} · ${t('checkOcrNeeded')}`
          : `${language === 'id' ? 'OCR selesai; perlu tinjauan manusia' : 'OCR complete; human review needed'} · PDF ${t('pages')} ${file.ocrPages.join(', ')}`
        : t('savedServerReady')
      const visual = (isPdf ? file.visualPages || [] : []).map((page) => {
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
      const ocr = isPdf && file.ocrPages?.length ? `<small>${language === 'id' ? 'OCR lokal' : 'Local OCR'} · PDF ${t('pages')} ${file.ocrPages.join(', ')}</small>` : ''
      return `<div class="file-row"><span class="pdf-mark document-type-mark" aria-hidden="true">${safeText(fileType.toUpperCase())}</span><div class="file-copy"><strong title="${safeText(file.name)}">${safeText(file.name)}</strong><small>${formatSize(file.size)} · ${safeText(file.storedName)} · ${safeText(extraction)}</small>${ocr}${visual}</div>${workspace.canEdit ? `<button class="remove-file" type="button" data-remove="${file.id}" aria-label="${safeText(language === 'id' ? 'Hapus' : 'Remove')} ${safeText(file.name)}">×</button>` : ''}</div>`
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
      const extension = file.name.toLowerCase().split('.').pop()
      if (!['pdf', 'docx', 'xlsx'].includes(extension)) { rejected.push(`${file.name}: ${t('pdfOnly')}`); return }
      if (file.size > 100 * 1024 * 1024) { rejected.push(`${file.name}: ${t('fileTooLarge')}`); return }
      accepted.push(file)
    })
    if (rejected.length) showToast(rejected.slice(0, 2).join('. '))
    if (!accepted.length) return
    byId('upload-state').textContent = t('uploading')
    byId('upload-state').classList.add('visible')
    const input = documentInput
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
        ? `${result.documents.length} ${t('documentsPlural')} ${language === 'id' ? 'tersimpan' : 'saved'}; ${result.errors.length} ${t('failedToProcess')}`
        : `${result.documents.length} ${t('uploadSaved')}`)
    } catch (error) {
      byId('upload-state').textContent = `${t('uploadFailed')}: ${error.message}`
      showToast(`${t('uploadFailed')}: ${error.message}`)
    } finally {
      input.disabled = false
    }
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
      syncWorkspaceTabCounts(workspace)
      }
      if (active && workspace) {
        byId('checklist-loading-message').textContent = t('hermesPreparing')
        byId('checklist-active-status').classList.remove('hidden')
        void monitorChecklistJob(workspace, active.jobId)
        return
      }
      checklistView.renderChecklist(latest?.checklist, latest?.checklistPath, true, latest?.jobId, latest?.workflow, latest?.review, latest?.workspaceId || workspaceId)
      syncWorkspaceTabCounts(workspace)
    } catch (error) {
      loading.classList.add('hidden')
      byId('checklist-load-error-message').textContent = `${t('checklistLoadFailed')} ${error.message}`
      errorState.classList.remove('hidden')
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
          if (activeWorkspaceId === workspace.id) {
            checklistView.renderChecklist(job.checklist, job.checklistPath, true, job.id, job.workflow, job.review, workspace.id)
            syncWorkspaceTabCounts(workspace)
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
              checklistView.renderChecklist(latest.checklist, latest.checklistPath, true, latest.jobId, latest.workflow, latest.review, workspace.id)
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
      navigate('checklist')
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
      navigate('checklist')
      await monitorChecklistJob(workspace, started.jobId)
    } catch (error) {
      note.textContent = `${t('checklistFailed')}: ${error.message}`
      showToast(`${t('checklistFailed')}: ${error.message}`)
      syncWorkspaceChecklistActions(workspace)
    }
  }

  function navigate(view) {
    const validViews = new Set(['workspace', 'checklist', 'documents'])
    activeView = validViews.has(view) ? view : 'workspace'
    const onWorkspace = activeView !== 'workspace' && Boolean(activeWorkspaceId)
    byId('workspace-list-view').classList.toggle('hidden', onWorkspace)
    byId('workspace-detail-view').classList.toggle('hidden', !onWorkspace)
    byId('workspace-panel-documents').classList.toggle('hidden', !onWorkspace || activeView !== 'documents')
    byId('workspace-panel-checklist').classList.toggle('hidden', !onWorkspace || activeView !== 'checklist')
    byId('workspace-tab-documents').classList.toggle('active', activeView === 'documents' && onWorkspace)
    byId('workspace-tab-checklist').classList.toggle('active', activeView === 'checklist' && onWorkspace)
    byId('workspace-tab-documents').setAttribute('aria-selected', String(activeView === 'documents' && onWorkspace))
    byId('workspace-tab-checklist').setAttribute('aria-selected', String(activeView === 'checklist' && onWorkspace))
    byId('workspace-tab-documents').tabIndex = activeView === 'documents' && onWorkspace ? 0 : -1
    byId('workspace-tab-checklist').tabIndex = activeView === 'checklist' && onWorkspace ? 0 : -1
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === 'workspace'))
    byId('crumb-current').textContent = onWorkspace ? activeWorkspace()?.name || t('workspaces') : t('overview')
    if (!onWorkspace) activeView = 'workspace'
    if (onWorkspace && activeView === 'checklist') loadLatestChecklist(activeWorkspaceId)
    if (onWorkspace && activeView === 'documents') renderFiles()
  }

  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.view)))
  byId('crumb-workspaces').addEventListener('click', (event) => {
    event.preventDefault()
    navigate('workspace')
    window.location.hash = 'workspace'
  })
  byId('workspace-tabs').addEventListener('keydown', (event) => {
    const tabs = [...byId('workspace-tabs').querySelectorAll('[role="tab"]')]
    const current = tabs.indexOf(document.activeElement)
    let next = current
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    else return
    event.preventDefault()
    tabs[next].focus()
    tabs[next].click()
  })
  document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.go)))
  byId('sidebar-toggle').addEventListener('click', () => {
    if (!window.matchMedia('(min-width: 781px)').matches) return
    sidebarCollapsed = !sidebarCollapsed
    localStorage.setItem('docintel.sidebar-collapsed', String(sidebarCollapsed))
    syncSidebarBehavior()
  })
  window.matchMedia('(min-width: 781px)').addEventListener('change', syncSidebarBehavior)
  byId('language-select').addEventListener('change', (event) => {
    language = event.target.value === 'id' ? 'id' : 'en'
    localStorage.setItem('docintel.language', language)
    applyLanguage()
  })
  byId('login-form').addEventListener('submit', async (event) => {
    event.preventDefault()
    byId('auth-error').textContent = ''
    const button = byId('login-submit')
    button.disabled = true
    try {
      const result = await api('/api/v1/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: byId('login-email').value, password: byId('login-password').value }),
      })
      byId('login-password').value = ''
      showSignedIn(result.user, result.csrfToken)
    } catch (error) {
      byId('auth-error').textContent = error.message
    } finally { button.disabled = false }
  })
  byId('password-change-form').addEventListener('submit', async (event) => {
    event.preventDefault()
    byId('password-error').textContent = ''
    validateNewPassword()
    if (!event.currentTarget.reportValidity()) return
    try {
      const result = await api('/api/v1/auth/change-password', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword: byId('new-password').value, confirmPassword: byId('confirm-password').value }),
      })
      byId('confirm-password').value = ''
      byId('new-password').value = ''
      showSignedIn(result.user, result.csrfToken)
    } catch (error) { byId('password-error').textContent = error.message }
  })
  document.querySelectorAll('[data-password-toggle]').forEach((button) => button.addEventListener('click', () => {
    const input = document.querySelector(button.dataset.passwordToggle)
    if (!input) return
    input.type = input.type === 'password' ? 'text' : 'password'
    updatePasswordToggleLabels()
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
  }))
  byId('new-password').addEventListener('input', validateNewPassword)
  byId('confirm-password').addEventListener('input', validateNewPassword)
  byId('logout-button').addEventListener('click', async () => {
    try { await api('/api/v1/auth/logout', { method: 'POST' }) } catch { /* expire local view even if the server is unreachable */ }
    showAuthScreen(true)
  })
  byId('share-workspace-button').addEventListener('click', async () => {
    const workspace = activeWorkspace()
    if (!workspace?.canEdit) return
    if (!workspace.isShared && !window.confirm(language === 'id'
      ? 'Workspace ini akan terlihat oleh semua pengguna DocIntel yang sudah masuk dengan akses baca-saja. Dokumen tender di dalamnya juga dapat mereka baca. Lanjutkan?'
      : 'All signed-in DocIntel users will be able to read this workspace and its tender documents. They cannot change it. Continue?')) return
    try {
      const shared = await api(`/api/v1/workspaces/${workspace.id}/sharing`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isShared: !workspace.isShared }),
      })
      Object.assign(workspace, shared)
      renderWorkspaces()
      renderWorkspaceMeta(workspace)
      syncWorkspaceChecklistActions(workspace)
      showToast(workspace.isShared
        ? (language === 'id' ? 'Workspace dibagikan kepada pengguna lain dengan akses baca-saja.' : 'Workspace is shared with other users as read-only.')
        : (language === 'id' ? 'Berbagi workspace dihentikan.' : 'Workspace sharing is off.'))
    } catch (error) { showToast(error.message) }
  })
  byId('new-workspace').addEventListener('click', openWorkspaceDialog)
  byId('empty-create').addEventListener('click', openWorkspaceDialog)
  byId('workspace-close').addEventListener('click', () => workspaceDialog.close('cancel'))
  byId('workspace-cancel').addEventListener('click', () => workspaceDialog.close('cancel'))
  workspaceForm.addEventListener('submit', createWorkspace)
  workspaceDialog.addEventListener('close', () => workspaceForm.reset())
  byId('workspace-retry').addEventListener('click', loadWorkspaces)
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
  byId('coordination-add-update').addEventListener('click', coordination.addCoordinationNote)
  coordinationDialog.addEventListener('close', coordination.handleDialogClose)
  byId('source-close').addEventListener('click', () => byId('source-dialog').close())
  byId('source-dialog').addEventListener('close', () => { byId('source-pdf-frame').src = 'about:blank' })
  byId('checklist-retry').addEventListener('click', () => {
    if (activeWorkspaceId) loadLatestChecklist(activeWorkspaceId)
    else if (currentChecklistWorkspaceId) loadLatestChecklist(currentChecklistWorkspaceId)
    else loadWorkspaces()
  })
  byId('checklist-active-status').addEventListener('click', () => {
    if (activeWorkspaceId) {
      navigate('checklist')
      const active = activeWorkspace()?.activeChecklistJob
      if (active) void monitorChecklistJob(activeWorkspace(), active.jobId)
    }
  })
  byId('review-close').addEventListener('click', () => byId('review-dialog').close())
  byId('review-cancel').addEventListener('click', () => byId('review-dialog').close())
  checklistReview.bindFormEvents()
  byId('missing-close').addEventListener('click', () => byId('missing-dialog').close())
  byId('missing-cancel').addEventListener('click', () => byId('missing-dialog').close())
  byId('generate-button').addEventListener('click', generateChecklist)
  byId('view-checklist-button').addEventListener('click', () => {
    const latest = activeWorkspace()?.latestChecklist
    if (!latest) return
    checklistView.renderChecklist(latest.checklist, latest.checklistPath, true, latest.jobId, latest.workflow, latest.review, latest.workspaceId || activeWorkspaceId)
    navigate('checklist')
  })
  documentInput.addEventListener('change', (event) => { addFiles(event.target.files); event.target.value = '' })
  const dropZone = byId('drop-zone')
  dropZone.addEventListener('dragover', (event) => { event.preventDefault(); dropZone.classList.add('dragging') })
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragging'))
  dropZone.addEventListener('drop', (event) => { event.preventDefault(); dropZone.classList.remove('dragging'); addFiles(event.dataTransfer.files) })
  dropZone.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); documentInput.click() } })

  ;[workspaceDialog, deleteDocumentDialog, aboutDialog, coordinationDialog, byId('source-dialog'), byId('review-dialog'), byId('missing-dialog')].forEach((dialog) => dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect()
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
    if (outside) dialog.close()
  }))
  byId('upload-state').classList.remove('visible')
  syncSidebarBehavior()
  applyLanguage()
  initializeAuth()
})()
