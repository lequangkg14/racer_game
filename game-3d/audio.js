(function () {
  // --- Note helpers: 'A4' -> 440 Hz, '-' -> rest ---
  const NOTE_IDX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function nf(n) {
    if (!n || n === '-') return null;
    const m = /^([A-G])(#|b)?(\d)$/.exec(n);
    if (!m) return null;
    const semi = NOTE_IDX[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    const midi = (Number(m[3]) + 1) * 12 + semi;
    return Math.round(440 * Math.pow(2, (midi - 69) / 12) * 100) / 100;
  }
  function mel(str) {
    const arr = str.replace(/\|/g, ' ').trim().split(/\s+/).map(nf);
    while (arr.length < 32) arr.push(null);
    return arr.slice(0, 32);
  }
  function notes(str) {
    return str.trim().split(/\s+/).map(nf);
  }

  const CHILL_TRACKS = [
    {
      name: '✨ Fantasy Lofi: Rừng Tiên Sương Mai',
      fantasy: true,
      stepMs: 238,
      leadType: 'sine',
      chords: [notes('E3 G3 B3 F#4'), notes('C3 E3 G3 D4'), notes('G3 B3 D4 F#4'), notes('D3 F#3 A3 E4')],
      bass: notes('E2 C2 G2 D2'),
      melodyA: mel('B5 - D6 E6 - F#6 E6 D6 | E6 - B5 G5 - A5 B5 - | D6 - B5 G5 - B5 D6 E6 | F#6 - E6 D6 - A5 B5 -'),
      melodyB: mel('G6 - F#6 E6 - D6 B5 - | C6 - D6 E6 - G6 F#6 D6 | B5 - D6 G6 - F#6 E6 D6 | A5 - B5 D6 - E6 D6 -'),
      chorus: mel('B6 - A6 G6 - F#6 E6 B5 | G6 - F#6 E6 - D6 C6 G5 | D6 - E6 G6 - A6 B6 G6 | F#6 - E6 D6 - B5 A5 -'),
    },
    {
      name: '🏰 Fantasy Lofi: Lâu Đài Ánh Sao',
      fantasy: true,
      stepMs: 245,
      leadType: 'triangle',
      chords: [notes('F3 A3 C4 G4'), notes('G3 B3 D4 E4'), notes('A3 C4 E4 B4'), notes('E3 G3 B3 D4')],
      bass: notes('F2 G2 A2 E2'),
      melodyA: mel('C6 - E6 G6 - E6 C6 A5 | B5 - D6 G6 - D6 B5 G5 | E6 - C6 A5 - B5 C6 E6 | D6 - B5 G5 - A5 B5 -'),
      melodyB: mel('A6 - G6 E6 - C6 E6 G6 | B5 - D6 E6 - G6 E6 D6 | C6 - E6 A6 - G6 E6 C6 | B5 - E6 D6 - B5 G5 -'),
      chorus: mel('C6 E6 G6 A6 - G6 E6 C6 | D6 G6 B6 A6 - G6 D6 B5 | E6 A6 C7 B6 - A6 E6 C6 | G6 - E6 D6 - B5 G5 -'),
    },
    {
      name: '🐉 Fantasy Lofi: Thung Lũng Rồng Mây',
      fantasy: true,
      stepMs: 248,
      leadType: 'sine',
      chords: [notes('D3 F3 A3 E4'), notes('Bb2 D3 F3 C4'), notes('G3 Bb3 D4 F4'), notes('A3 C4 E4 G4')],
      bass: notes('D2 Bb1 G2 A2'),
      melodyA: mel('A5 - D6 E6 - F6 E6 D6 | C6 - D6 A5 - F5 G5 A5 | Bb5 - D6 F6 - E6 D6 C6 | E6 - C6 A5 - G5 A5 -'),
      melodyB: mel('F6 - E6 D6 - A5 C6 D6 | D6 - C6 Bb5 - F5 Bb5 D6 | G6 - F6 D6 - Bb5 C6 D6 | E6 - D6 C6 - A5 G5 -'),
      chorus: mel('A6 - G6 F6 - D6 A5 D6 | F6 - E6 D6 - Bb5 F5 Bb5 | G6 - F6 D6 - C6 D6 F6 | E6 - C6 A5 - C6 D6 E6'),
    },
    {
      name: '🌙 Fantasy Lofi: Đền Cổ Ánh Trăng',
      fantasy: true,
      stepMs: 252,
      leadType: 'triangle',
      chords: [notes('C#3 E3 G#3 D#4'), notes('A2 C#3 E3 B3'), notes('E3 G#3 B3 F#4'), notes('B2 D#3 F#3 C#4')],
      bass: notes('C#2 A1 E2 B1'),
      melodyA: mel('G#5 - B5 C#6 - D#6 C#6 B5 | E6 - C#6 A5 - B5 C#6 - | B5 - G#5 E5 - G#5 B5 C#6 | D#6 - C#6 B5 - F#5 G#5 -'),
      melodyB: mel('E6 - D#6 C#6 - G#5 B5 C#6 | C#6 - B5 A5 - E5 A5 C#6 | G#6 - F#6 E6 - B5 C#6 E6 | D#6 - B5 F#5 - G#5 B5 -'),
      chorus: mel('G#6 - F#6 E6 - C#6 G#5 C#6 | E6 - D#6 C#6 - A5 E5 A5 | B5 E6 G#6 F#6 - E6 B5 G#5 | D#6 - C#6 B5 - G#5 F#5 -'),
    },
    {
      name: '🧚 Fantasy Lofi: Đồng Cỏ Pha Lê',
      fantasy: true,
      stepMs: 228,
      leadType: 'sine',
      chords: [notes('G3 B3 D4 A4'), notes('B2 D3 F#3 A3'), notes('C3 E3 G3 D4'), notes('D3 G3 A3 C4')],
      bass: notes('G2 B1 C2 D2'),
      melodyA: mel('D6 - G6 F#6 - D6 B5 G5 | F#5 - B5 D6 - C#6 B5 A5 | E6 - D6 C6 - G5 A5 C6 | D6 - C6 A5 - B5 C6 D6'),
      melodyB: mel('B6 - A6 G6 - D6 B5 D6 | F#6 - D6 B5 - A5 B5 D6 | G6 - E6 C6 - E6 G6 A6 | F#6 - D6 A5 - B5 D6 -'),
      chorus: mel('G6 B6 D7 B6 - G6 D6 B5 | F#6 A6 B6 F#6 - D6 B5 A5 | E6 G6 C7 B6 - G6 E6 C6 | D6 F#6 A6 G6 - F#6 D6 -'),
    },
    {
      name: '🌊 Fantasy Lofi: Khúc Hát Tinh Linh Biển',
      fantasy: true,
      stepMs: 242,
      leadType: 'sine',
      chords: [notes('Ab3 C4 Eb4 Bb4'), notes('F3 Ab3 C4 G4'), notes('Db3 F3 Ab3 Eb4'), notes('Eb3 Ab3 Bb3 Db4')],
      bass: notes('Ab1 F2 Db2 Eb2'),
      melodyA: mel('Eb6 - Ab6 G6 - Eb6 C6 Ab5 | C6 - F6 Eb6 - C6 Ab5 F5 | F6 - Eb6 Db6 - Ab5 Bb5 Db6 | Eb6 - Db6 Bb5 - C6 Db6 Eb6'),
      melodyB: mel('C6 - Eb6 Ab6 - G6 Eb6 C6 | F6 - G6 Ab6 - G6 F6 Eb6 | Db6 - F6 Ab6 - G6 F6 Db6 | Eb6 - F6 G6 - Eb6 Bb5 -'),
      chorus: mel('Ab6 C7 Eb7 C7 - Ab6 Eb6 C6 | F6 Ab6 C7 Bb6 - Ab6 F6 C6 | Db6 F6 Ab6 G6 - F6 Db6 Ab5 | Eb6 G6 Bb6 Ab6 - G6 Eb6 -'),
    },
    {
      name: 'Sunset Coast',
      stepMs: 225,
      leadType: 'sine',
      chords: [
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 329.63], // G6
        [164.81, 196.0, 246.94, 293.66], // Em7
        [220.0, 261.63, 329.63, 392.0],  // Am7
      ],
      bass: [87.31, 98.0, 82.41, 110.0],
      melodyA: [
        659.25, null, 587.33, 523.25, null, 659.25, 783.99, null,
        587.33, null, 523.25, 440.0, null, 523.25, 587.33, null,
        659.25, null, 783.99, 880.0, null, 783.99, 659.25, null,
        523.25, null, 587.33, 659.25, null, 440.0, 392.0, null,
      ],
      melodyB: [
        880.0, null, 783.99, 659.25, null, 587.33, 523.25, null,
        587.33, 659.25, null, 523.25, 440.0, null, 392.0, null,
        523.25, null, 659.25, 783.99, null, 880.0, 1046.5, null,
        783.99, null, 659.25, 587.33, 523.25, null, 440.0, null,
      ],
      chorus: mel('C6 - A5 G5 - E5 G5 A5 | B5 - G5 - D5 G5 B5 - | G5 - E5 B4 - E5 G5 B5 | C6 - B5 A5 - G5 E5 -'),
    },
    {
      name: 'Sakura Rain',
      stepMs: 245,
      leadType: 'triangle',
      chords: [
        [146.83, 185.0, 220.0, 277.18], // Dmaj7
        [196.0, 246.94, 293.66, 369.99], // Gmaj7
        [123.47, 146.83, 185.0, 220.0], // Bm7
        [110.0, 138.59, 164.81, 185.0], // A6
      ],
      bass: [73.42, 98.0, 61.74, 55.0],
      melodyA: [
        587.33, null, 739.99, null, 880.0, 739.99, 587.33, null,
        493.88, null, 587.33, 739.99, null, 659.25, 587.33, null,
        739.99, null, 880.0, 1174.66, null, 880.0, 739.99, null,
        659.25, null, 587.33, 493.88, null, 440.0, null, null,
      ],
      melodyB: [
        880.0, null, 739.99, 587.33, null, 493.88, 587.33, null,
        739.99, null, 880.0, null, 739.99, 659.25, 587.33, null,
        1174.66, null, 880.0, 739.99, null, 587.33, 493.88, null,
        440.0, 493.88, 587.33, null, 739.99, null, 587.33, null,
      ],
      chorus: mel('D6 - A5 F#5 - A5 B5 D6 | B5 - G5 - D5 G5 B5 - | D6 - B5 A5 - F#5 E5 D5 | E5 - F#5 A5 - F#5 D5 -'),
    },
    {
      name: 'Midnight Breeze',
      stepMs: 215,
      leadType: 'sine',
      chords: [
        [220.0, 261.63, 329.63, 493.88], // Am9
        [146.83, 174.61, 220.0, 329.63], // Dm9
        [196.0, 246.94, 349.23, 329.63], // G13
        [130.81, 164.81, 246.94, 293.66], // Cmaj9
      ],
      bass: [110.0, 73.42, 98.0, 65.41],
      melodyA: [
        523.25, null, 659.25, 783.99, null, 659.25, 587.33, null,
        523.25, null, 440.0, 523.25, null, 587.33, 659.25, null,
        783.99, null, 659.25, 587.33, null, 523.25, 493.88, null,
        440.0, null, 392.0, 493.88, null, 523.25, null, null,
      ],
      melodyB: [
        783.99, null, 880.0, 783.99, null, 659.25, 523.25, null,
        587.33, null, 659.25, 587.33, null, 440.0, 392.0, null,
        493.88, null, 587.33, 659.25, null, 783.99, 880.0, null,
        783.99, null, 659.25, 523.25, null, 392.0, 440.0, null,
      ],
      chorus: mel('C6 - B5 A5 - E5 A5 C6 | D6 - A5 F5 - A5 C6 - | B5 - G5 D5 - G5 B5 D6 | C6 - G5 E5 - D5 C5 -'),
    },
    {
      name: 'Warm Coffee',
      stepMs: 235,
      leadType: 'triangle',
      chords: [
        [196.0, 246.94, 293.66, 369.99], // Gmaj7
        [164.81, 196.0, 246.94, 293.66], // Em7
        [130.81, 164.81, 196.0, 246.94], // Cmaj7
        [146.83, 185.0, 261.63, 329.63], // D9
      ],
      bass: [98.0, 82.41, 65.41, 73.42],
      melodyA: [
        739.99, null, 659.25, 587.33, null, 493.88, 392.0, null,
        493.88, null, 587.33, 659.25, null, 587.33, 493.88, null,
        523.25, null, 493.88, 440.0, null, 392.0, 329.63, null,
        440.0, null, 587.33, 659.25, null, 739.99, null, null,
      ],
      melodyB: [
        587.33, null, 739.99, 783.99, null, 739.99, 659.25, null,
        587.33, null, 493.88, 392.0, null, 493.88, 587.33, null,
        659.25, null, 783.99, 659.25, null, 523.25, 493.88, null,
        440.0, null, 493.88, 587.33, null, 659.25, 739.99, null,
      ],
      chorus: mel('B5 - A5 G5 - D5 G5 B5 | E6 - B5 G5 - E5 G5 B5 | C6 - G5 E5 - G5 B5 C6 | A5 - F#5 D5 - E5 F#5 -'),
    },
    {
      name: 'Neon Drive',
      stepMs: 210,
      leadType: 'triangle',
      chords: [notes('A3 C4 E4 G4'), notes('F3 A3 C4 E4'), notes('C3 E3 G3 B3'), notes('G3 B3 D4 E4')],
      bass: notes('A2 F2 C2 G2'),
      melodyA: mel('A5 - E5 - C5 E5 A5 - | G5 - E5 D5 - C5 D5 - | E5 - C5 - A4 C5 E5 - | D5 - B4 G4 - B4 D5 -'),
      melodyB: mel('C6 - B5 A5 - E5 A5 - | A5 - G5 F5 - E5 C5 - | G5 - E5 C5 - E5 G5 - | B5 - A5 G5 - D5 E5 -'),
      chorus: mel('E6 - C6 A5 - C6 E6 - | C6 - A5 F5 - A5 C6 - | E6 - D6 C6 - G5 E5 G5 | D6 - B5 G5 - A5 B5 -'),
    },
    {
      name: 'Ocean Drift',
      stepMs: 250,
      leadType: 'sine',
      chords: [notes('C4 E4 G4 B4'), notes('A3 C4 E4 G4'), notes('D4 F4 A4 C5'), notes('G3 B3 D4 F4')],
      bass: notes('C2 A2 D2 G2'),
      melodyA: mel('E5 - G5 - B5 - G5 - | E5 - C5 - A4 - C5 E5 | F5 - A5 - C6 - A5 F5 | D5 - B4 - G4 - - -'),
      melodyB: mel('G5 - E5 G5 C6 - B5 - | A5 - E5 - C5 E5 A5 - | A5 - F5 A5 D6 - C6 A5 | G5 - F5 - D5 B4 G4 -'),
      chorus: mel('E6 - D6 C6 - G5 E5 G5 | C6 - B5 A5 - E5 A5 C6 | D6 - C6 A5 - F5 A5 C6 | B5 - G5 D5 - G5 A5 B5'),
    },
    {
      name: 'Rainy Window',
      stepMs: 255,
      leadType: 'triangle',
      chords: [notes('Eb3 G3 Bb3 D4'), notes('C3 Eb3 G3 Bb3'), notes('Ab3 C4 Eb4 G4'), notes('Bb3 D4 F4 G4')],
      bass: notes('Eb2 C2 Ab2 Bb2'),
      melodyA: mel('G5 - F5 Eb5 - Bb4 - - | G5 - Bb5 - G5 F5 Eb5 - | C5 - Eb5 - G5 - Ab5 G5 | F5 - D5 - Bb4 - - -'),
      melodyB: mel('Bb5 - G5 - F5 G5 Bb5 - | C6 - Bb5 G5 - Eb5 F5 - | Eb5 - G5 Ab5 - C6 Bb5 G5 | F5 - G5 - D5 - Bb4 -'),
      chorus: mel('Eb6 - D6 Bb5 - G5 Bb5 Eb6 | C6 - Bb5 G5 - Eb5 G5 Bb5 | C6 - Ab5 Eb5 - Ab5 Bb5 C6 | D6 - Bb5 F5 - G5 F5 Eb5'),
    },
    {
      name: 'Starlight Highway',
      stepMs: 220,
      leadType: 'sine',
      chords: [notes('E3 G#3 B3 D#4'), notes('C#3 E3 G#3 B3'), notes('A3 C#4 E4 G#4'), notes('B3 D#4 F#4 G#4')],
      bass: notes('E2 C#2 A2 B2'),
      melodyA: mel('B5 - G#5 - E5 - F#5 G#5 | E5 - C#5 - B4 - C#5 E5 | C#6 - B5 - A5 - G#5 E5 | F#5 - D#5 - B4 - - -'),
      melodyB: mel('E6 - D#6 B5 - G#5 B5 - | C#6 - B5 G#5 - E5 G#5 - | A5 - C#6 E6 - C#6 B5 A5 | G#5 - F#5 - D#5 F#5 B5 -'),
      chorus: mel('G#6 - F#6 E6 - B5 G#5 B5 | E6 - D#6 C#6 - G#5 C#6 E6 | E6 - C#6 A5 - C#6 E6 F#6 | D#6 - B5 F#5 - G#5 B5 -'),
    },
    {
      name: 'Lantern Night',
      stepMs: 240,
      leadType: 'triangle',
      chords: [notes('D3 F3 A3 C4'), notes('A3 C4 E4 G4'), notes('Bb3 D4 F4 A4'), notes('C4 E4 G4 A4')],
      bass: notes('D2 A2 Bb2 C3'),
      melodyA: mel('A5 - C6 A5 G5 - F5 - | D5 - F5 G5 - A5 - - | G5 - A5 C6 - D6 C6 A5 | G5 - F5 D5 - C5 D5 -'),
      melodyB: mel('D6 - C6 A5 - G5 A5 - | F5 - G5 - A5 - C6 - | A5 G5 F5 - D5 - F5 G5 | A5 - - G5 F5 - D5 -'),
      chorus: mel('F6 - D6 C6 - A5 C6 D6 | E6 - C6 A5 - E5 A5 C6 | D6 - Bb5 F5 - Bb5 C6 D6 | E6 - C6 G5 - A5 G5 F5'),
    },
    {
      name: 'Tokyo Lights',
      stepMs: 230,
      leadType: 'sine',
      chords: [notes('F3 A3 C4 E4'), notes('E3 G#3 B3 D4'), notes('A3 C4 E4 G4'), notes('G3 Bb3 D4 F4')],
      bass: notes('F2 E2 A2 G2'),
      melodyA: mel('E5 - F5 A5 - C6 - A5 | G#5 - B5 - D6 - B5 G#5 | A5 - C6 - E6 - C6 A5 | Bb5 - A5 G5 - F5 D5 -'),
      melodyB: mel('C6 - A5 - F5 A5 C6 E6 | D6 - B5 G#5 - E5 G#5 B5 | C6 - E6 - A5 - G5 A5 | F5 - G5 Bb5 - A5 G5 -'),
      chorus: mel('E6 - C6 A5 - C6 E6 F6 | E6 - B5 G#5 - B5 D6 E6 | C6 - A5 E5 - A5 C6 E6 | D6 - Bb5 G5 - A5 G5 F5'),
    },
  ];

  // Arcade mode rotates between 10 high-energy synthwave/outrun racing tracks!
  const ARCADE_TRACKS = [
    {
      name: 'Turbo Pulse',
      stepMs: 172,
      bass: notes('A2 F2 C3 G2'),
      arp: [notes('A3 C4 E4 A4'), notes('F3 A3 C4 F4'), notes('C4 E4 G4 C5'), notes('G3 B3 D4 G4')],
      lead: mel('A4 - C5 E5 - D5 C5 B4 | A4 - F4 A4 C5 - B4 A4 | G4 - C5 E5 - G5 E5 C5 | D5 - B4 G4 - B4 D5 E5'),
    },
    {
      name: 'Midnight Drift',
      stepMs: 168,
      bass: notes('E2 C2 G2 D2'),
      arp: [notes('E4 G4 B4 E5'), notes('C4 E4 G4 C5'), notes('G4 B4 D5 G5'), notes('D4 F#4 A4 D5')],
      lead: mel('E5 - B4 G4 - B4 E5 F#5 | G5 - E5 C5 - E5 G5 - | D5 - B4 G4 - B4 D5 G5 | F#5 - D5 A4 - B4 D5 -'),
    },
    {
      name: 'Highway Fury',
      stepMs: 165,
      bass: notes('D2 Bb1 F2 C2'),
      arp: [notes('D4 F4 A4 D5'), notes('Bb3 D4 F4 Bb4'), notes('F4 A4 C5 F5'), notes('C4 E4 G4 C5')],
      lead: mel('D5 - F5 A5 - G5 F5 E5 | D5 - Bb4 D5 F5 - E5 D5 | C5 - F5 A5 - C6 A5 F5 | G5 - E5 C5 - E5 G5 A5'),
    },
    {
      name: 'Cyber Overdrive',
      stepMs: 162,
      bass: notes('F#2 D2 A2 E2'),
      arp: [notes('F#4 A4 C#5 F#5'), notes('D4 F#4 A4 D5'), notes('A4 C#5 E5 A5'), notes('E4 G#4 B4 E5')],
      lead: mel('F#5 - C#5 A4 - C#5 F#5 G#5 | A5 - F#5 D5 - F#5 A5 - | E5 - C#5 A4 - C#5 E5 A5 | G#5 - E5 B4 - C#5 E5 -'),
    },
    {
      name: 'Neon Nitro',
      stepMs: 166,
      bass: notes('C2 Ab1 Eb2 Bb1'),
      arp: [notes('C4 Eb4 G4 C5'), notes('Ab3 C4 Eb4 Ab4'), notes('Eb4 G4 Bb4 Eb5'), notes('Bb3 D4 F4 Bb4')],
      lead: mel('C5 - Eb5 G5 - F5 Eb5 D5 | C5 - Ab4 C5 Eb5 - D5 C5 | Bb4 - Eb5 G5 - Bb5 G5 Eb5 | F5 - D5 Bb4 - D5 F5 G5'),
    },
    {
      name: 'Velocity Rush',
      stepMs: 160,
      bass: notes('G2 Eb2 Bb2 F2'),
      arp: [notes('G3 Bb3 D4 G4'), notes('Eb3 G3 Bb3 Eb4'), notes('Bb3 D4 F4 Bb4'), notes('F3 A3 C4 F4')],
      lead: mel('G5 - D5 Bb4 - D5 G5 A5 | Bb5 - G5 Eb5 - G5 Bb5 - | F5 - D5 Bb4 - D5 F5 Bb5 | A5 - F5 C5 - D5 F5 -'),
    },
    {
      name: 'Sunset Apex',
      stepMs: 170,
      bass: notes('B1 G1 D2 A1'),
      arp: [notes('B3 D4 F#4 B4'), notes('G3 B3 D4 G4'), notes('D4 F#4 A4 D5'), notes('A3 C#4 E4 A4')],
      lead: mel('B4 - D5 F#5 - E5 D5 C#5 | B4 - G4 B4 D5 - C#5 B4 | A4 - D5 F#5 - A5 F#5 D5 | E5 - C#5 A4 - C#5 E5 F#5'),
    },
    {
      name: 'Laser Skyline',
      stepMs: 164,
      bass: notes('C#2 A1 E2 B1'),
      arp: [notes('C#4 E4 G#4 C#5'), notes('A3 C#4 E4 A4'), notes('E4 G#4 B4 E5'), notes('B3 D#4 F#4 B4')],
      lead: mel('C#5 - E5 G#5 - F#5 E5 D#5 | C#5 - A4 C#5 E5 - D#5 C#5 | B4 - E5 G#5 - B5 G#5 E5 | F#5 - D#5 B4 - D#5 F#5 G#5'),
    },
    {
      name: 'Hyper Boost',
      stepMs: 158,
      bass: notes('A2 G2 F2 E2'),
      arp: [notes('A3 C4 E4 A4'), notes('G3 B3 D4 G4'), notes('F3 A3 C4 F4'), notes('E3 G#3 B3 E4')],
      lead: mel('E5 - A5 G5 - E5 D5 C5 | D5 - G5 F5 - D5 C5 B4 | C5 - F5 E5 - C5 B4 A4 | B4 - E5 G#5 - B5 G#5 E5'),
    },
    {
      name: 'Final Lap',
      stepMs: 156,
      bass: notes('E2 D2 C2 B1'),
      arp: [notes('E4 G4 B4 E5'), notes('D4 F#4 A4 D5'), notes('C4 E4 G4 C5'), notes('B3 D#4 F#4 B4')],
      lead: mel('E5 - G5 B5 - A5 G5 F#5 | D5 - F#5 A5 - G5 F#5 E5 | C5 - E5 G5 - F#5 E5 D5 | B4 - D#5 F#5 - B5 A5 F#5'),
    },
  ];

  // Per-vehicle procedural engine, exhaust & Nitro sound profiles
  const ENGINE_PROFILES = {
    sport: {
      idleHz: 72, maxHz: 290, osc1: 'sawtooth', osc2: 'triangle', harmonic: 2.0,
      cutoffBase: 460, cutoffSpan: 1750, rumbleHz: 11, nitroStart: 190, nitroEnd: 660, popHz: 195,
    },
    classic: {
      idleHz: 46, maxHz: 158, osc1: 'sawtooth', osc2: 'square', harmonic: 0.5,
      cutoffBase: 280, cutoffSpan: 860, rumbleHz: 14, nitroStart: 120, nitroEnd: 410, popHz: 125,
    },
    moto: {
      idleHz: 96, maxHz: 420, osc1: 'sawtooth', osc2: 'sawtooth', harmonic: 1.5,
      cutoffBase: 620, cutoffSpan: 2400, rumbleHz: 18, nitroStart: 260, nitroEnd: 840, popHz: 285,
    },
    suv: {
      idleHz: 40, maxHz: 132, osc1: 'triangle', osc2: 'sawtooth', harmonic: 0.5,
      cutoffBase: 230, cutoffSpan: 680, rumbleHz: 8, nitroStart: 95, nitroEnd: 330, popHz: 102,
    },
    hypercar: {
      idleHz: 112, maxHz: 495, osc1: 'sawtooth', osc2: 'square', harmonic: 1.5,
      cutoffBase: 760, cutoffSpan: 2800, rumbleHz: 22, nitroStart: 310, nitroEnd: 980, popHz: 340,
    },
  };

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.engineGain = null;
      this.nitroGain = null;
      this.ambientGain = null;
      this.sfxGain = null;
      this.rainGain = null;
      this.rainSource = null;

      this.muted = false;
      this.volume = 0.65;
      this.musicVolume = 0.65;
      this.engineVolume = 0.60;
      this.nitroVolume = 0.80;
      this.ambientVolume = 0.65;
      this.sfxVolume = 0.85;

      // Per-map & tunnel ambient soundscape nodes
      this.ambActive = false;
      this.ambSrc = null;
      this.ambFilter = null;
      this.ambLfo = null;
      this.ambLfoGain = null;
      this.ambOut = null;
      this.ambChimeTimer = null;
      this.ambState = { mapId: 'beach', seasonId: 'spring', isNight: false, inTunnel: false };

      // Continuous per-vehicle engine oscillator nodes
      this.engineActive = false;
      this.engineVehicleId = 'sport';
      this.engOsc1 = null;
      this.engOsc2 = null;
      this.engLfo = null;
      this.engFilter = null;
      this.engOut = null;

      this.musicMode = null; // 'arcade' | 'chill' | null
      this.musicTimer = null;
      this.stepIndex = 0;
      this.chillCycleCount = 0;
      this.chillTrackIdx = 0;
      this.autoSwitchMusic = true;
      this.chillElapsedMs = 0;
      this.onTrackChange = null;
      this.speedFactor = 1.0;
      this.rainEnabled = false;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume;

        // Studio Mastering Chain: Warm Analog Low-Shelf EQ -> DynamicsCompressor (prevents clipping & thickens sound!)
        const masterEQ = this.ctx.createBiquadFilter();
        masterEQ.type = 'lowshelf';
        masterEQ.frequency.value = 120;
        masterEQ.gain.value = 2.6;

        const masterComp = this.ctx.createDynamicsCompressor();
        masterComp.threshold.value = -14;
        masterComp.knee.value = 18;
        masterComp.ratio.value = 4.2;
        masterComp.attack.value = 0.006;
        masterComp.release.value = 0.16;

        this.masterGain.connect(masterEQ);
        masterEQ.connect(masterComp);
        masterComp.connect(this.ctx.destination);

        // Concrete Tunnel Echo / Reverb Bus (engaged smoothly whenever player enters a tunnel!)
        this.tunnelWet = this.ctx.createGain();
        this.tunnelWet.gain.value = 0;
        const tDelay = this.ctx.createDelay(0.4);
        tDelay.delayTime.value = 0.105;
        const tFb = this.ctx.createGain();
        tFb.gain.value = 0.36;
        const tFilt = this.ctx.createBiquadFilter();
        tFilt.type = 'bandpass';
        tFilt.frequency.value = 920;
        tFilt.Q.value = 0.85;
        this.tunnelSend = this.ctx.createGain();
        this.tunnelSend.gain.value = 0.55;
        this.tunnelSend.connect(tDelay);
        tDelay.connect(tFilt);
        tFilt.connect(tFb);
        tFb.connect(tDelay);
        tFilt.connect(this.tunnelWet);
        this.tunnelWet.connect(this.masterGain);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.68 * this.musicVolume;
        this.musicGain.connect(this.masterGain);

        this.engineGain = this.ctx.createGain();
        this.engineGain.gain.value = 0.34 * this.engineVolume;
        this.engineGain.connect(this.masterGain);
        this.engineGain.connect(this.tunnelSend);

        this.nitroGain = this.ctx.createGain();
        this.nitroGain.gain.value = 0.85 * this.nitroVolume;
        this.nitroGain.connect(this.masterGain);
        this.nitroGain.connect(this.tunnelSend);

        this.ambientGain = this.ctx.createGain();
        this.ambientGain.gain.value = 0.72 * this.ambientVolume;
        this.ambientGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.90 * this.sfxVolume;
        this.sfxGain.connect(this.masterGain);
        this.sfxGain.connect(this.tunnelSend);

        this.rainGain = this.ctx.createGain();
        this.rainGain.gain.value = 0;
        this.rainGain.connect(this.ambientGain);

        // Tire-surface audio loop (dry asphalt hum -> wet water spray hiss in rain)
        this.tireGain = this.ctx.createGain();
        this.tireGain.gain.value = 0;
        this.tireFilter = this.ctx.createBiquadFilter();
        this.tireFilter.type = 'bandpass';
        this.tireFilter.frequency.value = 340;
        this.tireFilter.Q.value = 0.9;
        this.tireFilter.connect(this.tireGain);
        this.tireGain.connect(this.ambientGain);

        this._initRainLoop();
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    _initRainLoop() {
      if (!this.ctx) return;
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.06) * 0.35;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;

      source.connect(filter);
      filter.connect(this.rainGain);
      if (this.tireFilter) source.connect(this.tireFilter);
      source.start();
      this.rainSource = source;
    }

    _connectSpatial(node, dest, pan = 0) {
      if (this.ctx && typeof this.ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.02) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = Math.max(-0.95, Math.min(0.95, pan));
        node.connect(panner);
        panner.connect(dest);
      } else {
        node.connect(dest);
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, val));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(
          this.muted ? 0 : this.volume,
          this.ctx.currentTime,
          0.03
        );
      }
    }

    setMusicVolume(val) {
      this.musicVolume = Math.max(0, Math.min(1, val));
      if (this.musicGain && this.ctx) {
        this.musicGain.gain.setTargetAtTime(0.68 * this.musicVolume, this.ctx.currentTime, 0.03);
      }
    }

    setEngineVolume(val) {
      this.engineVolume = Math.max(0, Math.min(1, val));
      if (this.engineGain && this.ctx) {
        this.engineGain.gain.setTargetAtTime(0.34 * this.engineVolume, this.ctx.currentTime, 0.03);
      }
    }

    setNitroVolume(val) {
      this.nitroVolume = Math.max(0, Math.min(1, val));
      if (this.nitroGain && this.ctx) {
        this.nitroGain.gain.setTargetAtTime(0.85 * this.nitroVolume, this.ctx.currentTime, 0.03);
      }
    }

    setSfxVolume(val) {
      this.sfxVolume = Math.max(0, Math.min(1, val));
      if (this.sfxGain && this.ctx) {
        this.sfxGain.gain.setTargetAtTime(0.90 * this.sfxVolume, this.ctx.currentTime, 0.03);
      }
    }

    setAmbientVolume(val) {
      this.ambientVolume = Math.max(0, Math.min(1, val));
      if (this.ambientGain && this.ctx) {
        this.ambientGain.gain.setTargetAtTime(0.72 * this.ambientVolume, this.ctx.currentTime, 0.03);
      }
    }

    // --- Per-Map, Season & Tunnel Ambient Soundscapes ---
    startAmbience() {
      const ctx = this.ensureContext();
      if (!ctx || this.ambActive) return;
      const sr = ctx.sampleRate;
      const len = sr * 2;
      const buf = ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.04) * 0.35;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 480;
      filter.Q.value = 0.8;

      const out = ctx.createGain();
      out.gain.setValueAtTime(0.0001, ctx.currentTime);
      out.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.5);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 210;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      src.connect(filter);
      filter.connect(out);
      this.ambPanner = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
      if (this.ambPanner) {
        out.connect(this.ambPanner);
        this.ambPanner.connect(this.ambientGain);
      } else {
        out.connect(this.ambientGain);
      }
      src.start();
      lfo.start();

      this.ambSrc = src;
      this.ambFilter = filter;
      this.ambLfo = lfo;
      this.ambLfoGain = lfoGain;
      this.ambOut = out;
      this.ambActive = true;

      // Periodic organic environmental accents (seagulls, forest birds/crickets, temple bell, Japanese furin chime)
      if (this.ambChimeTimer) clearInterval(this.ambChimeTimer);
      this.ambChimeTimer = setInterval(() => this._triggerAmbienceAccent(), 4200);
    }

    updateAmbience(mapId, seasonId, isNight, inTunnel) {
      this.ambState = { mapId: mapId || 'beach', seasonId: seasonId || 'spring', isNight: !!isNight, inTunnel: !!inTunnel };
      if (!this.ambActive || !this.ctx || !this.ambFilter || !this.ambOut) return;
      const now = this.ctx.currentTime;
      // Smooth concrete Tunnel Reverb engagement
      if (this.tunnelWet) {
        this.tunnelWet.gain.setTargetAtTime(inTunnel ? 0.44 : 0, now, 0.22);
      }
      // Spatial panning: Beach ocean waves sit naturally on the right (+0.34)
      if (this.ambPanner) {
        this.ambPanner.pan.setTargetAtTime(!inTunnel && mapId === 'beach' ? 0.34 : 0, now, 0.35);
      }
      if (inTunnel) {
        // Deep hollow concrete tunnel echo drone
        this.ambFilter.type = 'lowpass';
        this.ambFilter.frequency.setTargetAtTime(145, now, 0.25);
        this.ambFilter.Q.setTargetAtTime(2.6, now, 0.25);
        this.ambLfo.frequency.setTargetAtTime(0.35, now, 0.3);
        this.ambLfoGain.gain.setTargetAtTime(22, now, 0.3);
        this.ambOut.gain.setTargetAtTime(0.34, now, 0.25);
      } else if (mapId === 'beach') {
        // Rhythmic ocean waves washing & receding
        this.ambFilter.type = 'bandpass';
        this.ambFilter.frequency.setTargetAtTime(520, now, 0.3);
        this.ambFilter.Q.setTargetAtTime(0.7, now, 0.3);
        this.ambLfo.frequency.setTargetAtTime(0.14, now, 0.3);
        this.ambLfoGain.gain.setTargetAtTime(260, now, 0.3);
        this.ambOut.gain.setTargetAtTime(0.28, now, 0.3);
      } else if (mapId === 'forest') {
        // Gentle wind rustling through pine needles
        this.ambFilter.type = 'bandpass';
        this.ambFilter.frequency.setTargetAtTime(seasonId === 'winter' ? 920 : 680, now, 0.3);
        this.ambFilter.Q.setTargetAtTime(1.1, now, 0.3);
        this.ambLfo.frequency.setTargetAtTime(0.22, now, 0.3);
        this.ambLfoGain.gain.setTargetAtTime(180, now, 0.3);
        this.ambOut.gain.setTargetAtTime(0.20, now, 0.3);
      } else if (mapId === 'city') {
        // Distant urban highway hum
        this.ambFilter.type = 'lowpass';
        this.ambFilter.frequency.setTargetAtTime(280, now, 0.3);
        this.ambFilter.Q.setTargetAtTime(0.9, now, 0.3);
        this.ambLfo.frequency.setTargetAtTime(0.1, now, 0.3);
        this.ambLfoGain.gain.setTargetAtTime(45, now, 0.3);
        this.ambOut.gain.setTargetAtTime(0.22, now, 0.3);
      } else {
        // Old town / Japan gentle breeze
        this.ambFilter.type = 'bandpass';
        this.ambFilter.frequency.setTargetAtTime(seasonId === 'winter' ? 860 : 540, now, 0.3);
        this.ambFilter.Q.setTargetAtTime(1.0, now, 0.3);
        this.ambLfo.frequency.setTargetAtTime(0.18, now, 0.3);
        this.ambLfoGain.gain.setTargetAtTime(140, now, 0.3);
        this.ambOut.gain.setTargetAtTime(0.17, now, 0.3);
      }
    }

    _triggerAmbienceAccent() {
      if (!this.ambActive || !this.ctx || this.ctx.state !== 'running' || this.ambState.inTunnel) return;
      if (Math.random() > 0.68) return;
      const { mapId, seasonId, isNight } = this.ambState;
      const dest = this.ambientGain;
      const r = Math.random();

      // Occasional distant rolling thunder during active rain!
      if (this.rainEnabled && r < 0.25) {
        this._playNoise(1.6, 110, 0.18, 'lowpass', dest);
        this._playTone(58, 1.3, 'sine', 0.08, dest, 0.05, 36);
        return;
      }

      // Crisp winter wind gust sweeping across snow
      if (seasonId === 'winter' && r < 0.30) {
        this._playNoise(1.2, 1100, 0.075, 'bandpass', dest);
        return;
      }

      if (mapId === 'beach') {
        if (!isNight && r < 0.45) {
          // Seagull duet cry
          this._playTone(1480, 0.24, 'sine', 0.036, dest, 0, 1020);
          this._playTone(1320, 0.2, 'sine', 0.028, dest, 0.28, 920);
        } else if (r < 0.72) {
          // Gentle harbor buoy bell + foaming surf lap
          this._playTone(587.33, 1.15, 'sine', 0.028, dest, 0, 582);
          this._playTone(1174.66, 0.65, 'sine', 0.012, dest, 0.02);
          this._playNoise(0.85, 620, 0.045, 'bandpass', dest);
        } else {
          // Deep distant cruise-liner foghorn echoing over the ocean
          this._playTone(118, 1.45, 'triangle', 0.042, dest, 0, 115);
          this._playTone(177, 1.35, 'sine', 0.022, dest, 0.02, 174);
        }
      } else if (mapId === 'forest') {
        if (isNight) {
          if (r < 0.52) {
            // Rhythmic night cricket trill
            for (let c = 0; c < 4; c++) {
              this._playTone(3920, 0.045, 'sine', 0.017, dest, c * 0.085, 3860);
            }
          } else {
            // Soft distant forest owl hoot ("hoo-hooo")
            this._playTone(390, 0.26, 'sine', 0.032, dest, 0, 355);
            this._playTone(355, 0.52, 'sine', 0.036, dest, 0.34, 305);
          }
        } else {
          if (r < 0.52) {
            // Melodic 3-note daytime forest birdsong
            this._playTone(2150, 0.10, 'sine', 0.030, dest, 0, 2680);
            this._playTone(2550, 0.12, 'sine', 0.026, dest, 0.13, 2100);
            this._playTone(2820, 0.14, 'sine', 0.022, dest, 0.28, 2400);
          } else if (r < 0.78) {
            // Mountain creek shimmer + rustling canopy leaves
            this._playNoise(0.9, 1350, 0.038, 'bandpass', dest);
            this._playTone(1680, 0.08, 'sine', 0.014, dest, 0.12, 1980);
          } else {
            // Distant woodpecker tap in the pines
            for (let k = 0; k < 4; k++) {
              this._playNoise(0.025, 1600, 0.035, 'bandpass', dest);
            }
          }
        }
      } else if (mapId === 'city') {
        if (r < 0.38) {
          // Very faint distant urban siren doppler swell
          this._playTone(620, 0.75, 'sine', 0.014, dest, 0, 740);
          this._playTone(740, 0.75, 'sine', 0.012, dest, 0.76, 560);
        } else if (r < 0.7) {
          // Distant elevated metro train rumble
          this._playNoise(0.95, 240, 0.06, 'lowpass', dest);
        } else {
          // Soft urban pedestrian crosswalk chime
          this._playTone(880, 0.18, 'sine', 0.018, dest, 0);
          this._playTone(659.25, 0.22, 'sine', 0.016, dest, 0.22);
        }
      } else if (mapId === 'old_town') {
        if (r < 0.42) {
          // Resonant ancient bronze temple bell
          this._playTone(392, 1.5, 'sine', 0.035, dest);
          this._playTone(784, 1.0, 'sine', 0.015, dest, 0.02);
        } else if (r < 0.74) {
          // Gentle river sampan oar splash + distant pentatonic bamboo flute sigh
          this._playNoise(0.32, 720, 0.036, 'bandpass', dest);
          this._playTone(587.33, 0.55, 'sine', 0.022, dest, 0.18, 659.25);
        } else {
          // Gentle distant festival drum & wooden clapper
          this._playTone(115, 0.24, 'sine', 0.04, dest, 0, 82);
          this._playTone(920, 0.04, 'triangle', 0.024, dest, 0.28, 760);
        }
      } else if (mapId === 'japan') {
        if (r < 0.45) {
          // Shimmering pentatonic Japanese Furin glass wind chime arpeggio
          const chimes = [1174.66, 1318.51, 1567.98, 1760.0, 2093.0];
          const f1 = chimes[Math.floor(Math.random() * chimes.length)];
          const f2 = chimes[Math.floor(Math.random() * chimes.length)];
          const f3 = chimes[Math.floor(Math.random() * chimes.length)];
          this._playTone(f1, 0.42, 'sine', 0.026, dest, 0);
          this._playTone(f2, 0.48, 'sine', 0.022, dest, 0.16);
          this._playTone(f3, 0.55, 'sine', 0.016, dest, 0.34);
        } else if (r < 0.75) {
          // Soft distant shrine Taiko heartbeat
          this._playTone(96, 0.36, 'sine', 0.042, dest, 0, 68);
          this._playTone(96, 0.32, 'sine', 0.032, dest, 0.42, 72);
        } else {
          // Traditional wooden Shishi-odoshi bamboo water clack
          this._playTone(540, 0.07, 'triangle', 0.034, dest, 0, 410);
          this._playNoise(0.05, 1900, 0.025, 'bandpass', dest);
        }
      }
    }

    stopAmbience() {
      if (this.ambChimeTimer) {
        clearInterval(this.ambChimeTimer);
        this.ambChimeTimer = null;
      }
      if (!this.ambActive) return;
      try {
        if (this.ambOut && this.ctx) {
          this.ambOut.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
        }
        const s = this.ambSrc, l = this.ambLfo;
        setTimeout(() => {
          try { if (s) s.stop(); } catch {}
          try { if (l) l.stop(); } catch {}
        }, 140);
      } catch {}
      this.ambSrc = null;
      this.ambFilter = null;
      this.ambLfo = null;
      this.ambLfoGain = null;
      this.ambOut = null;
      this.ambActive = false;
    }

    startEngine(vehicleId) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.stopEngine();
      const prof = ENGINE_PROFILES[vehicleId] || ENGINE_PROFILES.sport;
      this.engineVehicleId = vehicleId || 'sport';

      const out = ctx.createGain();
      out.gain.setValueAtTime(0.0001, ctx.currentTime);
      out.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 0.25);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = prof.cutoffBase;
      filter.Q.value = vehicleId === 'moto' ? 3.2 : 1.8;

      const osc1 = ctx.createOscillator();
      osc1.type = prof.osc1;
      osc1.frequency.value = prof.idleHz;

      const osc2 = ctx.createOscillator();
      osc2.type = prof.osc2;
      osc2.frequency.value = prof.idleHz * prof.harmonic;

      const g2 = ctx.createGain();
      g2.gain.value = 0.45;

      // Exhaust rumble LFO modulating filter cutoff
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = prof.rumbleHz;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 55;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      filter.connect(out);
      out.connect(this.engineGain);

      osc1.start();
      osc2.start();
      lfo.start();

      this.engOsc1 = osc1;
      this.engOsc2 = osc2;
      this.engLfo = lfo;
      this.engFilter = filter;
      this.engOut = out;
      this.engineActive = true;
    }

    updateEngine(vehicleId, speedRatio, rpmRatio, isNitro, isBraking) {
      if (!this.engineActive || !this.ctx || !this.engOsc1) return;
      if (vehicleId && vehicleId !== this.engineVehicleId) {
        this.startEngine(vehicleId);
        return;
      }
      const prof = ENGINE_PROFILES[this.engineVehicleId] || ENGINE_PROFILES.sport;
      const now = this.ctx.currentTime;
      const spd = Math.max(0, Math.min(1.4, speedRatio || 0));
      const rpm = Math.max(0.1, Math.min(1.15, rpmRatio || 0.2));
      const nitroBoost = isNitro ? 1.24 : 1.0;
      const freq = (prof.idleHz + (prof.maxHz - prof.idleHz) * (spd * 0.65 + rpm * 0.35)) * nitroBoost;
      const cutoff = (prof.cutoffBase + prof.cutoffSpan * (spd * 0.6 + rpm * 0.4)) * (isNitro ? 1.35 : isBraking ? 0.72 : 1.0);
      const level = (isBraking ? 0.22 : isNitro ? 0.48 : (0.24 + spd * 0.2));

      this.engOsc1.frequency.setTargetAtTime(freq, now, 0.05);
      this.engOsc2.frequency.setTargetAtTime(freq * prof.harmonic, now, 0.05);
      this.engLfo.frequency.setTargetAtTime(prof.rumbleHz * (0.8 + spd * 1.4), now, 0.08);
      this.engFilter.frequency.setTargetAtTime(Math.min(4800, cutoff), now, 0.06);
      this.engOut.gain.setTargetAtTime(level, now, 0.08);
    }

    stopEngine() {
      if (!this.engineActive) return;
      try {
        if (this.engOut && this.ctx) {
          this.engOut.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
        }
        const o1 = this.engOsc1, o2 = this.engOsc2, lfo = this.engLfo;
        setTimeout(() => {
          try { if (o1) o1.stop(); } catch {}
          try { if (o2) o2.stop(); } catch {}
          try { if (lfo) lfo.stop(); } catch {}
        }, 120);
      } catch {}
      this.engOsc1 = null;
      this.engOsc2 = null;
      this.engLfo = null;
      this.engFilter = null;
      this.engOut = null;
      this.engineActive = false;
    }

    setMuted(muted) {
      this.muted = !!muted;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(
          this.muted ? 0 : this.volume,
          this.ctx.currentTime,
          0.03
        );
      }
    }

    setRainAmbience(enabled) {
      this.rainEnabled = !!enabled;
      if (!this.ctx || !this.rainGain) return;
      const target = this.rainEnabled ? 0.16 : 0;
      this.rainGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.25);
    }

    setSpeedFactor(factor) {
      this.speedFactor = Math.max(0.7, Math.min(1.6, factor));
    }

    setOnTrackChange(fn) {
      this.onTrackChange = typeof fn === 'function' ? fn : null;
    }

    getCurrentTrackName() {
      return CHILL_TRACKS[this.chillTrackIdx].name;
    }

    setAutoSwitchMusic(enabled) {
      this.autoSwitchMusic = !!enabled;
    }

    getAutoSwitchMusic() {
      return this.autoSwitchMusic;
    }

    toggleAutoSwitchMusic() {
      this.autoSwitchMusic = !this.autoSwitchMusic;
      return this.autoSwitchMusic;
    }

    nextChillTrack() {
      this.chillTrackIdx = (this.chillTrackIdx + 1) % CHILL_TRACKS.length;
      this.stepIndex = 0;
      this.chillCycleCount = 0;
      this.chillElapsedMs = 0;
      const name = this.getCurrentTrackName();
      if (this.onTrackChange) {
        this.onTrackChange(name);
      }
      return name;
    }

    _playTone(freq, duration, type = 'sine', gainPeak = 0.2, dest = null, delay = 0, slideTo = null) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(dest || this.sfxGain);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    _playRhodesNote(freq, duration, peak, dest) {
      const ctx = this.ctx;
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc2.detune.setValueAtTime(4, now);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.22, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc1.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(dest);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.04);
      osc2.stop(now + duration + 0.04);
    }

    _playNoise(duration, filterFreq = 800, gainPeak = 0.22, filterType = 'lowpass', dest = null) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const length = Math.max(128, Math.floor(ctx.sampleRate * duration));
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = filterFreq;

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(gainPeak, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(dest || this.sfxGain);

      src.start(now);
      src.stop(now + duration + 0.02);
    }

    // --- Sound Effects ---
    playClick() {
      this._playTone(620, 0.06, 'triangle', 0.12, this.sfxGain, 0, 760);
    }

    playCameraSwitch() {
      this._playTone(360, 0.1, 'sine', 0.14, this.sfxGain, 0, 580);
    }

    playHorn() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1400;
      filter.connect(this.sfxGain);

      this._playTone(392, 0.22, 'sawtooth', 0.11, filter, 0);
      this._playTone(493.88, 0.22, 'sawtooth', 0.1, filter, 0);
    }

    playPickupSlow() {
      this._playTone(880, 0.18, 'sine', 0.18, this.sfxGain, 0, 660);
      this._playTone(659.25, 0.22, 'triangle', 0.16, this.sfxGain, 0.08, 440);
      this._playTone(523.25, 0.28, 'sine', 0.15, this.sfxGain, 0.16);
    }

    playPickupShield() {
      this._playTone(392, 0.14, 'triangle', 0.18, this.sfxGain, 0);
      this._playTone(523.25, 0.16, 'triangle', 0.18, this.sfxGain, 0.07);
      this._playTone(783.99, 0.26, 'sine', 0.2, this.sfxGain, 0.14);
    }

    playPickupLife() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this._playTone(n, 0.16, 'sine', 0.18, this.sfxGain, idx * 0.065);
      });
    }

    playShieldBreak() {
      this._playNoise(0.24, 2400, 0.22, 'bandpass');
      this._playTone(740, 0.22, 'triangle', 0.2, this.sfxGain, 0, 210);
    }

    playCrash() {
      this._playNoise(0.38, 650, 0.35, 'lowpass');
      this._playTone(150, 0.32, 'sawtooth', 0.26, this.sfxGain, 0, 38);
    }

    playGentleBump() {
      this._playTone(130, 0.16, 'sine', 0.15, this.sfxGain, 0, 72);
    }

    playNitroBoost(vehicleId) {
      const dest = this.nitroGain || this.sfxGain;
      const prof = ENGINE_PROFILES[vehicleId || this.engineVehicleId] || ENGINE_PROFILES.sport;
      this._playNoise(0.72, 1350, 0.28, 'bandpass', dest);
      this._playTone(prof.nitroStart, 0.65, 'sawtooth', 0.16, dest, 0, prof.nitroEnd);
      this._playTone(prof.nitroStart * 1.8, 0.55, 'triangle', 0.12, dest, 0.04, prof.nitroEnd * 1.45);
      // Exhaust flame ignition crackle
      this._playNoise(0.12, 420, 0.22, 'lowpass', dest);
    }

    playNearMiss() {
      this._playNoise(0.18, 2400, 0.14, 'bandpass');
      this._playTone(620, 0.16, 'sine', 0.12, this.sfxGain, 0, 980);
    }

    playGearShift(vehicleId) {
      const dest = this.engineGain || this.sfxGain;
      const prof = ENGINE_PROFILES[vehicleId || this.engineVehicleId] || ENGINE_PROFILES.sport;
      // Realistic exhaust shift pop / crackle tailored per vehicle
      this._playNoise(0.08, 680, 0.22, 'bandpass', dest);
      this._playTone(prof.popHz, 0.09, 'sawtooth', 0.16, dest, 0, prof.popHz * 0.55);
    }

    playComboChime(streak) {
      const scale = [523.25, 659.25, 783.99, 987.77, 1174.66];
      const idx = Math.max(0, Math.min(scale.length - 1, (streak || 1) - 1));
      const f = scale[idx];
      this._playTone(f, 0.16, 'triangle', 0.15, this.sfxGain, 0, f * 1.12);
      this._playTone(f * 1.5, 0.14, 'sine', 0.10, this.sfxGain, 0.05);
    }

    playMissionComplete() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((n, i) => {
        this._playTone(n, 0.22, 'triangle', 0.16, this.sfxGain, i * 0.065);
      });
    }

    playCheckpoint() {
      this._playTone(587.33, 0.14, 'sawtooth', 0.14, this.sfxGain, 0);
      this._playTone(880, 0.24, 'triangle', 0.18, this.sfxGain, 0.08, 1174.66);
      this._playTone(1174.66, 0.3, 'sine', 0.16, this.sfxGain, 0.16);
    }

    playCameraShutter() {
      this._playNoise(0.045, 2800, 0.24, 'bandpass', this.sfxGain);
      this._playTone(1200, 0.04, 'triangle', 0.12, this.sfxGain, 0.02, 420);
    }

    playDistantSiren() {
      const dest = this.ambientGain || this.sfxGain;
      this._playTone(680, 0.55, 'sine', 0.032, dest, 0, 860);
      this._playTone(860, 0.65, 'sine', 0.026, dest, 0.55, 580);
    }

    playThunder() {
      const dest = this.ambientGain || this.sfxGain;
      this._playNoise(1.85, 130, 0.24, 'lowpass', dest);
      this._playTone(62, 1.5, 'sine', 0.11, dest, 0.06, 34);
    }

    playCarWhoosh(pan = 0, sizeFactor = 1.0, speedRatio = 0.6) {
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const dur = 0.22 + sizeFactor * 0.12;
      const length = Math.max(128, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.6;
      const now = ctx.currentTime;
      const startHz = Math.max(260, (980 - sizeFactor * 260) * (0.8 + speedRatio * 0.6));
      filter.frequency.setValueAtTime(startHz, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(110, startHz * 0.28), now + dur);

      const g = ctx.createGain();
      const peak = Math.min(0.22, (0.07 + speedRatio * 0.09) * (0.85 + sizeFactor * 0.25));
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(peak, now + dur * 0.28);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(filter);
      filter.connect(g);
      this._connectSpatial(g, this.sfxGain, pan);
      src.start(now);
      src.stop(now + dur + 0.02);
    }

    playTurboBlowOff(vehicleId) {
      const dest = this.engineGain || this.sfxGain;
      // Crisp turbo blow-off valve ("psshhh!") + exhaust backfire crackle pops
      this._playNoise(0.24, vehicleId === 'hypercar' ? 2800 : 2100, 0.22, 'bandpass', dest);
      this._playTone(vehicleId === 'hypercar' ? 1650 : 1220, 0.18, 'sine', 0.08, dest, 0, 540);
      this._playNoise(0.055, 520, 0.26, 'lowpass', dest);
      setTimeout(() => {
        if (this.ctx && this.ctx.state === 'running') {
          this._playNoise(0.05, 460, 0.20, 'lowpass', dest);
        }
      }, 95);
    }

    playTireScreech(pan = 0) {
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1420 + Math.random() * 160, now);
      osc.frequency.exponentialRampToValueAtTime(1080, now + 0.16);
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 1500;
      filt.Q.value = 5.0;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(filt);
      filt.connect(g);
      this._connectSpatial(g, this.sfxGain, pan);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    updateRoadSurfaceAudio(speedRatio, rainIntensity, inTunnel) {
      if (!this.ctx || !this.tireGain || !this.tireFilter) return;
      const now = this.ctx.currentTime;
      const spd = Math.max(0, Math.min(1.4, speedRatio || 0));
      const wet = inTunnel ? 0 : Math.max(0, Math.min(1, rainIntensity || 0));
      const targetFreq = 260 + spd * 340 + wet * 1150;
      const targetGain = spd > 0.15 ? (0.045 * spd + wet * 0.18 * spd) : 0;
      this.tireFilter.frequency.setTargetAtTime(targetFreq, now, 0.12);
      this.tireGain.gain.setTargetAtTime(Math.min(0.28, targetGain), now, 0.12);
    }

    getTrackList(mode) {
      return (mode === 'chill' ? CHILL_TRACKS : ARCADE_TRACKS).map((t, idx) => ({ index: idx, name: t.name, fantasy: !!t.fantasy }));
    }

    getUnifiedCatalog() {
      const chillAll = CHILL_TRACKS.map((t, idx) => ({ key: 'chill:' + idx, mode: 'chill', index: idx, name: t.name, fantasy: !!t.fantasy }));
      const arcadeAll = ARCADE_TRACKS.map((t, idx) => ({ key: 'arcade:' + idx, mode: 'arcade', index: idx, name: t.name, fantasy: false }));
      return {
        fantasy: chillAll.filter((t) => t.fantasy),
        chill: chillAll.filter((t) => !t.fantasy),
        arcade: arcadeAll,
      };
    }

    getCurrentUnifiedKey(fallbackMode = 'chill') {
      const m = this.musicMode || fallbackMode;
      if (m === 'chill') return 'chill:' + (this.chillTrackIdx % CHILL_TRACKS.length);
      return 'arcade:' + ((this.arcadeLoopCount || 0) % ARCADE_TRACKS.length);
    }

    selectUnifiedTrack(key) {
      const parts = String(key || 'chill:0').split(':');
      const targetMode = parts[0] === 'arcade' ? 'arcade' : 'chill';
      const idx = Number(parts[1]) || 0;
      this.userPickedMode = targetMode;
      this.userPickedTrack = true;
      const name = this.selectTrack(targetMode, idx);
      if (this.musicTimer && this.musicMode !== targetMode) {
        this.stopMusic();
        this.musicMode = targetMode;
        if (targetMode === 'chill') this._scheduleChillLoop();
        else this._scheduleArcadeLoop();
      }
      return name;
    }

    getCurrentTrackIndex(mode) {
      return mode === 'chill'
        ? (this.chillTrackIdx % CHILL_TRACKS.length)
        : ((this.arcadeLoopCount || 0) % ARCADE_TRACKS.length);
    }

    selectTrack(mode, index) {
      const list = mode === 'chill' ? CHILL_TRACKS : ARCADE_TRACKS;
      const safeIdx = ((index % list.length) + list.length) % list.length;
      if (mode === 'chill') {
        this.chillTrackIdx = safeIdx;
        this.chillCycleCount = 0;
        this.chillElapsedMs = 0;
      } else {
        this.arcadeLoopCount = safeIdx;
        this.arcadeBarLoops = 0;
      }
      this.stepIndex = 0;
      if (this.musicGain && this.ctx) {
        const now = this.ctx.currentTime;
        const target = 0.68 * this.musicVolume;
        this.musicGain.gain.setTargetAtTime(0.02, now, 0.06);
        this.musicGain.gain.setTargetAtTime(target, now + 0.18, 0.14);
      }
      const name = list[safeIdx].name;
      if (this.onTrackChange) this.onTrackChange(name);
      return name;
    }

    // --- Procedural Background Music ---
    startMusic(mode) {
      this.ensureContext();
      const effectiveMode = this.userPickedMode || mode;
      if (this.musicMode === effectiveMode && this.musicTimer) return;
      this.stopMusic();
      this.musicMode = effectiveMode;
      this.stepIndex = 0;
      this.chillCycleCount = 0;
      this.chillElapsedMs = 0;

      if (effectiveMode === 'arcade') {
        if (!this.userPickedTrack) {
          this.arcadeLoopCount = Math.floor(Math.random() * ARCADE_TRACKS.length);
        }
        this.arcadeBarLoops = 0;
        this._scheduleArcadeLoop();
      } else if (effectiveMode === 'chill') {
        if (!this.userPickedTrack) {
          // Prioritize the 6 new Fantasy Lofi tracks (starting on Track 1 on first session!)
          this.chillTrackIdx = this._playedFirstFantasy ? Math.floor(Math.random() * 6) : 0;
          this._playedFirstFantasy = true;
        }
        if (this.onTrackChange) {
          this.onTrackChange(this.getCurrentTrackName());
        }
        this._scheduleChillLoop();
      }
    }

    stopMusic() {
      if (this.musicTimer) {
        clearTimeout(this.musicTimer);
        this.musicTimer = null;
      }
      this.musicMode = null;
    }

    _scheduleArcadeLoop() {
      if (this.musicMode !== 'arcade') return;

      const arcadeTrack = ARCADE_TRACKS[(this.arcadeLoopCount || 0) % ARCADE_TRACKS.length];
      const bassRoots = arcadeTrack.bass;
      const arpChords = arcadeTrack.arp;

      const bar = Math.floor(this.stepIndex / 8) % 4;
      const beat = this.stepIndex % 8;

      const ctx = this.ctx;
      if (ctx && ctx.state === 'running') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1150;
        filter.connect(this.musicGain);

        const bassFreq = bassRoots[bar] * (beat % 2 === 1 ? 2 : 1);
        this._playTone(bassFreq, 0.14, 'sawtooth', 0.085, filter);

        const arpNote = arpChords[bar][beat % 4];
        this._playTone(arpNote, 0.17, 'triangle', 0.072, filter);

        // High-energy Arcade synth lead melody on active cycles!
        if (arcadeTrack.lead && ((this.arcadeBarLoops || 0) % 4) >= 1) {
          const leadFreq = arcadeTrack.lead[this.stepIndex];
          if (leadFreq) {
            this._playTone(leadFreq, 0.24, 'sawtooth', 0.055, filter);
            this._playTone(leadFreq * 0.5, 0.2, 'triangle', 0.032, filter);
          }
        }

        // Driving kick, crisp snare (beats 2 & 6) & hi-hat
        if (beat === 0 || beat === 4) {
          this._playTone(85, 0.12, 'sine', 0.16, this.musicGain, 0, 42);
        }
        if (beat === 2 || beat === 6) {
          this._playNoise(0.08, 2200, 0.042, 'bandpass', this.musicGain);
        }
        if (beat % 2 === 1) {
          this._playNoise(0.03, 6200, 0.018, 'highpass', this.musicGain);
        }
      }

      this.stepIndex = (this.stepIndex + 1) % 32;
      if (this.stepIndex === 0) {
        this.arcadeBarLoops = (this.arcadeBarLoops || 0) + 1;
        // Switch track smoothly every 4 full loops (~20-25s)
        if (this.arcadeBarLoops % 4 === 0) {
          this.arcadeLoopCount = (this.arcadeLoopCount || 0) + 1;
        }
      }
      const baseStepMs = arcadeTrack.stepMs || 170;
      const nextMs = Math.max(115, Math.round(baseStepMs / Math.sqrt(this.speedFactor)));
      this.musicTimer = setTimeout(() => this._scheduleArcadeLoop(), nextMs);
    }

    _playWarmPad(freq, duration, volume, dest) {
      if (!this.ctx || !freq) return;
      const now = this.ctx.currentTime;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      gain.connect(dest);

      // Gentle detuned lush lo-fi string/synth pad pair
      [-4, 4].forEach((cents) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(cents, now);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      });
    }

    _playChorusLead(freq, duration, volume, dest) {
      if (!this.ctx || !freq) return;
      // Expressive warm singing lead + subtle shimmer overtone for the Chorus hook
      this._playTone(freq, duration, 'triangle', volume, dest);
      this._playTone(freq * 1.003, duration * 0.92, 'sine', volume * 0.55, dest, 0.015);
      this._playTone(freq * 0.5, duration * 0.85, 'sine', volume * 0.35, dest, 0.01);
    }

    _playFantasyHarp(freq, duration, volume, dest, delay = 0) {
      if (!this.ctx || !freq) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const bell = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const bG = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq * 2.0, now);

      bG.gain.setValueAtTime(0.28, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(volume, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(g);
      bell.connect(bG);
      bG.connect(g);
      g.connect(dest);

      osc.start(now);
      bell.start(now);
      osc.stop(now + duration + 0.03);
      bell.stop(now + duration + 0.03);
    }

    _playFantasyFlute(freq, duration, volume, dest) {
      if (!this.ctx || !freq) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const vib = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      const g = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      // Expressive Elven flute / ocarina gentle breath vibrato
      vib.type = 'sine';
      vib.frequency.setValueAtTime(5.2, now);
      vibGain.gain.setValueAtTime(freq * 0.0075, now);
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(volume, now + 0.055);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(g);
      g.connect(dest);
      osc.start(now);
      vib.start(now);
      osc.stop(now + duration + 0.04);
      vib.stop(now + duration + 0.04);
    }

    _scheduleChillLoop() {
      if (this.musicMode !== 'chill') return;

      const track = CHILL_TRACKS[this.chillTrackIdx];
      const bar = Math.floor(this.stepIndex / 8) % 4;
      const sub = this.stepIndex % 8;
      // 6-section musical arc: 0 Intro, 1 Verse A, 2 Pre-Chorus, 3 Chorus 1, 4 Chorus 2 (Peak), 5 Dreamy Outro
      const section = this.chillCycleCount % 6;
      const isChorus = section === 3 || section === 4;
      const isOutro = section === 5;
      const ctx = this.ctx;

      if (ctx && ctx.state === 'running') {
        const warmFilter = ctx.createBiquadFilter();
        warmFilter.type = 'lowpass';
        warmFilter.frequency.value = isChorus ? 1850 : isOutro ? 960 : 1320;
        warmFilter.connect(this.musicGain);

        // Rich Rhodes electric-piano chords + lush swelling Warm Pad during Chorus!
        if (sub === 0) {
          const chord = track.chords[bar];
          chord.forEach((freq, idx) => {
            const strumDelay = idx * 0.026;
            setTimeout(() => {
              if (this.musicMode === 'chill' && this.ctx && this.ctx.state === 'running') {
                this._playRhodesNote(freq, isOutro ? 2.2 : 1.85, isChorus ? 0.052 : 0.046, warmFilter);
              }
            }, strumDelay * 1000);
          });
          if (isChorus) {
            this._playWarmPad(chord[0], 2.25, 0.028, warmFilter);
            this._playWarmPad(chord[2], 2.25, 0.024, warmFilter);
          }
        } else if (sub === 5 && section !== 0) {
          const chord = track.chords[bar];
          this._playRhodesNote(chord[2], 0.72, 0.026, warmFilter);
          this._playRhodesNote(chord[3], 0.72, 0.024, warmFilter);
        }

        // Plucky Lo-Fi bell/guitar OR crystalline Fantasy Harp arpeggio texture!
        if (track.fantasy) {
          const chord = track.chords[bar];
          const harpNote = chord[(sub % chord.length)] * (sub >= 4 ? 2 : 1);
          this._playFantasyHarp(harpNote, 0.62, isChorus ? 0.042 : 0.032, warmFilter);
          if (isChorus && sub === 3) {
            this._playFantasyHarp(chord[3] * 2, 0.75, 0.028, warmFilter, 0.06);
          }
        } else if ((section === 2 || section === 4) && (sub === 2 || sub === 6)) {
          const chord = track.chords[bar];
          const arpNote = chord[(sub === 2 ? 1 : 3) % chord.length] * 2;
          this._playTone(arpNote, 0.36, 'sine', 0.028, warmFilter);
        }

        // Warm deep bass groove (bouncy octave lift during Chorus)
        if (sub === 0 || (!isOutro && (sub === 3 || sub === 6)) || (isChorus && sub === 7)) {
          const bFreq = track.bass[bar] * (sub === 6 ? 1.5 : sub === 7 ? 2.0 : 1);
          this._playTone(bFreq, 0.42, 'sine', isChorus ? 0.145 : 0.125, this.musicGain);
        }

        // Expressive multi-section melody with soaring Chorus (Điệp khúc) hook!
        if (isChorus && track.chorus) {
          const cFreq = track.chorus[this.stepIndex];
          if (cFreq) {
            if (track.fantasy) {
              this._playFantasyFlute(cFreq, 0.72, section === 4 ? 0.066 : 0.058, warmFilter);
              this._playFantasyHarp(cFreq * 0.5, 0.55, 0.026, warmFilter, 0.02);
            } else {
              this._playChorusLead(cFreq, 0.64, section === 4 ? 0.068 : 0.06, warmFilter);
            }
          }
        } else if (section === 1 || section === 2 || (track.fantasy && section === 0 && sub % 2 === 0) || (isOutro && sub % 4 === 0)) {
          const phrase = section === 2 ? track.melodyB : track.melodyA;
          const melFreq = phrase[this.stepIndex];
          if (melFreq) {
            if (track.fantasy) {
              this._playFantasyFlute(melFreq, isOutro ? 0.92 : 0.64, 0.052, warmFilter);
            } else {
              this._playTone(melFreq, isOutro ? 0.88 : 0.56, track.leadType, 0.054, warmFilter);
            }
            if (section === 2 && (sub === 2 || sub === 6)) {
              this._playTone(melFreq * 0.5, 0.45, 'sine', 0.026, warmFilter, 0.04);
            }
          }
        }

        // Lo-fi brushed beat with dynamic lift in Chorus & gentle fill before Chorus
        if (!isOutro) {
          if (sub === 0 || sub === 5 || (isChorus && sub === 3)) {
            this._playTone(68, 0.14, 'sine', isChorus ? 0.11 : 0.092, this.musicGain, 0, 38);
          }
          if (sub === 4 || (section === 2 && bar === 3 && (sub === 6 || sub === 7))) {
            this._playNoise(0.085, isChorus ? 1950 : 1700, isChorus ? 0.036 : 0.028, 'bandpass', this.musicGain);
          }
        }
        if (sub % 2 === 1) {
          this._playNoise(0.035, 5200, section === 0 ? 0.011 : isChorus ? 0.02 : 0.015, 'highpass', this.musicGain);
        }
      }

      this.chillElapsedMs += track.stepMs;
      this.stepIndex += 1;
      if (this.stepIndex >= 32) {
        this.stepIndex = 0;
        this.chillCycleCount += 1;
        // Automatically switch to next Chill track after ~1 minute (>= 58s) if enabled
        if (this.autoSwitchMusic && this.chillElapsedMs >= 58000) {
          this.nextChillTrack();
        }
      }

      const activeTrack = CHILL_TRACKS[this.chillTrackIdx];
      this.musicTimer = setTimeout(() => this._scheduleChillLoop(), activeTrack.stepMs);
    }
  }

  window.GameAudio = new SoundEngine();
})();
