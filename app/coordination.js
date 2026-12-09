export function createCoordinationFeature(context) {
  const { api, byId, getChecklist, getChecklistWorkflow, getLanguage, safeText, showToast, t } = context
  const workflowSaveTimers = new Map()
  const workflowSaveQueues = new Map()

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
    const item = (getChecklist()?.items || []).find((entry) => String(entry.id) === String(itemId))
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
    const workflow = getChecklistWorkflow()
    const state = workflow[itemId] || { workStatus: 'not_assigned', division: '', assignee: '', deadline: '', note: '' }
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
        const timestamp = Number.isNaN(createdAt.getTime()) ? entry.createdAt : createdAt.toLocaleString(getLanguage() === 'id' ? 'id-ID' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' })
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
      const workflow = getChecklistWorkflow()
      const itemWorkflow = workflow[itemId] || { workStatus: 'not_assigned', division: '', assignee: '', deadline: '', note: '' }
      itemWorkflow.notes = [result.note, ...(itemWorkflow.notes || [])]
      workflow[itemId] = itemWorkflow
      if (dialog.dataset.itemId === itemId) {
        byId('coordination-update-text').value = ''
        renderCoordinationNotes(itemWorkflow.notes)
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
      const workflow = getChecklistWorkflow()
      workflow[itemId] = { ...result.workflow, notes: workflow[itemId]?.notes || [] }
      if (stateLabel) stateLabel.textContent = t('saved')
      const statusLabel = card?.querySelector('.coordination-state')
      if (statusLabel) statusLabel.textContent = `${({ not_assigned: t('workNotAssigned'), not_started: t('workNotStarted'), in_progress: t('workInProgress'), done: t('workDone') })[result.workflow.workStatus] || t('workNotAssigned')}${result.workflow.division ? ` · ${result.workflow.division}` : ''}`
      renderChecklistCoordinationSummary()
    } catch (error) {
      if (stateLabel) stateLabel.textContent = `${t('saveFailed')}: ${error.message}`
    }
  }

  function renderChecklistCoordinationSummary() {
    const checklist = getChecklist()
    const items = Array.isArray(checklist?.items) ? checklist.items : []
    const container = byId('checklist-coordination-summary')
    if (!items.length) {
      container.innerHTML = ''
      return
    }
    const workflow = getChecklistWorkflow()
    const counts = items.reduce((result, item) => {
      const state = workflow[item.id] || { workStatus: 'not_assigned' }
      const status = ['not_assigned', 'not_started', 'in_progress', 'done'].includes(state.workStatus) ? state.workStatus : 'not_assigned'
      result[status] += 1
      return result
    }, { not_assigned: 0, not_started: 0, in_progress: 0, done: 0 })
    const summary = t('workflowSummary').replace('{done}', counts.done).replace('{inProgress}', counts.in_progress).replace('{notStarted}', counts.not_started).replace('{notAssigned}', counts.not_assigned)
    container.innerHTML = `<div class="coordination-overview"><div><strong>${t('coordinationProgress')}</strong><span>${counts.done}/${items.length} ${t('workDone')}</span></div><progress max="${items.length}" value="${counts.done}" aria-label="${t('coordinationProgress')}"></progress><small>${summary}</small></div>`
  }

  function handleDialogClose() {
    const dialog = byId('coordination-dialog')
    const { itemId, jobId } = dialog.dataset
    const timerKey = `${jobId}:${itemId}`
    if (!workflowSaveTimers.has(timerKey)) return
    clearTimeout(workflowSaveTimers.get(timerKey))
    workflowSaveTimers.delete(timerKey)
    saveWorkflowState(jobId, itemId, dialog, dialog._requirementCard)
  }

  return {
    addCoordinationNote,
    bindWorkflowEditor,
    handleDialogClose,
    renderChecklistCoordinationSummary,
  }
}
