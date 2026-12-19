/* ===== CONFIG: edit everything here ===== */
const CONFIG = {
  // Sprites: replace files in assets/sprites/ (same names) or change paths.
  // Poses: every pose is aligned by the CENTRE OF THE HEAD so switching between them looks natural.
  // h = height in em (the stage is 100em wide), hx/hy = head centre inside the image (0-1), dy = vertical shift.
  poses: {
    idle:    { src: 'assets/sprites/idle.png',    h: 44, hx: .60, hy: .16 },   // seated, palm out (holds cake & gift)
    talking: { src: 'assets/sprites/talking.png', h: 44, hx: .43, hy: .15 },
    waving:  { src: 'assets/sprites/waving.png',  h: 44, hx: .43, hy: .15 },
    video:   { src: 'assets/sprites/welcome/01.webp', h: 31, hx: .54, hy: .17 },   // door-opening gesture (your video)
    invite:  { src: 'assets/sprites/welcome/45.webp', h: 31, hx: .54, hy: .17 },   // last frame: hand out
    walk:    { src: 'assets/sprites/walk.png',    h: 46, hx: .46, hy: .08, dy: -10.3, full: true },  // skeleton fairy
  },
  // Close-up portraits shown in a frame beside the dialogue box
  portraits: { think: 'assets/sprites/think.png', angry: 'assets/sprites/angry.png', happy: 'assets/sprites/happy.png' },
  // Audio: drop files in assets/audio/. Missing files => simple synth fallback.
  audio: {
    knock:        'assets/audio/knock.mp3',
    open:         'assets/audio/open.mp3',
    blip:         'assets/audio/blip.mp3',
    welcomeVoice: 'assets/audio/welcome_voice.mp3',
    candleVoice:  'assets/audio/candle_voice.mp3',   // the cut-out last line of the monologue
    paper:        'assets/audio/paper.mp3',          // optional: letter-opening sound (synth rustle if missing)
    birthdaySong: 'assets/audio/birthday_song.mp3',
    chime:        'assets/audio/chime.mp3',
  },
  doorClicks: 4,          // knocks needed (3-5)
  candleSeconds: 10,         // seconds before the "birthday candle" line + angry mood
  music: { start: 0.08, rise: 0.32, riseSec: 60, gifts: 0.55 },   // song volume: low, rising, louder during gifts
  welcome: { dir: 'assets/sprites/welcome/', count: 45, fps: 12 }, // door-opening gesture (frames from your video)      // impatience timer
  name: 'Flins',
  // Window picture + room are baked into assets/img/room.png. Change assets/img/window.png then run: python tools/make_room.py
  dialogue: {
    welcome: ["Oh! You finally knocked!", "Welcome, birthday girl. Come in, come in!"],
    // Subtitles for welcome_voice.mp3, split by sentence (timed automatically to the audio length)
    voiceLines: [
      "Those who love you will celebrate your arrival in this world by preparing a feast, singing songs, and offering blessings.",
      "When you pass away, those who miss you will grieve by holding a funeral and lighting lanterns.",
      "In life and in death, there will always be those who are moved by your existence.",
      "So, take the chance, while your soul is full of life, to come together with your loved ones and be happy \u2014 you deserve it."],
    // Plays (voice + subtitle) if she waits candleSeconds without clicking the candle
    candleLine: "...Uh, excuse me? You want me to... be your birthday candle?",
    voicePoses:  ['idle', 'idle', 'talking', 'idle'],   // pose for each monologue sentence
    voiceInsets: [null, 'think', null, null],           // portrait shown beside the dialogue for each sentence
    cake: ["Hold on a moment... I will be right back."],
    blow: ["Make a wish, then click the candle to blow it out!"],
    angry: ["HEY! The wax is melting! BLOW IT OUT ALREADY!", "I'm not getting younger here! Click the candle!!"],
    done: ["Wish received. Now... one more thing."],
    box: ["Backups friends left you something. Open them all, take your time."],
    farewell: ["That's all from me. Happy birthday, truly.", "Goodbye for now!"],
  },
  // 9 letters: edit freely
  // Friends' letters (add/remove freely: the box adapts to the number of letters)
  letters: [
    {"from": "ELBRINS", "title": "Happy Birthday, Van", "text": "عيد ميلاد سعيد يا فان يا أغلى صديقة وأخت\nكل سنة وإنتِ طيبة ومنّورة حياتنا بضحكتك وقلبك الحلو.\nربنا يفرّحك دايماً ويحقق كل أحلامك وأمنياتك.\nأتمنالك سنة مليانة سعادة وصحة ونجاح وأيام حلوة ما تنتهيش.\nيا قمر\nربنا يخليكي ليا ولا يحرمني منك أبداً ✨"},
    {"from": "ba7r", "title": "Happy Birthday, Van", "text": "Happy birthday to a person who didn’t just pass through my life, became one of its pillars and changed its course for the better. It’s rare to have you in my corner, your presence adds a silent strength, clarity and warmth that is impossible to duplicate. My appreciation for you goes deeper than words normally allow, thank you for the unspoken support, the perspective you’ve given me and the indelible mark you’ve left on who I am today. Watching you forge your own path and build remarkable success with such integrity and grace is endlessly inspiring. You’re a truly exceptional human being and I’m profoundly proud of you. “May this next chapter bring you bold victories, enduring peace…”"},
    {"from": "umaru", "title": "Happy Birthday, Van", "text": "hbd van\ni just want u to know how grateful im to have met u. ur genuinely someone i have a lot of respect for and im glad our paths crossed.\ni hope this new year of your life brings u all the happiness, peace, and beautiful moments u deserve. may u achieve everything ur hoping for."},
   {"from": "D.", "title": "Happy Birthday, Van", "text": "كل سنة وانتي طيبة يارب تقللي العاب زانية (زي قنشن) والحاجات الزنا دي وتلعبي العاب بيك اكتر (زي الترا بيك ولا حاجة)\nYou joining the backups has genuinelyyyyyyyyyyyyy brought so much joy to all of us. we all love you to bits, and best of luck with your Bacc\nكل سنة وانتي طيبة اختنا الصغيرة HBDDDDDDDDDDDDDDDDDDDDDDDDDDDD"},
    {"from": "Shogan", "title": "Happy Birthday, Van", "text": "كل سنه و انتي طيبه يا فان\nحابب اقول انك من اكتر الناس اللي حبتهم على ديسكورد من ساعت ما عرفتك من اربع سنين تقريبا و انتي بقيتي اختي الصغيره\nالجدعه و بجد بجد ليكي مكانه كبيره في قلبي و احب اعتذر لو كنت بختفي كتير بيكون من غير قصد لاكن لو احتجتيني هكون موجود و سنه سعيده عليكي يافان"},
    {"from": "5pigs", "title": "Happy Birthday, Van", "text": "كل سنة وانتي طيبة يا اباجورة"},
    {"from": "جدك", "title": "Happy Birthday, Van", "text": "كل سنه وانتي طيبه ربنا يجعلها سنه سعيده لحفيدي المفضل ويبعد عنك كل حاجه وحشه ويوفقك فاللي جاي يارب"},
    {"from": "The bitch", "title": "Happy Birthday, Van", "text": "كل سنه وانتي طيبه وبخير وصحة وعافية يارب يا jerk ربنا يجعلها سنه جديده سعيده عليكي احسن واحسن من اللي قبلها وتكوني دايما مبسوطه وفرحانه\nاخدنا رحله سنه and it was one hell of a journey مبسوط دايما اني عرفتك وحضرت معاكي كل الاحداث دي ربنا يخليكي ليا وميحرمنيش منك ونعيش احداث اكتر كمان ونضحك اكتر شكرا لوجودك في حياتي انتي من اعظم الناس اللي عرفتها ودايما سعيد وفخور بيكي وفرحان لفرحتك وزعالن لزعلك دايما هتلاقيني جنبك لما تحتاجي حاجه اي كانت ايه وربنا يقدرني واخليكي سعيده زي ما بتخليني سعيد واكتر يارب ان شاء الله\nسنه جديده بدايه حلوه بإذن الله وختامها هيكون احلي sweet 18 يا معزه"}
  ],
  credits: { title: "Bahr & D", sub: "فكرة Sleepy", thanks: "وشكراً لأصحاب الرسائل (على قدهم)", banner: "Happy Birthday!" },
};
