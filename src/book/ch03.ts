import type { Chapter } from './types';

export const ch03: Chapter = {
  id: '3',
  title: 'Owa dja peni?',
  english: 'Where are you from?',
  page: 13,
  parts: [
    {
      slug: 'meeting',
      title: 'Meeting someone',
      blocks: [
        {
          type: 'words',
          rows: [
            ['How is it going?', 'Oshi li ngaipi?'],
            ['It is going well.', 'Oshi li nawa.'],
            ['What is your name?', 'Edina loye olye?'],
            ['My name is ...', 'Edina lange o...'],
            ['Where are you from?', 'Owa dja peni?'],
            ['I am from ...', 'Onda dja ko...'],
            ['What are you doing in Namibia?', 'Oto ningi shike moNamibia?'],
            ['I am a volunteer teacher.', 'Ame omulongi omuliyambi.'],
            ['I am a teacher trainer.', 'Ohandi deula ovalongi.'],
            ['I am an IT volunteer.', 'Ohandi longo eekompiuta.'],
            ['What will you teach here?', 'Oto ka longa shike apa?'],
            [
              'I will teach maths, English, and science.',
              'Ohandi ka longa omwaalu, noshiingilisa, nounongoni.',
            ],
            [
              'For how long will you be here?',
              'Oto ka kala mo efimbo li fike peni?',
            ],
            [
              'I will be here for two years.',
              'Ohandi ka kala mo eedula mbali.',
            ],
            ['See you later, friend.', 'Oshi liwete nale, kaume.'],
            ['How old are you?', 'Ou na eedula ngapi?'],
            ['I am ... years old.', 'Ondi na eedula ...'],
          ],
        },
        {
          type: 'dialogue',
          lines: [
            ['Zach', 'Wa uhala po nawa Meme?'],
            ['Saima', 'Ehee. Wa uhala po Tate?'],
            ['Zach', 'Ehee. Oshi li ngaipi?'],
            ['Saima', 'Oshi li nawa. Edina loye olye?'],
            ['Zach', 'Edina lange oZach. Edina loye olye?'],
            ['Saima', 'Edina lange oSaima. Zach, owa dja peni?'],
            ['Zach', 'Onda dja koAmerika.'],
            ['Saima', 'O.K… Oto ningi shike moNamibia?'],
            ['Zach', 'Ame omulongi ouliyambi.'],
            ['Saima', 'Oto ka longa shike apa?'],
            ['Zach', 'Ohandi ka longa omwaalu, oshiingilisa, nounongononi.'],
            ['Saima', 'Oto ka kala mo efimbo li fike peni?'],
            ['Zach', 'Ohandi ka kala mo eedula mbali.'],
            ['Saima', 'Eewa. Oshi liwete nale, kaume.'],
            ['Zach', 'Eewa. Kala po nawa.'],
            ['Saima', 'Eewa.'],
          ],
        },
      ],
    },
    {
      slug: 'verbs',
      title: 'Verbs',
      subtitle: 'Concord tables and common active and stative verbs',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'In English, verbs change to agree with the subject of the sentence. For example, I run, but he runs. In Oshikwanyama, verbs are made to agree with their subjects by the use of a linking word. These linking words are called subject concords. For example, between _ame_ (I) and _li_ (eat), we must put the first-person subject concord, _ohandi_: _Ame ohandi li._',
        },
        {
          type: 'text',
          text: 'There are two sets of subject concords, one for the so-called “active verbs” and one for the “stative verbs”. In addition, there are different subject concords for positive and negative statements: _ame ohandi nu_ (I am drinking) versus _ame itandi nu_ (I am not drinking).',
        },
        {
          type: 'text',
          text: 'The negative subject concords are listed below their positive counterparts in the following tables.',
        },
        {
          type: 'table',
          title: 'Subject Concords for Active Verbs',
          head: ['Person', '', 'Past', 'Present', 'Future'],
          drill: { labels: 2 },
          rows: [
            ['Ame', '+', 'Onda', 'Ohandi / Ohai', 'Ohandi ka'],
            ['Ame', '−', 'Inandi', 'Itandi', 'Itandi ka'],
            ['Ove', '+', 'Owa', 'Oto', 'Oto ka'],
            ['Ove', '−', 'Ino', 'Ito', 'Ito ka'],
            ['Ye', '+', 'Okwa', 'Ota', 'Ota ka'],
            ['Ye', '−', 'Ina', 'Ita', 'Ita ka'],
            ['Fye', '+', 'Otwa', 'Ohatu', 'Ohatu ka'],
            ['Fye', '−', 'Inatu', 'Itatu', 'Itatu ka'],
            ['Nye', '+', 'Omwa', 'Otamu', 'Otamu ka'],
            ['Nye', '−', 'Inamu', 'Itamu', 'Itamu ka'],
            ['Vo', '+', 'Ova', 'Otaa / Otava', 'Otaa ka / Otava ka'],
            ['Vo', '−', 'Inaa / Inava', 'Itaa / Itava', 'Itaa ka / Itava ka'],
          ],
        },
        {
          type: 'table',
          title: 'Subject Concords for Stative Verbs',
          head: ['Person', '', 'Past', 'Present', 'Future'],
          drill: { labels: 2 },
          rows: [
            ['Ame', '+', 'Onda li ndi', 'Ondi', 'Ohandi ka kala ndi'],
            ['Ame', '−', 'Kanda li ndi', 'Kandi / Nghi', 'Itandi ka kala ndi'],
            ['Ove', '+', 'Owa li u', 'Ou', 'Oto ka kala u'],
            ['Ove', '−', 'Kwa li u', 'Ku', 'Ito ka kala u'],
            ['Ye', '+', 'Okwa li e', 'Oku', 'Ota ka kala e'],
            ['Ye', '−', 'Ka li e', 'Ke', 'Ita ka kala e'],
            ['Fye', '+', 'Otwa li tu', 'Otu', 'Ohatu ka kala tu'],
            ['Fye', '−', 'Katwa li tu', 'Katu', 'Itatu ka kala tu'],
            ['Nye', '+', 'Omwa li mu', 'Omu', 'Otamu ka kala mu'],
            ['Nye', '−', 'Kamwa li mu', 'Kamu', 'Itamu ka kala mu'],
            ['Vo', '+', 'Ova li ve', 'Ove', 'Otava ka kala ye'],
            ['Vo', '−', 'Kava li ve', 'Kave', 'Itava ka kala ve'],
          ],
        },
        {
          type: 'table',
          title: 'Common Active Verbs',
          head: ['English', 'Past', 'Present', 'Future'],
          rows: [
            ['Eat', 'lya', 'li', 'lya'],
            ['Drink', 'nwa', 'nu', 'nwa'],
            ['Work / Teach', 'longa', 'longo', 'longa'],
            ['Study / Learn', 'lilonga', 'lilongo', 'lilonga'],
            ['Sleep', 'kofa', 'kofa', 'kofa'],
            ['Go', 'ya', 'i', 'ya'],
            ['Look', 'tala', 'tale', 'tala'],
          ],
        },
        {
          type: 'table',
          title: 'Common Stative Verbs',
          head: ['English', 'Past', 'Present', 'Future'],
          rows: [
            ['See', '*', 'wete', '*'],
            ['Be', 'li', 'li', 'li'],
            ['Love / Like', 'hole', 'hole', 'hole'],
            ['Have', 'na', 'na', 'na'],
            ['Know', '**', 'shi', '**'],
            ['Feel / Hear', '***', 'udite', '***'],
            ['Understand', '***', 'udite ko', '***'],
          ],
          notes: [
            '* The past and future tenses of “see” are expressed with the active verb _mona_.',
            '** The past and future tenses of “know” are expressed with the active verb _shiiva_.',
            '*** The past and future tenses of “feel / understand” are expressed with the active verb, _uda / uda ko_.',
          ],
        },
        {
          type: 'text',
          text: 'To form a sentence with an active verb, put the proper subject concord in front of the verb you want. Since the subject concords are different for each person, it is not necessary to state the subject (_ame_, _ove_, etc.). For example:',
        },
        {
          type: 'examples',
          rows: [
            [
              'I am eating',
              '(I, present tense, active verbs) + (eating, present tense) = Ohandi + li = Ohandi li',
            ],
            ['I ate', 'Onda lya'],
            ['I ate meat', 'Onda lya ombelela'],
            ['I am not working', 'Itandi longo'],
            ['He is speaking Oshikwanyama', 'Ota popi Oshikwanyama'],
            ['We will go tomorrow', 'Ohatu ka ya mongula'],
          ],
        },
        { type: 'text', text: 'It is the same with the stative verbs:' },
        {
          type: 'examples',
          rows: [
            ['I like traditional porridge!', 'Ondi hole oshifima!'],
            ['Do you have a pen?', 'Ou na opena?'],
            ['I do not know Afrikaans.', 'Kandi shi shii Oshimbulu.'],
          ],
        },
        {
          type: 'text',
          text: 'You might have noticed a few patterns in the subject concords:',
        },
        {
          type: 'list',
          items: [
            'For active verbs, the future is just the present concord + _ka_.',
            'For active verbs, the negative present concords are the same as the positive concords, but with the first O changed to an I.',
          ],
        },
        {
          type: 'text',
          text: 'There are a number of other patterns to the charts. Naming them all is left as an exercise for the reader.',
        },
      ],
    },
    {
      slug: 'practice',
      title: 'Practice and a song',
      subtitle: 'Exercises on meeting people and verbs, and a song',
      blocks: [
        {
          type: 'tip',
          title: 'Quick Tip: What’s the deal with stative verbs?',
          blocks: [
            {
              type: 'text',
              text: 'Stative verbs are a small group of frequently-used verbs in Oshikwanyama. (You won’t hear too many that aren’t listed in the chart in Grammar Corner: Verbs.) They are often referred to as non-action verbs because they do not involve as much action on the part of the subject as, say, running or cooking. As you can see, they have their own set of concords, which must be memorized. Don’t worry too much about past or future forms; they are used infrequently, and you’ll be in a better position to learn them later.',
            },
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 1',
          instruction: 'Translate the following sentences to Oshikwanyama:',
          items: [
            'I will sleep.',
            'We love to eat meat.',
            'I am studying Oshikwanyama.',
            'She will go to Oshakati.',
            'They drank water.',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 2',
          instruction:
            'Fill in the blanks with the appropriate present-tense stative subject concords.',
          items: [
            '[Ame] ... na epulo.',
            '[Vo] ... wete oshikombo.',
            '[Ye] ... hole okulonga mepya.',
            '[Ove] ... hole okulonga mepya.',
            '[Fye] ... li moNamibia.',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 3',
          instruction:
            'Change the following sentences to the indicated tenses.',
          items: [
            'Ame ohandi nyola. (past, future)',
            'Onda lesha embo. (present, future)',
            'Ohandi ka pwilikina. (present, past)',
            'Ame ohandi ka dima oshipelende. (present, past)',
            'Onda patulula ekende. (present, future)',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 4',
          instruction:
            'Fill in the missing words in the following conversation:',
          items: [
            'Edina lange oJuliusa. ... loye olye?',
            'Edina ... oHileni.',
            'Onda ... kEtilashi. Ove owa dja peni?',
            '... dja kOnanghulo.',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 5',
          instruction:
            'Translate the following questions to Oshikwanyama and answer in complete sentences:',
          items: [
            'What is your name?',
            'Where are you from?',
            'For how long will you be in Namibia?',
            'What will you do in Namibia?',
            'How old are you?',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 6',
          instruction:
            'Correspond phrases in English to Oshikwanyama and vice-versa.',
          items: [
            'Owa dja peni?',
            'What is your name?',
            'Where is your home?',
            'For how long will you be here?',
            'Owu na eedula ngapi?',
            'I am a volunteer teacher.',
            'Oto longo peni?',
            'I am an HIV/AIDS coordinator.',
            'How old are you?',
            'Eumbo loye, oli li peni?',
            'Edina loye olye?',
            'Ame omukwatakanifi womukifi wo HIV/AIDS.',
            'Oto ka kala mo efimbo li fike peni?',
            'Where are you working?',
            'Where are you from?',
            'Ame omulongi omuliyambi.',
          ],
        },
        {
          type: 'song',
          title: 'Eimbilo lovaliyambi',
          note: 'Okwiimba: this song was written for American volunteer teachers. It is sung to the tune of “My Darling Clementine”. It’s fun to sing and can easily be adapted to your situation.',
          verses: [
            [
              'Fy’ovalongi valiyambi',
              '’Twa dja koAmerika',
              'Tu kwafele Namibia',
              'Ehongo li xume ko',
            ],
            [
              'vaNamibia vaholike',
              'Tu longeni nombili',
              'Tu kwafele Namibia',
              'Ehongo li xume ko',
            ],
          ],
        },
        {
          type: 'tip',
          title: 'Quick Tip',
          blocks: [
            {
              type: 'text',
              text: 'In spoken Oshikwanyama, the initial _o-_ on subject concords is not emphasized very much. Where it says _’Twa dja ko ..._ in the song, you can read it as _Otwa dja ko..._',
            },
          ],
        },
        {
          type: 'tip',
          title: 'Quicker Tip',
          blocks: [
            {
              type: 'text',
              text: 'Putting _ha_ in front of a word negates that word.',
            },
            {
              type: 'examples',
              from: 'oshikwanyama',
              rows: [
                ['Aame', 'It’s me.'],
                ['Haame', 'It’s not me.'],
                ['okwiimba', 'to sing'],
                ['okuhaimba', 'not to sing'],
              ],
            },
            {
              type: 'text',
              text: 'This is frequently used in the expression _Hasho?_ → Is it not so?, answerable by _Osho._ → It is so.',
            },
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Hamutwe u ha tila mbudi.',
          english: 'A trouble-maker is not afraid of causing problems.',
          meaning: 'You are causing problems everywhere you go.',
        },
      ],
    },
  ],
};
