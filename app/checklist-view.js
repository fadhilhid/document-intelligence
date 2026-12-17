export function createChecklistView(context) {
  const {
    byId,
    checklistReview,
    coordination,
    getActiveWorkspaceId,
    getChecklistReview,
    getChecklistWorkspaceId,
    getLanguage,
    getWorkspaces,
    openWorkspace,
    safeText,
    setChecklistState,
    showToast,
    t,
  } = context

  function sourceDocumentId(source) {
    const workspace = getWorkspaces().find((entry) => entry.id === getChecklistWorkspaceId())
    if (!workspace) return ''
    if (source?.document_id) return workspace.files.some((file) => file.id === source.document_id) ? source.document_id : ''
    const matches = workspace.files.filter((file) => file.name === source?.document)
    return matches.length === 1 ? matches[0].id : ''
  }

  function canOpenSourcePage(source, page) {
    const pageNumber = Number(page)
    const documentId = sourceDocumentId(source)
    const workspace = getWorkspaces().find((entry) => entry.id === getChecklistWorkspaceId())
    const file = workspace?.files.find((entry) => entry.id === documentId)
    return Boolean(file && Number.isInteger(pageNumber) && pageNumber >= 1 && pageNumber <= Number(file.pageCount))
  }

  function openSourceDialog(source, page, item = null) {
    const documentId = sourceDocumentId(source)
    const workspaceId = getChecklistWorkspaceId()
    if (!documentId || !workspaceId) {
      showToast(source?.ambiguous_document ? t('citationAmbiguous') : t('sourceNoLink'))
      return
    }
    const dialog = byId('source-dialog')
    const file = getWorkspaces().find((entry) => entry.id === workspaceId)?.files.find((entry) => entry.id === documentId)
    const fileType = String(file?.fileType || file?.name?.split('.').pop() || 'pdf').toLowerCase()
    if (fileType !== 'pdf') {
      window.open(`/api/v1/workspaces/${workspaceId}/documents/${documentId}/source`, '_blank', 'noopener')
      return
    }
    byId('source-document-name').textContent = file?.name || source.document || ''
    byId('source-section-label').textContent = source.section ? `${t('sourceSection')}: ${source.section}` : ''
    byId('source-requirement').textContent = item?.requirement || ''
    byId('source-evidence').textContent = item?.evidence || t('evidenceUnspecified')
    const pages = Array.isArray(source.pages) && source.pages.length ? source.pages : [page]
    byId('source-page-picker').innerHTML = pages.map((sourcePage) => `<button class="source-page-chip ${Number(sourcePage) === Number(page) ? 'active' : ''}" type="button" data-source-page="${Number(sourcePage)}">${t('pdfPage')} ${Number(sourcePage)}</button>`).join('')
    byId('source-page-picker').querySelectorAll('[data-source-page]').forEach((button) => button.addEventListener('click', () => {
      const nextPage = Number(button.dataset.sourcePage)
      byId('source-pdf-frame').src = `/api/v1/workspaces/${workspaceId}/documents/${documentId}/source#page=${nextPage}`
      byId('source-open-new-tab').href = `/api/v1/workspaces/${workspaceId}/documents/${documentId}/source#page=${nextPage}`
      byId('source-pdf-frame').title = `${file?.name || source.document} · ${t('pdfPage')} ${nextPage}`
      dialog.querySelectorAll('[data-source-page]').forEach((chip) => chip.classList.toggle('active', chip === button))
    }))
    byId('source-pdf-frame').src = `/api/v1/workspaces/${workspaceId}/documents/${documentId}/source#page=${Number(page)}`
    byId('source-open-new-tab').href = `/api/v1/workspaces/${workspaceId}/documents/${documentId}/source#page=${Number(page)}`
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
      if (remember) setChecklistState(null)
      empty.classList.remove('hidden')
      content.classList.add('hidden')
      return
    }
    if (remember) setChecklistState({ checklist, savedPath, jobId, workflow, review, workspaceId: workspaceId || getActiveWorkspaceId() })
    empty.classList.add('hidden')
    content.classList.remove('hidden')
    byId('checklist-summary').textContent = checklist.summary || t('draftChecklist')
    byId('checklist-path').textContent = savedPath ? `${t('savedAs')} ${savedPath} ${t('inWorkspace')}` : ''
    const language = getLanguage()
    const checklistWorkspaceId = getChecklistWorkspaceId()
    const checklistJobId = context.getChecklistJobId()
    const checklistWorkflow = context.getChecklistWorkflow()
    const checklistReviewState = getChecklistReview()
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
      ? `<div class="priority-legacy-note"><div><strong>${t('priorityNotAssessedMessage')}</strong><p>${t('rebuildSeparate')}</p></div>${checklistWorkspaceId ? `<button class="secondary-button" type="button" data-rebuild-checklist>${t('rebuildPriorities')}</button>` : ''}</div>`
      : `<div class="priority-counts" aria-label="${t('prioritySummary')}"><div class="priority-count critical-count"><strong>${counts.critical}</strong><span>${t('criticalGates')}</span></div><div class="priority-count high-count"><strong>${counts.high}</strong><span>${t('highImpact')}</span></div><div class="priority-count standard-count"><strong>${counts.standard}</strong><span>${t('otherBidItems')}</span></div><div class="priority-count post-award-count"><strong>${counts.post_award}</strong><span>${t('afterAward')}</span></div></div>`

    coordination.renderChecklistCoordinationSummary()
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
      const sourceFile = getWorkspaces().find((entry) => entry.id === checklistWorkspaceId)?.files.find((file) => file.id === sourceId)
      const sourceType = String(source.file_type || sourceFile?.fileType || sourceFile?.name?.split('.').pop() || 'pdf').toLowerCase()
      const pageCitation = Array.isArray(source.pages) && source.pages.length
        ? source.pages.map((page) => sourceId && canOpenSourcePage(source, page)
          ? `<button class="source-inline-link" type="button" data-open-source="${safeText(item.id)}" data-source-page="${Number(page)}">${t('pdfPage')} ${Number(page)}</button>`
          : `<span class="source-unavailable" title="${safeText(source?.ambiguous_document ? t('citationAmbiguous') : t('sourceNoLink'))}">${t('pdfPage')} ${Number(page)}</span>`).join(', ')
        : ''
      const locatorCitation = source.section
        ? sourceId && sourceType !== 'pdf'
          ? `<button class="source-inline-link" type="button" data-open-source="${safeText(item.id)}" data-source-page="0">${safeText(source.section)}</button>`
          : safeText(source.section)
        : ''
      const citation = [safeText(source.document), pageCitation || (sourceType === 'pdf' ? t('citationReview') : ''), locatorCitation].filter(Boolean).join(' · ')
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
      const state = checklistWorkflow[item.id] || { workStatus: 'not_assigned', division: '', assignee: '', deadline: '', note: '' }
      const workStatusLabel = (value) => ({ not_assigned: t('workNotAssigned'), not_started: t('workNotStarted'), in_progress: t('workInProgress'), done: t('workDone') })[value] || t('workNotAssigned')
      const review = checklistReviewState.items?.[item.id] || { reviewType: 'unreviewed' }
      const coordinationMarkup = checklistJobId ? `<div class="requirement-coordination"><div class="coordination-preview"><span class="coordination-state">${safeText(workStatusLabel(state.workStatus))}${state.division ? ` · ${safeText(state.division)}` : ''}</span><button class="quiet-button coordination-open" type="button" data-open-coordination="${safeText(item.id)}">${t('openCoordination')}<svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4.5 11.5 11.25 4.75M5.5 4.75h5.75v5.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>` : ''
      const compactTitle = personnel?.role || item.requirement
      const compactFacts = [personnel?.quantity ? `${t('personnelQuantity')}: ${personnel.quantity}` : '', workStatusLabel(state.workStatus), state.division || ''].filter(Boolean)
      const compactMeta = `<small>${safeText(compactFacts.join(' · '))}</small>`
      const reviewDetail = checklistReview.reviewDetailText(review)
      return `<details class="requirement-row compact-requirement"><summary class="compact-requirement-summary"><span class="requirement-id">${safeText(item.id)}</span><span class="priority-badge priority-${priority}">${priorityLabels[priority]}</span><span class="compact-requirement-title"><strong>${safeText(compactTitle)}</strong>${compactMeta}</span><span class="accordion-chevron" aria-hidden="true">⌄</span></summary><div class="requirement-detail"><div class="requirement-topline"><span class="requirement-category">${safeText(category ? t(category) : item.category)}</span><span class="requirement-phase">${phase}</span></div><h3>${safeText(item.requirement)}</h3>${personnelMarkup}<p>${safeText(item.evidence || t('evidenceUnspecified'))}</p>${item.priority_reason ? `<p class="priority-reason"><strong>${t('whyMatters')}</strong> ${safeText(item.priority_reason)}</p>` : ''}<div class="requirement-footer"><span class="requirement-citation">${citation}</span><span>${safeText(item.deadline || t('noDeadline'))} · ${t('fulfillmentLabel')}: ${safeText(status)}</span></div>${item.review_note ? `<p class="requirement-review">${safeText(item.review_note)}</p>` : ''}${checklistJobId ? `<div class="requirement-review-action"><span class="review-state-label" data-review-label-for="${safeText(item.id)}">${checklistReview.reviewLabel(review.reviewType)}</span><button class="secondary-button" type="button" data-open-review="${safeText(item.id)}">${t('reviewAction')}</button><p data-review-comment-for="${safeText(item.id)}" class="review-comment ${reviewDetail ? '' : 'hidden'}">${safeText(reviewDetail)}</p></div>` : ''}${coordinationMarkup}</div></details>`
    }
    const categoryOrder = ['personnel', 'eligibility', 'qualification', 'administrative', 'technical', 'financial', 'schedule', 'contract', 'needs review']
    byId('checklist-items').innerHTML = categoryOrder.map((categoryKey) => {
      const groupItems = items.filter((item) => categoryOf(item) === categoryKey)
      if (!groupItems.length) return ''
      return `<details class="requirement-category-group"><summary><span>${t(categoryKeys[categoryKey] || 'categoryNeedsReview')}</span><span class="count-chip" aria-label="${groupItems.length} ${t('requirements')}">${groupItems.length}</span><span class="accordion-chevron" aria-hidden="true">⌄</span></summary><div class="requirement-group-items">${groupItems.map(itemMarkup).join('')}</div></details>`
    }).join('') || `<p class="muted-copy">${t('noChecklistItems')}</p>`
    checklistReview.renderChecklistReviewOverview()
    const rebuildButton = byId('checklist-items').querySelector('[data-rebuild-checklist]') || byId('checklist-priority-overview').querySelector('[data-rebuild-checklist]')
    rebuildButton?.addEventListener('click', () => openWorkspace(checklistWorkspaceId))
    const questions = Array.isArray(checklist.questions) ? checklist.questions : []
    byId('checklist-questions').innerHTML = questions.length
      ? `<h3>${t('teamQuestions')}</h3><ul>${questions.map((question) => `<li>${safeText(question)}</li>`).join('')}</ul>`
      : ''
    coordination.bindWorkflowEditor(checklistJobId)
    checklistReview.bindChecklistReviewControls(checklistJobId)
  }

  return { openSourceDialog, renderChecklist }
}
