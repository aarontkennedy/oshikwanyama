import type { Chapter } from './types';

export const ch06: Chapter = {
  id: '6',
  title: 'kOkamba',
  english: 'At the cuca shop: shopping and money',
  page: 31,
  parts: [
    {
      slug: 'shop',
      title: 'At the shop',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            ['A', 'Wa uhala po, tate?'],
            ['B', 'Heeno, meme.'],
            ['A', 'Nawa tuu?'],
            ['B', 'Ehee, ondi li nawa. Ove wa uhala po, meme?'],
            ['A', 'Heeno, tate.'],
            ['B', 'Nawa tuu?'],
            ['A', 'Ehee, onawa.'],
            ['B', 'Owa hala shike?'],
            ['A', 'Tate, onda hala okulanda ofewa. Omu naa?'],
            ['B', 'Ehee, omu na. Owa hala ofewa youlikosha ile yokukosha?'],
            ['A', 'Ofewa yokulikosha. Oi na ingapi?'],
            ['B', 'Eedola omulongo.'],
            ['A', 'Ooh, ondilo unene. Hmm... omu na oukuki?'],
            ['B', 'Ehee.'],
            ['A', 'Ove na ingapi?'],
            ['B', 'Oifilinga itano.'],
            ['A', 'Eewa, tate. Pe nge oukuki vavali nobiila imwe.'],
            ['B', 'Eewa.'],
            ['A', 'Oimaliwa yoye oyo, tate.'],
            ['B', 'Eewa, meme.'],
            ['A', 'Eewa, tate, oshi liwete nale...'],
            ['B', 'Oh! Tambulaa oshendja yoye.'],
            ['A', 'Ah, tangi meme. Oshi li nawa.'],
          ],
        },
        {
          type: 'words',
          rows: [
            ['Cuca shop', 'Okamba'],
            ['Store', 'Ofitola'],
            ['Proletarian revolution', 'Elunduluko lovanailonga'],
            ['Right-wing reactionary', 'Omukalunduluka wolulyo'],
            ['Money', 'Oimaliwa'],
            ['Change', 'Oshendja'],
            ['Expensive', 'Ondilo'],
            ['Cheap', 'Ombilixa'],
            ['Coins', 'Oimaliwa ikukutu'],
            ['Bills', 'Oimaliwa yomafo'],
            ['Enough! (interjection)', 'Opuwo!'],
            ['To be enough (verb)', 'Wana'],
            ['Receipt', 'Okasilepa'],
            ['Price', 'Odado / Opulaisa'],
            ['Customer', 'Okasitoma'],
            ['Dollar', 'Odola'],
            ['Rand', 'Olanda'],
            ['10c coin / coins', 'Oshifilinga / Oifilinga'],
            ['Buy', 'Landa (Lande)'],
            ['Sell', 'Landifa'],
            ['Give', 'Pa (Pe)'],
            ['Pay', 'Futa (Futu)'],
            ['How much?', 'Ingapi?'],
            ['It is too expensive.', 'Ondilo unene'],
            ['I only have ...', 'Ondi na ... ashike'],
            ['Don’t cheat me.', 'Ino nyokoma nge.'],
            ['I don’t have enough money.', 'Kandi na oimaliwa ya wana.'],
          ],
        },
        {
          type: 'tip',
          title: 'Quick Tip',
          blocks: [
            {
              type: 'text',
              text: 'To ask how much something costs, you ask how much it has. Thus, “How much is the soap?” is _Ofewa oi na ingapi?_ See chapter seven for more information on stative subject concords.',
            },
            {
              type: 'text',
              text: 'People will also understand you if you just name the item and say, “_Ingapi?_”',
            },
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 1',
          instruction:
            'Answer the following questions about the dialogue in complete sentences, in the language of the question.',
          items: [
            'Okwa landa shike kofitola?',
            'Ofewa oi na ingapi?',
            'Did the customer want body soap or laundry detergent?',
            'Oukuki ove na ingapi?',
            'Okasitoma okwa futa eelanda hetatu. Obiila oi na ingapi?',
            'Okasitoma okwa landa eeshi?',
            'Okasitoma okwa futa noshiimaliwa shomilongo mbali. Oku na oshendja ingapi?',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 2',
          instruction: '',
          items: [
            'Ou na eedola omilongo nhano. Oto futu eedola omilongo nhatu na hamano. Paife, ou na ingapi?',
            'Ohandi lande oshikombo shoye. Ohandi ku pe eedola omafele atatu nomilongo hamano. Ou na ingapi?',
          ],
        },
        {
          type: 'culture',
          items: [
            '_Paife_ means “now”. However, _paife_ in Namibia is far from the American version of _paife_, as you may have already noticed. Experimental observations have shown that the American sense of _paife_ is certainly not universal, as West Africa Internal Time (also known as WAIT) also prevails here in Namibia. _Paife_ can mean anything from “in five minutes” to “sometime today”.',
            'You can string together many _paifes_, with the increased number of _paifes_ meaning closer to the American sense of now. For example, _paife paife_ is less immediate than _paife paife paife paife_.',
            '_Paife_ is used in all Oshiwambo dialects, but Oshindonga has a fun word for “now” as well – _ngashingeyi_. Similar to the stringing together of _paifes_, this word can also be used multiple times to indicate a time closer to the present. _Ngashingeyi_ is much less urgent then _ngashingeyingeyingeyingeyi_.',
            'You may also hear the Oshindonga word _mbala_, which indicates that something will happen in the near near future. _Mbala_ is also strengthened by repetition.',
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Onghulungubu hai pwa makiya.',
          english:
            'An old briar fence always has thorns (even if you try to remove it).',
          meaning: 'Old people always have wise things to say.',
        },
      ],
    },
    {
      slug: 'counting',
      title: 'Counting',
      subtitle: 'Table of numbers that agree with what you count',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'Just as the possessive pronouns depend on noun classes, so do the numbers. When we count objects in Oshikwanyama, we must pay attention to what object is being counted. Again, this depends on the prefix of the noun:',
        },
        {
          type: 'table',
          head: ['Noun prefix', 'Numerical prefix'],
          drill: { labels: 1 },
          rows: [
            ['omu-', 'u-'],
            ['ova-', 'va-'],
            ['omu- (not people)', 'u-'],
            ['omi-', 'use normal numbers (or i-)'],
            ['e-', 'li-'],
            ['oma-', 'a-'],
            ['oshi-', 'sh-'],
            ['oi-', 'i-'],
            ['olu-', 'li- / lu-'],
            ['oka-', 'ka-'],
            ['ou- (plural)', 'va-'],
            ['ou- (singular)', 'u-'],
            ['oku-', 'ku-'],
            ['o- (group 5 singular)', 'use normal numbers'],
            ['ee- (group 5 plural)', 'use normal numbers'],
          ],
        },
        {
          type: 'text',
          text: 'Match the appropriate prefix with the suffix of the number you want to form the numerical concord of a noun:',
        },
        {
          type: 'table',
          head: ['Number', 'Numerical suffix'],
          rows: [
            ['Imwe', '-mwe'],
            ['Mbali', '-vali'],
            ['Nhatu', '-tatu'],
            ['Nhee', '-ne'],
            ['Nhano', '-tano'],
            ['Hamano', '-hamano'],
            ['Heyali', '-heyali'],
            ['Hetatu', '-hetatu'],
            ['Omuwoi', 'Omuwoi (no prefix needed)'],
            ['Omulongo', 'Omulongo (no prefix needed)'],
          ],
        },
        { type: 'text', text: 'So, if you are a farmer counting animals:' },
        {
          type: 'examples',
          rows: [
            ['One goat', 'Oshikombo shi+mwe → Oshikombo shimwe'],
            ['Two goats', 'Oikombo i+vali → Oikombo ivali'],
            ['Three goats', 'Oikombo i+tatu → Oikombo itatu'],
            ['Nine goats', 'Oikombo omuwoi (omuwoi needs no prefix)'],
            ['One cow', 'Ongobe imwe (group 5 uses regular numbers)'],
            ['Two cows', 'Eengobe mbali (group 5 uses regular numbers)'],
            ['One frog', 'Efuma li+mwe → Efuma limwe'],
            ['Two frogs', 'Omafuma a+vali → Omafuma avali'],
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 3',
          instruction:
            'Write a passage describing a family you know in Oshikwanyama. If you are not living on a homestead, ask a friend to take you to theirs. Describe family members, number of houses, and the animals that are kept by your family.',
        },
        {
          type: 'practice',
          title: 'Exercise 4',
          instruction:
            'Translate the following English phrases into Oshikwanyama.',
          items: [
            'I want to buy four loaves of bread.',
            'We need to buy three beers.',
            'He wants to buy fifteen frogs.',
            'They have five chickens to sell.',
            'I need to buy one bar of soap and four candles.',
          ],
        },
        {
          type: 'tip',
          title: 'Quick Tip',
          blocks: [
            {
              type: 'text',
              text: 'We already know how to ask “how much” for money: _oimaliwa ingapi_. To ask “how much” or “how many” for other things, use _-ngapi_ with the counting prefix: _ovamwameme vangapi_, _eengobe ngapi_.',
            },
            {
              type: 'text',
              text: 'To ask “which”, put the counting prefix before _-lipi_.',
            },
            {
              type: 'text',
              text: '_Takamifa! Ngeenge owa eenyofi, oto ka xuxwila pombete yoye._',
            },
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Okuna eenyala dile.',
          english: 'He has long fingers.',
          meaning: 'He is a thief.',
        },
      ],
    },
    {
      slug: 'some-each-all',
      title: 'Some / Each / All',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'Now we know how to talk about specific quantities of things. It is also practical to be able to refer to “some”, “each”, or “all” of something.',
        },
        {
          type: 'text',
          text: '“Some” is formed with the singular suffix _-mwe_ and the plural counting prefix:',
        },
        {
          type: 'examples',
          rows: [['Some frogs', 'Omafuma a+mwe → Omafuma amwe']],
        },
        {
          type: 'text',
          text: 'Nouns with the prefixes _omi-_ and _-ee_, which you count using normal numbers, are exceptions. They use the prefix _di-_:',
        },
        {
          type: 'examples',
          rows: [['Some cattle', 'Eengobe di+mwe → Eengobe dimwe']],
        },
        {
          type: 'text',
          text: 'To say “each” or “every”, simply put the word _keshe_ in front of the singular noun. To say “each one” of a specific thing, use _keshe_ with the word for one of that thing:',
        },
        {
          type: 'examples',
          rows: [
            ['Each person', 'Keshe omunhu → Keshe umwe'],
            ['Every day', 'Keshe efiku → Keshe limwe'],
          ],
        },
        {
          type: 'text',
          text: 'To talk about “all” of something, insert the counting prefix betwen _a-_ and _-she_. An _a_ in the counting prefix changes to an _e_.',
        },
        {
          type: 'examples',
          rows: [
            ['All the frogs', 'Omafuma a + (a→e) + she → Omafuma aeshe'],
            ['All the cows', 'Eengobe a + di + she → Oongombe adishe'],
          ],
        },
        {
          type: 'tip',
          title: 'Quick Tip',
          blocks: [
            {
              type: 'list',
              items: [
                '“All of us” is _atushe_; “all of them” is _aveshe_; “all of you” is _amushe_.',
                'For “everything”, just use _aishe_ (_oinima aishe_).',
                'For information on “many” and “few”, refer to Grammar Corner: Adjectives.',
              ],
            },
          ],
        },
      ],
    },
  ],
};
