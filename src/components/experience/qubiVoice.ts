/** Reads Qubi's lines aloud with the most human-sounding voice this browser has. */

// Best first. "Natural" and "Neural" voices come with Edge, Google's with Chrome,
// the named ones with Apple devices.
const PREFERRED = [/natural|neural/i, /google (uk english female|us english)/i, /samantha|ava|serena|karen|moira/i, /aria|jenny|libby|sonia/i];

export function pickVoice(voices: SpeechSynthesisVoice[]) {
  const english = voices.filter((voice) => /^en([-_]|$)/i.test(voice.lang));
  for (const pattern of PREFERRED) {
    const found = english.find((voice) => pattern.test(voice.name));
    if (found) return found;
  }
  return english[0];
}

export function sayAloud(text: string) {
  const speech = window.speechSynthesis;
  if (!speech) return;
  speech.cancel();
  const line = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(speech.getVoices());
  if (voice) {
    line.voice = voice;
    line.lang = voice.lang;
  }
  // A touch slower than the default sounds calmer and less mechanical.
  line.rate = 0.96;
  line.pitch = 1.04;
  speech.speak(line);
}

let audio: AudioContext | undefined;

/** A short, bubbly robot giggle, made on the spot so there is no sound file to load. */
export function giggle() {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  void audio.resume();
  const start = audio.currentTime + 0.02;
  [660, 880, 740, 990, 830, 1180].forEach((pitch, i) => {
    const at = start + i * 0.085;
    const note = audio!.createOscillator();
    const volume = audio!.createGain();
    note.type = 'triangle';
    note.frequency.setValueAtTime(pitch, at);
    note.frequency.exponentialRampToValueAtTime(pitch * 1.25, at + 0.06);
    volume.gain.setValueAtTime(0.0001, at);
    volume.gain.exponentialRampToValueAtTime(0.12, at + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, at + 0.08);
    note.connect(volume).connect(audio!.destination);
    note.start(at);
    note.stop(at + 0.09);
  });
}
