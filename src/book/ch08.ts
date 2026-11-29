import type { Chapter } from './types';

export const ch08: Chapter = {
  id: '8',
  title: 'Oundjolowele',
  english: 'Health and the body',
  page: 41,
  parts: [
    {
      slug: 'health',
      title: 'The body and health',
      blocks: [
        {
          type: 'words',
          title: 'The body',
          rows: [
            ['Head', 'Omutwe'],
            ['Hair', 'Eexwiki'],
            ['Eyes', 'Omesho'],
            ['Nose', 'Eyulu'],
            ['Ears', 'Omakutwi'],
            ['Mouth', 'Okanya'],
            ['Shoulder', 'Epepe'],
            ['Back', 'Ombuda'],
            ['Arms', 'Omaoko'],
            ['Hands', 'Omake / Eenyala'],
            ['Chest', 'Onulo'],
            ['Breast', 'Omavele'],
            ['Stomach', 'Edimo'],
            ['Buttocks', 'Omatako'],
            ['Legs', 'Omaulu'],
            ['Knee', 'Ongolo'],
            ['Foot', 'Omhadi'],
            ['Toes / Fingers', 'Ominwe'],
            ['Teeth', 'Omayo'],
            ['Beard', 'Eendjedi'],
          ],
        },
        {
          type: 'words',
          title: 'Health',
          rows: [
            ['Pills', 'Eepela'],
            ['Medicine', 'Omiti'],
            ['Shot', 'Ovenda'],
            ['Clinic', 'Okapangelo'],
            ['Hospital', 'Oshipangelo'],
            ['Doctor', 'Ndokotola / Omupangi'],
            ['Cough', 'Omukolo'],
            ['Running nose', 'Eshikisha'],
            ['Diarrhea', 'Oshimela'],
            ['Toothbrush', 'Okati kokomayo / Okakombe kokomayo'],
            ['Toothpaste', 'Omuti wokomayo'],
            ['Dental floss', 'Ongodi yomayo'],
            ['Hairbrush', 'Omendu'],
            ['Razor', 'Okambi / Okashina'],
            ['Sunscreen', 'Omaadi omutenya'],
            ['Lotion', 'Omaadi okolutu'],
            ['Lip balm', 'Omaadi okomilungu'],
            ['Condom', 'Okondoma / Ongumi'],
            ['Sick / In pain', 'Vela (Vele) / Ehama'],
            ['Burn (yourself)', 'Pya (pi)'],
            ['Shave', 'Kulula'],
            ['Vomit', 'Kunga (Kungu)'],
          ],
        },
        {
          type: 'words',
          rows: [
            [
              'What part of you is hurting? / How are you sick?',
              'Oto vele shike/peni?',
            ],
            ['When did you get sick?', 'Owa tameka okuvela naini?'],
            ['Can you call ... for me?', 'Kwafe nge u dengele ...?'],
            ['I want to go to the hospital.', 'Onda hala okuya koshipangelo.'],
            ['I want to see the doctor.', 'Onda hala okumona Ndokotola.'],
            [
              'The doctor said I have to go to Windhoek.',
              'Ndokotola okwa ti ondi na okuya kOvenduka.',
            ],
            ['I need a condom.', 'Onda pumbwa okondoma.'],
            ['Use a condom.', 'Longifa okondoma.'],
            ['Take some condoms.', 'Kufa(mo) eekondoma.'],
            ['Protect yourself.', 'Liamena.'],
          ],
        },
        {
          type: 'tip',
          title: 'Quick Tip',
          blocks: [
            {
              type: 'text',
              text: 'As you see from the previous word list, _vele_ is the Oshikwanyama word for being in pain. So, to express pain in a certain part of the body, you do as follows:',
            },
            {
              type: 'list',
              items: [
                'headache: _Ohandi vele omutwe._',
                'stomach ache: _Ohandi vele medimo._ (i.e., “in the stomach”)',
                'back ache: _Ohandi vele ombuda._',
                'Caution: If you say, _Ohandi vele momutwe_, you are saying “I am sick in the head”, i.e. “I am crazy.”',
              ],
            },
          ],
        },
        {
          type: 'dialogue',
          title: 'Exercise 2: read the dialogue',
          lines: [
            ['Jeff', 'Wa lele po nawa, meme?'],
            ['Meme', 'Heeno, Jeff. Ove wa lele po nawa?'],
            ['Jeff', 'Ayee Meme. Ohandi vele.'],
            ['Meme', 'Oto vele shike?'],
            ['Jeff', 'Ohandi vele medimo.'],
            ['Meme', 'Owa tameka okuvela naini?'],
            ['Jeff', 'Onda tameka onghela.'],
            ['Meme', 'Owa pumbwa shike?'],
            ['Jeff', 'Onda hala okumona Ndokotola.'],
            ['Meme', 'Eewa, tuye koshipangelo.'],
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 2',
          instruction:
            'Read the dialogue. Answer the following questions in Oshikwanyama.',
          items: [
            'Jeff oku li ngaipi? Omolwashike?',
            'Jeff ota vele peni?',
            'Jeff okwa li e udite nawa onghela?',
            'Jeff na Meme otava ka ninga shike?',
            'Otava ka ya peni?',
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Ou ta ti fya. Ou ta ti kala ko.',
          english: 'Someone says die, another says stay.',
          meaning: 'Everyone has friends and enemies.',
        },
      ],
    },
    {
      slug: 'feelings',
      title: 'Feelings',
      subtitle: 'Happy, angry, tired: saying how you feel',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'In English, we say “I am sick.” In Oshikwanyama, as we have seen, we say _ohandi vele_. _Ohandi_ is a subject concord, linking the (unstated) subject to the verb, which in this case is _vele_. It seems that “to be sick” is a verb in Oshikwanyama. As it turns out, most statements about one’s state of being are expressed with verbs in Oshikwanyama. Where in English you would use the verb “to be”, in Oshikwanyama it is unnecessary.',
        },
        {
          type: 'text',
          text: 'To express other feelings, such as “happy” or “angry”, we use the past tense subject concord. For example, _onda hafa_ means “I am happy”. It may be helpful to think that these “feeling verbs” express an idea of becoming: because _handuka_ means “to become angry”, _onda handuka_ means “I have become angry”, or more simply “I am angry”.',
        },
        {
          type: 'text',
          text: 'Therefore, when talking about how someone feels in the present, we use the past tense. It is possible to use other tenses. _Oho handuka_ can be translated as “You (always) get angry” and _Tate ota ka hafa_ means “Tate will be happy”.',
        },
        {
          type: 'text',
          text: 'The past tense of these verbs is similar to that of stative verbs: “I wanted a beer” is said as _onda li nda hala obiila_. “He was angry” is _okwa li a handuka_.',
        },
        {
          type: 'text',
          text: 'Here are some examples of the sort of verb that is used in this manner:',
        },
        {
          type: 'words',
          rows: [
            ['Happy', 'Hafa / Nyakukwa'],
            ['Full / Satisfied', 'Kuta'],
            ['Angry / Mad', 'Handuka'],
            ['Want', 'Hala'],
            ['Need (to be lacking)', 'Pumbwa'],
            ['Tired', 'Loloka'],
            ['Dying (of)', 'Fya (Fi)'],
            ['Sleepy', 'Fya (Fi) emofi'],
            ['Hungry', 'Fya (Fi) ondjala'],
            ['Afraid', 'Tila'],
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 3',
          instruction: 'How are you feeling today? Why?',
          example:
            'I am hungry because I did not eat today → Onda fya ondjala shaashi inandi lya nena.',
        },
        {
          type: 'proverb',
          oshikwanyama: 'Etembo olufo.',
          english: 'Moving (eg to another house) is chance.',
          meaning:
            'Have sympathy for someone in difficult times – next time it might be you.',
        },
      ],
    },
    {
      slug: 'conversational-words',
      title: 'Conversational Words',
      subtitle: 'If, maybe, after, because, but, and more',
      grammar: true,
      blocks: [
        {
          type: 'words',
          rows: [
            ['If', 'Ngeenge'],
            ['If (unreal situations)', 'Ngeno'],
            ['Then', 'Ndele / Ndee'],
            ['Maybe', 'Mbela / Kashimba'],
            ['It’s possible', 'Otashi shiiva / Otashi dulika'],
            ['About', 'Kombinga'],
            ['After / Behind / Backwards / In the back', 'Konima'],
            ['Forward / In front', 'Komesho'],
            ['Before / While', 'Manga'],
            ['Because', 'Shaashi / Osheshi'],
            ['But', 'Ndee / Ndele / Ashike'],
            ['Probably', 'Pamwe'],
          ],
        },
        {
          type: 'text',
          text: 'Some of these words are used differently than they are in English, so we should look at them one-by-one.',
        },
        { type: 'heading', text: 'Ngeenge' },
        {
          type: 'text',
          text: 'For positive statements, the conditional part of the sentence is placed in the past tense, but the verb is in the present-tense form:',
        },
        {
          type: 'examples',
          rows: [
            [
              'If I eat meat, I will be sick.',
              'Ngeenge onda li ombelela, ohandi vele.',
            ],
          ],
        },
        {
          type: 'text',
          text: 'For negative statements, the verb is also in the past tense:',
        },
        {
          type: 'examples',
          rows: [
            [
              'If I do not speak, it is okay.',
              'Ngeenge inandi popya, oshi li nawa.',
            ],
          ],
        },
        { type: 'heading', text: 'Ngeno' },
        {
          type: 'text',
          text: '_Ngeno_ is used to talk about unreal or improbable situations. You have to put the word _ngeno_ in both parts of the sentence.',
        },
        {
          type: 'examples',
          rows: [
            [
              'If you had studied, you wouldn’t have failed.',
              'Ngeno owa leshele, ngeno ino dopa.',
            ],
            [
              'If it were me (ie if I were you), I would...',
              'Ngeno aame, ngeno ohandi...',
            ],
          ],
        },
        { type: 'heading', text: 'Mbela' },
        { type: 'text', text: 'Used as in English.' },
        {
          type: 'examples',
          rows: [['Maybe we will be rained on.', 'Mbela ohatu ka lokwa.']],
        },
        { type: 'heading', text: 'Otashi dulika / Otashi shiiva' },
        { type: 'text', text: 'Also used as in English:' },
        {
          type: 'examples',
          rows: [
            ['Will you go to Ongwediva?', 'Oto i kOngwediva?'],
            ['It’s possible.', 'Otashi shiiva.'],
          ],
        },
        {
          type: 'text',
          text: 'If you want to say it’s possible that something will happen, you have to use the subjunctive voice (see Grammar Corner: Subjunctive Verbs).',
        },
        {
          type: 'examples',
          rows: [['It’s possible that I’ll go.', 'Otashi shiiva ndi ye.']],
        },
        { type: 'heading', text: 'Kombinga' },
        {
          type: 'text',
          text: 'Used as in English, but with a twist: the word is really _ko + ombinga_, literally “to the side”. To make a full phrase, you must say “to the side of”, and that “of” translates as _y-_. Some examples:',
        },
        {
          type: 'examples',
          rows: [
            ['Is he talking about school?', 'Ota popi kombinga yofikola?'],
            ['I am talking about you.', 'Ohandi popi kombinga yoye.'],
            ['We are talking about Tate.', 'Ohatu popi kombinga yaTate.'],
          ],
        },
        {
          type: 'text',
          text: 'Also used in the sense of “this side” or “that side”:',
        },
        {
          type: 'examples',
          rows: [['I stay somewhere that side.', 'Ohandi kala kombinga kwii.']],
        },
        { type: 'heading', text: 'Konima' },
        {
          type: 'text',
          text: 'Same as _kombinga_, this one is literally “to the back”:',
        },
        {
          type: 'examples',
          rows: [
            ['I will go after church.', 'Ohandi ka ya konima yongeleka.'],
            ['We will go later (after time).', 'Ohatu ka ya konima yefimbo.'],
          ],
        },
        { type: 'heading', text: 'Komesho' },
        {
          type: 'text',
          text: 'The opposite of _kombinga_ with regards to space, but not used for time. Literally, “to the eyes”.',
        },
        {
          type: 'examples',
          rows: [
            ['Sit in front, Tate.', 'Inda komesho, Tate.'],
            ['Go forward, Tate.', 'Inda komesho, Tate.'],
          ],
        },
        { type: 'heading', text: 'Manga' },
        {
          type: 'text',
          text: 'This word translates better as “while”, although it is used for “before”. The phrase after _manga_ must be given in the negative past tense. Look carefully at the following examples:',
        },
        {
          type: 'examples',
          rows: [
            [
              'I went home before I went to Ondangwa.',
              'Onda ya keumbo manga inandi ya kOndangwa.',
            ],
            [
              'I bathe before I go to school.',
              'Ohandi likosho manga inandi ya kofikola.',
            ],
          ],
        },
        { type: 'heading', text: 'Shaashi / Osheeshi' },
        {
          type: 'text',
          text: 'These are used as they are in English (see exercise 3).',
        },
        { type: 'heading', text: 'Ndee (But / Then) / Ashike' },
        {
          type: 'text',
          text: 'Used as in English. Sometimes the Afrikaans-derived _maala_ (but) is used instead. See exercise 4.',
        },
        {
          type: 'examples',
          rows: [
            [
              'I wanted to go, but I didn’t get the money.',
              'Okwa li nda hala okuya, ndee inandi mona oimaliwa',
            ],
            [
              'I went to Endola, then I went to Oshakati.',
              'Onda ya kEndola ndee onda ya kOshakati.',
            ],
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 4',
          instruction:
            'Hafeni just came home and is telling you about a problem he has. Translate what he is saying into English.',
          items: [
            '“Ooooh, meme. Ohai ku lombwele kombinga yokakadona kange. Okwa hala tu hombolwe, ndee ame onda hala okuya kOmbaye ndi ka kale novakulunhu vange. Uuh, onda tila, man. Otashi shiiva ina hala okuya naame nondi mu hole unene. Mbela ohandi ka kala apa, ngeenge ina hala okuya.”',
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Okakuwena ke dule onguma.',
          english: 'A small axe cuts better than pounding with a rock.',
          meaning: 'Something is better than nothing.',
        },
      ],
    },
    {
      slug: 'object-pronouns',
      title: 'Object Pronouns',
      subtitle: 'Me, you, him, her, us and them, with a table',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'Like in English, personal pronouns have special object pronouns:',
        },
        {
          type: 'words',
          rows: [
            ['Me', 'nge'],
            ['You (singular)', 'ku'],
            ['Her / Him', 'mu'],
            ['Us', 'tu'],
            ['You (plural)', 'mu'],
            ['Them', 'va'],
          ],
        },
        { type: 'text', text: 'Consider the following translations:' },
        {
          type: 'examples',
          rows: [
            ['He bought tomatoes.', 'Okwa landa omatama.'],
            ['He bought them (tomatoes).', 'Okwe a landa.'],
            ['I am eating porridge.', 'Ohandi li oshifima.'],
            ['I am eating it (porridge).', 'Ohandi shi li.'],
          ],
        },
        {
          type: 'text',
          text: 'The first statement of each pair states the object of the sentence directly: “the porridge”, “the tomatoes”. In the second statements, the noun objects are replaced with their corresponding object pronouns: “it”, “them”. In English, object pronouns must agree with the kind of noun they replace (“her”, “it”, “them”). Object pronouns in Oshikwanyama agree with the class (prefix) of noun they replace. A complete table of prefixes and object pronouns can be seen below:',
        },
        {
          type: 'table',
          head: ['Noun prefix', 'Object pronoun'],
          drill: { labels: 1 },
          rows: [
            ['omu-', 'mu'],
            ['ova-', 'va'],
            ['omu- (not people)', 'u'],
            ['omi-', 'di'],
            ['e-', 'li'],
            ['oma-', 'a'],
            ['oshi-', 'shi'],
            ['oi-', 'i'],
            ['olu-', 'li / lu'],
            ['oka-', 'ka'],
            ['ou- (plural)', 'va'],
            ['ou- (singular)', 'u'],
            ['oku-', 'ku'],
            ['o- (group 5 singular)', 'i'],
            ['ee- (group 5 plural)', 'di'],
          ],
        },
        {
          type: 'text',
          text: 'As we see from the first examples, the object pronoun goes between the subject concord and the verb. If the last vowel in the subject concord is _a_, it changes to _e_. For example, _ota_ changes to _ote_ in _ote shi mono_ (he/she sees it).',
        },
        {
          type: 'text',
          text: 'For commands, the object pronoun goes before the verb:',
        },
        {
          type: 'examples',
          rows: [
            ['Don’t beat it! (the dog)', 'Ino i denga! (ombwa)'],
            ['Bring it! (a thing)', 'Shi eta! (oshinima)'],
          ],
        },
        {
          type: 'text',
          text: '_Nge_, as a special case, is always put after the verb, even for commands.',
        },
        {
          type: 'examples',
          rows: [
            ['You make me sick.', 'Oto ehameke nge.'],
            ['Don’t accuse me!', 'Ino lundila nge!'],
          ],
        },
        {
          type: 'text',
          text: 'For positive commands with _nge_, the last _a_ in the verb changes to an _e_.',
        },
        {
          type: 'examples',
          rows: [
            ['Help me!', 'Kwafe nge!'],
            ['Tell me!', 'Lombwele nge!'],
          ],
        },
      ],
    },
    {
      slug: 'demonstratives',
      title: 'Demonstratives',
      subtitle: 'This, that and the other',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: '“This”, “that”, and “the other” all answer the question, “Which one?”. They demonstrate to the listener which object out of a group the speaker is referring to, and so we call them demonstratives. There is a different set of demonstratives for each noun class; the suffixes are the same, but the prefixes vary. Listed below are the prefixes for the different noun classes:',
        },
        {
          type: 'table',
          head: ['Noun Class', '“This”', '“That”', '“Yonder”'],
          drill: { labels: 1 },
          rows: [
            ['omu-', 'ou', 'oo', 'winya / wii*'],
            ['ova-', 'ava', 'ovo', 'venya / vee'],
            ['omu- (not people)', 'ou', 'oo', 'winya / wii'],
            ['e-', 'eli', 'olo', 'linya / lii'],
            ['oma-', 'aa', 'oo', 'enya / ee'],
            ['oshi-', 'eshi', 'osho', 'shinya / shii'],
            ['oi-', 'ei', 'oyo', 'inya / ii'],
            ['olu-', 'olu / eli', 'olwo / olo', 'lwinya / lwii / linya / lii'],
            ['oka-', 'oko', 'aka', 'kenya / kee'],
            ['ou- (plural)', 'ava', 'ovo', 'venya / vee'],
            ['ou- (singular)', 'ou', 'oo', 'winya / wii'],
            ['oku-', 'oku', 'oko', 'kwinya / kwii'],
            ['o- (group 5 sing.)', 'ei', 'oyo', 'inya / ii'],
            ['ee- (group 5 pl.)', 'edi', 'odo', 'dinya / dii'],
            ['pa / pu **', 'apa', 'opo', 'penya / pee'],
            ['ku **', 'oku', 'oko', 'kwiinya / kwii'],
            ['mu **', 'omo', 'omo', 'mwiinya / mwii'],
          ],
          notes: [
            '* The second version of “yonder” is used for extra emphasis.',
            '** _Pa / pu_, _ku_, and _mu_ are not prefixes, but actual nouns.',
          ],
        },
        { type: 'text', text: 'A few examples might be necessary:' },
        {
          type: 'examples',
          rows: [
            ['This goat', 'oshikombo eshi'],
            ['That person', 'omunhu oo'],
            ['That thing', 'oshinima osho'],
            ['This place', 'apa'],
            ['That donkey over there', 'ondoongi inya / ii'],
          ],
        },
        {
          type: 'text',
          text: 'It’s probably frustrating to see the massive prefix list. Don’t worry about it. Just remember _eshi_ and _osho_ for unnamed things, _ou_ and _oo_ for people (singular), and _ei_ and _oyo_ for class 5 nouns, and you will be understood.',
        },
        {
          type: 'practice',
          title: 'Exercise 5',
          instruction:
            'Fill in the demonstratives (this, that, yonder) for these words. The first one has been completed for you: People, Ovanhu → Ava, Ovo, Venya.',
          items: [
            'Things',
            'Eengobe',
            'Goat',
            'Food',
            'Ounona',
            'Oshinima',
            'Girl',
            'Omumati',
            'Rag / Cloth: Elapi',
            'Learners: Ovalongwa',
            'Key',
            'Car',
            'Books: Omambo',
            'House',
            'Place: Oshilongo',
            'Beer',
            'Cooldrink',
            'Lift',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 6',
          instruction: 'Translate the following sentences into Oshikwanyama.',
          items: [
            'What is this?',
            'Who is that?',
            'Did you see that goat?',
            'I want those books over there.',
            'This porridge is delicious.',
            'I love you.',
            'I want it (the thing).',
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Waa na mutanda ku na ngombe.',
          english: 'If you don’t have a calf, you don’t have a cow.',
          meaning:
            'You must plan for the future. / If you don’t have children, you have no nation.',
        },
      ],
    },
    {
      slug: 'passive',
      title: 'The Passive Voice',
      subtitle: '“I was given”: when something is done to you',
      grammar: true,
      blocks: [
        { type: 'text', text: 'Consider the following examples:' },
        {
          type: 'examples',
          rows: [
            ['Koto is greeting Ndahafa.', 'Koto ota popifa Ndahafa.'],
            [
              'Ndahafa is being greeted by Koto.',
              'Ndahafa ota popifwa ku Koto.',
            ],
            ['Sylvia told me.', 'Sylvia okwa lombwela nge.'],
            ['I was told by Sylvia.', 'Onda lombwelwa ku Sylvia.'],
            [
              'The boys are going to ask the teacher.',
              'Ovamati otava ka pula omulongi.',
            ],
            [
              'The teacher is going to be asked by the boys.',
              'Omulongi ota ka pulwa kovamati.',
            ],
          ],
        },
        {
          type: 'text',
          text: 'The second statement in each pair is in the passive voice. The subject of those sentences is the person or thing being acted upon. For most Oshikwanyama verbs, simply take off the final vowel and add _-wa_ to form the passive voice. Thus, _pula_ (ask) becomes _pulwa_ (be asked).',
        },
        {
          type: 'text',
          text: 'For one syllable verbs, add the ending _-wa_ to the present form of the verb. For example, _pe_ (give) becomes _pewa_ (be given):',
        },
        {
          type: 'examples',
          rows: [
            ['I was given fat cakes.', 'Onda pewa oukuki.'],
            ['The meat will be eaten up.', 'Ombelela otayi ka liwa po.'],
          ],
        },
      ],
    },
  ],
};
