export function createChecklistReviewFeature(context) {
  const {
    api,
    byId,
    getChecklist,
    getChecklistJobId,
    getChecklistReview,
    getChecklistWorkspaceId,
    getLanguage,
    getWorkspaces,
    openSourceDialog,
    safeText,
    setChecklistReview,
    showToast,
    t,
  } = context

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

  function renderChecklistReviewOverview() {
    const checklistJobId = getChecklistJobId()
    const checklist = getChecklist()
    const reviewState = getChecklistReview()
    const container = byId('checklist-review-overview')
    if (!checklistJobId || !checklist) {
      container.innerHTML = ''
      return
    }
    const items = Array.isArray(checklist.items) ? checklist.items : []
    const reviews = reviewState.items || {}
    const counts = { unreviewed: 0, confirmed: 0, correction_needed: 0, duplicate: 0 }
    items.forEach((item) => {
      const type = reviews[item.id]?.reviewType || 'unreviewed'
      counts[type in counts ? type : 'unreviewed'] += 1
    })
    const countText = getLanguage() === 'id'
      ? `${counts.unreviewed} belum ditinjau · ${counts.confirmed} akurat · ${counts.correction_needed} perlu koreksi · ${counts.duplicate} duplikat · ${reviewState.issues?.length || 0} terlewat`
      : `${counts.unreviewed} not reviewed · ${counts.confirmed} accurate · ${counts.correction_needed} need correction · ${counts.duplicate} duplicates · ${reviewState.issues?.length || 0} missed`
    const issues = (reviewState.issues || []).map((issue, index) => {
      const locator = issue.sourceLocator || `${t('pdfPage')} ${Number(issue.page)}`
      return `<li><button class="review-issue-source" type="button" data-view-review-issue="${index}">${safeText(issue.document)} · ${safeText(locator)} · ${safeText(issue.comment)}</button></li>`
    }).join('')
    container.innerHTML = `<section class="checklist-review-overview" aria-label="${t('checklistReview')}"><div><div><strong>${t('reviewCounts')}</strong><p>${countText}</p></div><button class="primary-button" id="report-missing-open" type="button">${t('markMissing')}</button></div>${issues ? `<details class="review-issues-list"><summary>${t('missingReports')} (${reviewState.issues.length})</summary><ul>${issues}</ul></details>` : ''}</section>`
    byId('report-missing-open')?.addEventListener('click', openMissingRequirementDialog)
    container.querySelectorAll('[data-view-review-issue]').forEach((button) => button.addEventListener('click', () => {
      const issue = getChecklistReview().issues[Number(button.dataset.viewReviewIssue)]
      if (issue) openSourceDialog({ document: issue.document, document_id: issue.documentId, pages: issue.page ? [issue.page] : [], section: issue.sourceLocator }, issue.page || 0)
    }))
  }

  function bindChecklistReviewControls(jobId) {
    if (!jobId) return
    byId('checklist-items').querySelectorAll('[data-open-source]').forEach((button) => button.addEventListener('click', () => {
      const item = getChecklist()?.items?.find((entry) => String(entry.id) === String(button.dataset.openSource))
      if (item) openSourceDialog(item.source || {}, Number(button.dataset.sourcePage), item)
    }))
    byId('checklist-items').querySelectorAll('[data-open-review]').forEach((button) => button.addEventListener('click', () => openRequirementReviewDialog(button.dataset.openReview)))
  }

  function openRequirementReviewDialog(itemId) {
    const checklist = getChecklist()
    const checklistJobId = getChecklistJobId()
    const reviewState = getChecklistReview()
    const item = checklist?.items?.find((entry) => String(entry.id) === String(itemId))
    if (!item || !checklistJobId) return
    const review = reviewState.items?.[itemId] || { reviewType: 'unreviewed' }
    const dialog = byId('review-dialog')
    dialog.dataset.itemId = itemId
    dialog.dataset.jobId = checklistJobId
    byId('review-item-id').textContent = item.id
    byId('review-dialog-title').textContent = item.requirement || item.id
    byId('review-type').value = review.reviewType || 'unreviewed'
    byId('review-comment').value = review.reviewType === 'correction_needed' ? review.comment || '' : ''
    byId('review-duplicate-comment').value = review.reviewType === 'duplicate' ? review.comment || '' : ''
    byId('review-suggested').value = review.suggestedRequirement || ''
    byId('review-duplicate-target').innerHTML = `<option value="">${t('duplicateTarget')}…</option>` + checklist.items.filter((entry) => String(entry.id) !== String(itemId)).map((entry) => `<option value="${safeText(entry.id)}">${safeText(entry.id)} · ${safeText(entry.personnel?.role || entry.requirement)}</option>`).join('')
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
    const reviewType = byId('review-type').value
    const payload = {
      reviewType,
      comment: payloadReviewComment(),
      suggestedRequirement: reviewType === 'correction_needed' ? byId('review-suggested').value.trim() : '',
      duplicateOfItemId: byId('review-duplicate-target').value,
    }
    try {
      const result = await api(`/api/v1/jobs/${jobId}/requirements/${encodeURIComponent(itemId)}/review`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const reviewState = getChecklistReview()
      reviewState.items ||= {}
      reviewState.items[itemId] = result.review
      setChecklistReview(reviewState)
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
    const workspace = getWorkspaces().find((entry) => entry.id === getChecklistWorkspaceId())
    if (!workspace?.files.length || !getChecklistJobId()) return
    const dialog = byId('missing-dialog')
    byId('missing-document').innerHTML = workspace.files.map((file) => `<option value="${safeText(file.id)}" data-page-count="${Number(file.pageCount)}" data-file-type="${safeText(file.fileType || file.name.split('.').pop())}">${safeText(file.name)}</option>`).join('')
    syncMissingLocationField()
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
      page: byId('missing-page').type === 'number' ? Number(byId('missing-page').value) : null,
      sourceLocator: byId('missing-page').type === 'number' ? '' : byId('missing-page').value.trim(),
      description: byId('missing-description').value.trim(),
    }
    try {
      const result = await api(`/api/v1/jobs/${getChecklistJobId()}/review-issues`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const reviewState = getChecklistReview()
      reviewState.issues ||= []
      reviewState.issues.push(result.issue)
      setChecklistReview(reviewState)
      byId('missing-dialog').close()
      renderChecklistReviewOverview()
      showToast(t('missingSaved'))
    } catch (error) {
      byId('missing-save-state').textContent = `${t('missingSaveFailed')}: ${error.message}`
    } finally {
      button.disabled = false
    }
  }

  function bindFormEvents() {
    byId('review-type').addEventListener('change', syncReviewFields)
    byId('review-form').addEventListener('submit', saveRequirementReview)
    byId('missing-form').addEventListener('submit', saveMissingRequirement)
    byId('missing-document').addEventListener('change', syncMissingLocationField)
  }

  function syncMissingLocationField() {
    const selected = byId('missing-document').selectedOptions[0]
    const field = byId('missing-page')
    const fileType = String(selected?.dataset.fileType || 'pdf').toLowerCase()
    const isPdf = fileType === 'pdf'
    field.type = isPdf ? 'number' : 'text'
    field.min = isPdf ? '1' : ''
    field.max = isPdf ? selected?.dataset.pageCount || '' : ''
    field.placeholder = isPdf ? '' : t(fileType === 'xlsx' ? 'sourceLocatorPlaceholder' : 'docxSourcePlaceholder')
    field.value = isPdf ? '1' : ''
    byId('missing-location-label').textContent = t(isPdf ? 'sourcePageNumber' : fileType === 'xlsx' ? 'xlsxSourceLocator' : 'docxSourceLocator')
  }

  return {
    bindChecklistReviewControls,
    bindFormEvents,
    openMissingRequirementDialog,
    renderChecklistReviewOverview,
    reviewDetailText,
    reviewLabel,
  }
}
