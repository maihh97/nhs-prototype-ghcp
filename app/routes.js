// External dependencies
const express = require('express')

const router = express.Router()

// A&E Triage Translation Journey

// Journey start
router.get('/ae-triage/start', (req, res) => {
  res.render('ae-triage/start')
})

// Step 1: Check-in — GET
router.get('/ae-triage/check-in', (req, res) => {
  res.render('ae-triage/check-in')
})

// Step 1: Check-in — POST (save data and redirect to step 2)
router.post('/ae-triage/check-in', (req, res) => {
  res.redirect('/ae-triage/start-session')
})

// Step 2: Start session — GET
router.get('/ae-triage/start-session', (req, res) => {
  res.render('ae-triage/start-session')
})

// Step 2: Start session — POST (save data and redirect to step 3)
router.post('/ae-triage/start-session', (req, res) => {
  res.redirect('/ae-triage/symptoms')
})

// Step 3: Symptoms — GET
router.get('/ae-triage/symptoms', (req, res) => {
  res.render('ae-triage/symptoms')
})

// Step 3: Symptoms — POST (proceed to triage review)
router.post('/ae-triage/symptoms', (req, res) => {
  res.redirect('/ae-triage/triage-review')
})

// Step 4: Triage review — GET
router.get('/ae-triage/triage-review', (req, res) => {
  res.render('ae-triage/triage-review')
})

// Step 4: Triage review — POST (route based on interpreter required flag)
router.post('/ae-triage/triage-review', (req, res) => {
  const interpreterRequired = req.session.data['interpreter-required']
  if (interpreterRequired === 'yes') {
    res.redirect('/ae-triage/escalation')
  } else {
    res.redirect('/ae-triage/confirm-triage')
  }
})

// Step 5: Escalation — GET
router.get('/ae-triage/escalation', (req, res) => {
  res.render('ae-triage/escalation')
})

// Step 5: Escalation — POST (proceed to confirm triage)
router.post('/ae-triage/escalation', (req, res) => {
  res.redirect('/ae-triage/confirm-triage')
})

// Step 6: Confirm triage — GET
router.get('/ae-triage/confirm-triage', (req, res) => {
  res.render('ae-triage/confirm-triage')
})

// Step 6: Confirm triage — POST (route based on confirmation)
router.post('/ae-triage/confirm-triage', (req, res) => {
  const triageConfirmed = req.session.data['triage-confirmed']
  if (triageConfirmed === 'no') {
    res.redirect('/ae-triage/triage-review')
  } else {
    res.redirect('/ae-triage/handover')
  }
})

// Step 7: Handover — GET
router.get('/ae-triage/handover', (req, res) => {
  res.render('ae-triage/handover')
})

module.exports = router
