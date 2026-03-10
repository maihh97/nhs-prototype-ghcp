// Voice recognition for patient symptom capture
// Uses the Web Speech API for real-time speech-to-text transcription
(function () {
  'use strict';

  var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var micBtn = document.getElementById('voice-record-btn');
  var notSupportedMsg = document.getElementById('voice-not-supported');
  var statusEl = document.getElementById('voice-status');
  var textarea = document.getElementById('patient-symptoms');

  if (!micBtn || !textarea) return;

  if (!SpeechRecognition) {
    micBtn.style.display = 'none';
    if (notSupportedMsg) {
      notSupportedMsg.removeAttribute('hidden');
    }
    return;
  }

  // Map preferred language names to BCP 47 language codes for the Speech API
  var LANGUAGE_MAP = {
    'amharic': 'am-ET',
    'arabic': 'ar-SA',
    'bengali': 'bn-BD',
    'cantonese': 'zh-HK',
    'english': 'en-GB',
    'farsi': 'fa-IR',
    'french': 'fr-FR',
    'hindi': 'hi-IN',
    'mandarin': 'zh-CN',
    'polish': 'pl-PL',
    'portuguese': 'pt-PT',
    'punjabi': 'pa-IN',
    'romanian': 'ro-RO',
    'somali': 'so-SO',
    'spanish': 'es-ES',
    'tigrinya': 'ti-ET',
    'turkish': 'tr-TR',
    'urdu': 'ur-PK',
    'vietnamese': 'vi-VN'
  };

  var langAttr = (micBtn.dataset.lang || '').toLowerCase().trim();
  var recognitionLang = LANGUAGE_MAP[langAttr] || 'en-GB';

  var recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = recognitionLang;

  var isRecording = false;
  var finalTranscript = '';

  recognition.onresult = function (event) {
    var interimTranscript = '';
    for (var i = event.resultIndex; i < event.results.length; i++) {
      var transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript.trim() + ' ';
      } else {
        interimTranscript += transcript;
      }
    }
    textarea.value = finalTranscript + interimTranscript;
  };

  recognition.onerror = function (event) {
    // Ignore no-speech errors as they are expected during pauses
    if (event.error === 'no-speech') return;
    setStatus('');
    stopRecording();
  };

  recognition.onend = function () {
    // Restart automatically if still in recording mode (handles timeouts)
    if (isRecording) {
      try {
        recognition.start();
      } catch (e) {
        // Already starting
      }
    }
  };

  micBtn.addEventListener('click', function () {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  });

  function startRecording () {
    finalTranscript = textarea.value ? textarea.value.trim() + ' ' : '';
    try {
      recognition.start();
    } catch (e) {
      return;
    }
    isRecording = true;
    micBtn.classList.add('app-voice-btn--active');
    micBtn.setAttribute('aria-pressed', 'true');
    var label = micBtn.querySelector('.app-voice-btn__label');
    if (label) label.textContent = 'Stop recording';
    setStatus('Recording \u2014 speak now');
  }

  function stopRecording () {
    recognition.stop();
    isRecording = false;
    micBtn.classList.remove('app-voice-btn--active');
    micBtn.setAttribute('aria-pressed', 'false');
    var label = micBtn.querySelector('.app-voice-btn__label');
    if (label) label.textContent = 'Start recording';
    setStatus('');
  }

  function setStatus (text) {
    if (statusEl) {
      statusEl.textContent = text;
    }
  }
}());
