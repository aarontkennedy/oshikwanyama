import type { Chapter } from './types';

export const ch10: Chapter = {
  id: '10',
  title: 'Ohema iwa',
  english: 'A nice shirt: clothes and colors',
  page: 59,
  parts: [
    {
      slug: 'clothes',
      title: 'Clothes and laundry',
      blocks: [
        {
          type: 'words',
          rows: [
            ['Clothes', 'Oikutu'],
            ['T-shirt', 'Okambidja'],
            ['Shirt', 'Ohema'],
            ['Blouse', 'Ohema / Okabuluse'],
            ['Trousers', 'Ombulukweva'],
            ['Jersey / Sweater', 'Ombidja'],
            ['Dress', 'Ohema (yoomeme) / Oshikutu'],
            ['Skirt', 'Oufulukweva'],
            ['Jacket', 'Ondjafa / Ombaikifa'],
            ['Shoes', 'Eenghaku / Omalukaku'],
            ['Flip-flops', 'Eetapa'],
            ['Socks', 'Oikafino'],
            ['Hat', 'Embale'],
            ['Belt', 'Omuya'],
            ['Slip', 'Okadjalifo'],
            ['Glasses', 'Omakende okomesho'],
            ['Tie', 'Otae'],
            ['Watch', 'Ovili'],
            ['Bra', 'Okamanga'],
            ['Underwear', 'Okapendi / Okadolombuluku'],
          ],
        },
        {
          type: 'words',
          rows: [
            ['Laundry', 'Oikutu yakaka / Oikoshomwa'],
            ['Clean', 'Yela'],
            ['Dirty', 'Kaka'],
            ['Bucket', 'Oshiyemele / Evela'],
            ['Soap', 'Ofewa'],
            ['Clothesline', 'Ongodi yoikutu'],
            ['Clothespins', 'Oukalamala'],
            ['Iron (noun)', 'Oshikangule'],
            ['Basin', 'Oshiyaxa / Ombaali'],
            ['Wash (clothes or dishes)', 'Kosha (Kosho)'],
            ['Wash (your body)', 'Likosho (Likosho)'],
            ['Iron (verb)', 'Kangula'],
            ['Where can I hang my clothes?', 'Openi hai tulike oikutu yange?'],
            ['You look nice.', 'Oto monika nawa.'],
            ['I was born like that.', 'Osho nda lwa.'],
          ],
        },
        {
          type: 'tip',
          title: 'Quick Tip',
          blocks: [
            {
              type: 'text',
              text: 'For Americans: “Pants” means “underwear” in Namibian English. Say “trousers” to refer to the things you wear on your legs.',
            },
          ],
        },
        {
          type: 'words',
          title: 'Colors',
          rows: [
            ['Red', '-tilyana'],
            ['Orange', '-tilyanaoushunga'],
            ['Yellow', '-shunga'],
            ['Green', '-ziza'],
            ['Blue', '-mbulau'],
            ['Purple', '-tilyanembulau'],
            ['Black', '-laula'],
            ['White', '-toka'],
            ['Brown', '-mbudu'],
            ['What color is your shirt?', 'Ohema yoye oi li ngahelipi?'],
          ],
        },
      ],
    },
    {
      slug: 'adjectives',
      title: 'Adjectives',
      subtitle: 'Good, bad, small, hot, with the adjective prefix table',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'Some common adjectives, other than the colors, include the following:',
        },
        {
          type: 'words',
          rows: [
            ['Good / Nice', '-wa'],
            ['Bad', '-i'],
            ['Stupid', '-lai'],
            ['Really nice', '-walela'],
            ['Clever', '-ndunge'],
            ['Small', '-shona'],
            ['Hot', '-pyu'],
            ['Cold', '-talala'],
            ['Few', '-shona'],
            ['Sweet / Delicious', '-nyenye'],
            ['Sour', '-lula'],
            ['Easy / Light', '-pu'],
            ['Difficult / Heavy', '-ndjuu'],
            ['Short', '-hupi'],
            ['Long', '-le'],
          ],
          notes: [
            '“Big” is usually expressed with the past tense of the verb _kula_ (to grow). Thus, “big goat” is _oshikombo sha kula_.',
            '“Many goats” is said _oikombo ihai pu_ (goats that don’t finish). For other nouns, you will need to choose the right subject concord.',
          ],
        },
        {
          type: 'text',
          text: 'To tell the truth, Oshikwanyama lacks adjectives. Because states of being can be expressed with verbs, adjectives are less necessary in daily usage. However, you will still hear them.',
        },
        {
          type: 'text',
          text: 'Once again, adjectives have their own set of concords that must agree with noun prefixes. Fortunately, they are nearly identical to the counting prefixes. Here is a table. Prefixes that differ from counting prefixes are marked with *.',
        },
        {
          type: 'table',
          head: ['Noun prefix', 'Adjective prefix'],
          drill: { labels: 1 },
          rows: [
            ['omu-', 'mu-*'],
            ['ova-', 'va-'],
            ['omu- (not people)', 'mu-*'],
            ['omi-', 'di-*'],
            ['e-', 'li-'],
            ['oma-', 'ma-*'],
            ['oshi-', 'sh-'],
            ['oi-', 'i-'],
            ['olu-', 'li- / lu-'],
            ['oka-', 'ka-'],
            ['ou- (plural)', 'va-'],
            ['ou- (singular)', 'u-'],
            ['oku-', 'ku-'],
            ['o- (group 5 singular)', 'i-*'],
            ['ee- (group 5 plural)', 'di-*'],
          ],
        },
        { type: 'text', text: 'So:' },
        {
          type: 'examples',
          rows: [
            ['red t-shirt', 'okambinja katiliyana'],
            ['blue t-shirt', 'okambinja kambulau'],
            ['black pants (trousers)', 'ombulukweva ilaula'],
            ['stupid goat', 'oshikombo shilai'],
            ['hot water', 'omeva mapyu'],
            ['good food', 'oikulya iwa'],
          ],
        },
      ],
    },
    {
      slug: 'more-adjectives',
      title: 'More Adjectives',
      subtitle: 'Joining two nouns: a meme dress, a bedroom',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'Note that all the previous adjectives are abstract – for example, only blue things exist in the world, not blue itself. Concrete adjectives, those that relate a noun to something else that exists in the world, are formed a bit differently.',
        },
        {
          type: 'examples',
          rows: [
            ['meme dress', 'ohema yoomeme'],
            ['bedroom (sleep room)', 'ondunda yokunangala'],
          ],
        },
        {
          type: 'text',
          text: 'The dress is for _oomeme_, so we use the possessive prefix to link the two nouns together.',
        },
        {
          type: 'practice',
          title: 'Exercise 2',
          instruction:
            'Translate the following phrases from English into Oshikwanyama.',
          items: [
            'nice red shirt',
            'school books',
            'stupid goats',
            'blue trousers',
            'difficult exam',
            'cold water',
          ],
        },
      ],
    },
    {
      slug: 'comparisons',
      title: 'Comparisons',
      subtitle: 'Happier, happiest, and looking like',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'Just as Oshikwanyama tends to use verbs where English would have adjectives (e.g. “happy”), it uses verbs to express comparative (e.g. “happier”) and superlative (e.g. “happiest”) forms.',
        },
        {
          type: 'text',
          text: 'Both the comparative and the superlative form use the verb _dule_ (surpass, exceed). To use the comparative form, combine [stative concord] + _dule_ with whatever attribute you want to compare, e.g.',
        },
        {
          type: 'examples',
          rows: [
            ['I am happier than Rebecca.', 'Onda hafa ndi dule Rebecca.'],
            [
              'You pound mahangu better than I do.',
              'Oho tu omahangu u dule nge.',
            ],
            [
              'Beef is tastier than goat meat.',
              'Ombelela yongobe oiwa i dule yoshikombo.',
            ],
            [
              'He is stronger than you. (“He surpasses you in strength.”)',
              'Oku ku dule eenghono.',
            ],
          ],
        },
        {
          type: 'text',
          text: 'The superlative form is similar to the comparative. Just add the word for “all”.',
        },
        {
          type: 'examples',
          rows: [
            [
              'I am the happiest person. (“I am happier than all.”)',
              'Onda hafa ndi dule aveshe.',
            ],
            [
              'Beef is the best meat.',
              'Ombelela ongobe oi dule ombelela aishe.',
            ],
          ],
        },
        {
          type: 'text',
          text: 'Another useful verb for comaparing things is _fa_ (look like, be like, seem like). It is used in the same way as the “feeling” verbs (see Grammar Corner: Feelings).',
        },
        {
          type: 'examples',
          rows: [
            ['You look like your mother.', 'Owa fa nyoko.'],
            ['You all seem angry.', 'Omwa fa mwa handuka.'],
            ['She runs like a cheetah.', 'Oha tondoka a fa etotono.'],
          ],
        },
        {
          type: 'text',
          text: 'Note the need for the subordinate subject concords in many of the above examples.',
        },
        {
          type: 'practice',
          title: 'Exercise 3',
          instruction: 'Lombwele nge, oto djala shike nena?',
        },
      ],
    },
  ],
};
