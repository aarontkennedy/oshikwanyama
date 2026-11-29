import type { Chapter } from './types';

export const ch09: Chapter = {
  id: '9',
  title: 'Omafiku nomafimbo',
  english: 'Days and times',
  page: 53,
  parts: [
    {
      slug: 'days-times',
      title: 'Days, months and time',
      blocks: [
        {
          type: 'words',
          title: 'Days',
          rows: [
            ['Monday', 'Omaandaxa'],
            ['Tuesday', 'Etivali'],
            ['Wednesday', 'Etitatu'],
            ['Thursday', 'Etine'],
            ['Friday', 'Etitano'],
            ['Saturday', 'Olomakaya'],
            ['Sunday', 'Os(h)oondaxa'],
          ],
        },
        {
          type: 'words',
          title: 'Months',
          rows: [
            ['January', 'Januali'],
            ['February', 'Febululali'],
            ['March', 'Maalitsa'],
            ['April', 'Apilili'],
            ['May', 'Mei'],
            ['June', 'Juni'],
            ['July', 'Juli'],
            ['August', 'Aguste'],
            ['September', 'Septemba'],
            ['October', 'Kotoba'],
            ['November', 'Novomba'],
            ['December', 'Desemba'],
          ],
        },
        {
          type: 'words',
          title: 'Time',
          rows: [
            ['Day', 'Efiku'],
            ['Week', 'Oshivike'],
            ['Weekend', 'Owikenda'],
            ['Month', 'Omwedi'],
            ['Year', 'Odula'],
            ['Time', 'Efimbo'],
            ['Minute / Minutes', 'Omunute / Ominute'],
            ['Hour', 'Otundi'],
            ['Clock', 'Ovili'],
            ['Watch', 'Ovili'],
            ['Meet', 'Shakena (Shakene)'],
            ['Meeting', 'Oshihongi / Oshongalele'],
            ['Holiday / Vacation', 'Efudo'],
            ['Workshop', 'Oshihongiilonga / Owekshopa'],
            ['What day is it?', 'Nena etingapi?'],
            ['What time is it?', '(Ovili) ongapi?'],
            ['When (what day)?', 'Naini?'],
            ['At what time (of day)?', 'Efimbo peni?'],
            ['At what time (hour)?', 'Pongapi?'],
            ['At what sun position?', 'Etango peni?'],
            ['What is the date?', 'Omafiku angapi?'],
          ],
        },
        {
          type: 'proverb',
          oshikwanyama: 'Omunwe umwe ihau litombola na.',
          english: 'One finger cannot catch a louse.',
          meaning: 'Sometimes you need help.',
        },
      ],
    },
    {
      slug: 'days-of-the-week',
      title: 'Days of the Week',
      subtitle: 'This Friday, last Tuesday, next week',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'In Oshikwanyama, the words to describe a particular day of the week – this Friday, last Tuesday, next week – are, as you might have guessed, dependent on noun classes. To say “last week”, you say “the week that went by”: _oshivike sha dja ko_. In this example, _sha_ is the past subject concord for _oshi-_ words, without the _o-_.',
        },
        {
          type: 'text',
          text: 'To say “next week”, you say “the week that is coming”: _oshivike tashi (u)ya_. Like the last example, _tashi_ is just the present subject concord without the _o-_. To say “This week”, you say, well, “this week”: _oshivike eshi_. _Eshi_ is the “this” word for the _oshi-_ class of nouns.',
        },
        {
          type: 'text',
          text: 'Because you might not have everything in your head quite yet, we’ve collected all of this information in the following table. None of this information is new; it has only been gathered here for convenience.',
        },
        {
          type: 'table',
          head: [
            'Word',
            'Noun Class',
            'Pres. Subj. Conc.',
            'Past Subj. Conc.',
            '“This”',
          ],
          rows: [
            ['Omaandaxa', 'Oma-', 'otaa', '(okw)a', 'aa'],
            ['Etivali', 'E-', 'otali', 'ola', 'eli'],
            ['Etitatu', 'E-', 'otali', 'ola', 'eli'],
            ['Etine', 'E-', 'otali', 'ola', 'eli'],
            ['Etitano', 'E-', 'otali', 'ola', 'eli'],
            ['Olomakaya', 'Olu-', 'otalu / otali', 'olwa / ola', 'eli'],
            ['Osoondaxa', 'Oshi-', 'otashi', 'osha', 'eshi'],
            ['Oshivike', 'Oshi-', 'otashi', 'osha', 'eshi'],
            ['Omwedi*', 'Omu-', 'otau', 'owa', 'ou'],
          ],
          notes: [
            '* Even though the prefix of _omwedi_ is _omu-_, its plural is _eemwedi_.',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 1',
          instruction: 'Translate the following statements into Oshikwanyama:',
          items: [
            'Next Sunday we will go to Oshakati.',
            'Last Thursday Natanael went to the hospital.',
            'This Friday I will go to town to buy food and see friends.',
            'They will go to Etosha next week.',
            'We went to Windhoek last Saturday.',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 2',
          instruction:
            'Translate the following statements from Oshikwanyama to English:',
          items: [
            'Oshivike sha dja ko, onda li handi vele medimo.',
            'Ondi na edalo omwedi tau uya.',
            'Etine tali uya, ohandi i kodolopa.',
            'Molomakaya la dja ko, omumati wange okwa dana etanga.',
            'Itandi i kongeleka mosoondaxa eshi.',
          ],
        },
      ],
    },
    {
      slug: 'telling-time',
      title: 'Telling Time',
      grammar: true,
      blocks: [
        {
          type: 'text',
          text: 'In chapter six, we learned how to count in Oshikwanyama. To tell time, we just need to add some phrases like “thirty minutes past”.',
        },
        {
          type: 'text',
          text: 'To tell the hour, just say the number with an _o-_ in front of it, e.g. _Ombali_ means “It’s two o’clock”.',
        },
        {
          type: 'text',
          text: 'The easiest way to tell time with minutes is to state the hour first, followed by “past”, then the minutes. 8:30 is _hetatu ya pita omilongo nhatu_, and 6:15 is said _hamano ya pita omulongo nanhano_. Here, _ya pita_ means “past”.',
        },
        {
          type: 'text',
          text: 'Oshikwanyama always adds a bit of spice to keep things interesting, of course. To say “past” for the hours nine to twelve, it is no longer _ya pita_ but _wa pita_. So 9:20 becomes _omuwoi wa pita omilongo mbali_, and 12:45 is _omulongo nambali wa pita omilongo nhee nanhano_. This is because the numbers nine through twelve all start with _omu-_, and the subject agrees with the verb by using the correct subject concord.',
        },
        {
          type: 'text',
          text: 'A second way to tell time is to say 8:30 as “half till nine”, _etata lomuwoi_. Broken into pieces, this is _etata lo-omugoyi_, but the first _o_ is elided. Likewise, 10:30 is said _etata lomulongo na imwe_.',
        },
        {
          type: 'text',
          text: 'The same things happens with other times: 1:30 becomes _etata lombali_ (_etata lo-mbali_) and 5:30 is said as _etata lohamano_.',
        },
        {
          type: 'examples',
          rows: [
            ['2:00', 'Ombali'],
            ['8:30', 'Hetatu ya pita omilongo nhatu / Etata lomuwoi'],
            ['6:15', 'Hamano ya pita omulongo nanhano'],
            ['9:20', 'Omuwoi wa pita omilongo mbali'],
            ['12:45', 'Omulongo nambali wa pita omilongo nhee nanhano'],
            ['10:30', 'Etata lomulongo na imwe'],
            ['1:30', 'Etata lombali'],
            ['5:30', 'Etata lohamano'],
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 3',
          instruction:
            'Look at Jane’s program for the day below, and say what she did during the day and what time she did those activities, in Oshikwanyama.',
          items: [
            '5:30 – woke up',
            '5:45 – bathed',
            '6:30 – ate breakfast with her family',
            '7:15 – walked to school',
            '13:00 – ate lunch',
            '16:00 – went to the cuca shop to have a beer with her friend Simon',
            '20:30 – ate dinner with her family – they ate oshifima and goat meat',
            '21:30 – went to bed',
          ],
        },
        {
          type: 'practice',
          title: 'Exercise 4',
          instruction:
            'Create a program about your typical day, starting with the time you wake up until the time that you go to bed, in Oshikwanyama.',
        },
        {
          type: 'proverb',
          oshikwanyama: 'Kaxuxwena, hadela nyoko. Nyoko onale e ku hadele.',
          english:
            'Young chick, scratch for your mother. Your mother has already scratched for you.',
          meaning: 'Help your parents; they helped you as a baby.',
        },
        {
          type: 'practice',
          title: 'Exercise 5',
          instruction:
            'Below is the diary of Meme Hileni for the month of December. Translate her agenda into Oshikwanyama. Include what she is going to do, stating the days, and the time she will do those activities. Read it out loud, to practice telling time.',
          items: [
            'Friday 07, 14h00: Lunch with Tate Max',
            'Saturday 08, 10h00: Wedding of Tate Andreas',
            'Wednesday 12, 16h00: Go to Peace Corps office',
            'Friday 14: Workshop on HIV/AIDS',
            'Sunday 16, 11h30: Go to Etosha with learners.',
          ],
        },
      ],
    },
    {
      slug: 'holidays',
      title: 'Holidays',
      blocks: [
        {
          type: 'culture',
          items: [
            'There are various national holidays in Namibia. They are listed below in a table, along with the Oshikwanyama translation of the holiday. Below the table are some common holiday phrases.',
          ],
        },
        {
          type: 'table',
          head: ['Date', 'Holiday', 'Oshikwanyama'],
          rows: [
            ['1 January', 'New Year’s', 'Efiku lotete lodula'],
            ['21 March', 'Independence Day', 'Efiku lomanguluko'],
            ['', 'Easter', 'Opaasa'],
            ['1 May', 'Worker’s Day', 'Efiko lovanailonga'],
            ['4 May', 'Cassinga Day', 'Efiku laKassinga'],
            ['', 'Ascension Day', 'Efiku lelondo'],
            ['25 May', 'Africa Day', 'Efiku laAfrika'],
            ['26 August', 'Hero’s Day', 'Efiku lomapendafule'],
            [
              '28 September',
              'Namibia Children’s Day',
              'Efiku lokanona okaNamibia',
            ],
            ['10 December', 'Human Rights Day', 'Efiku loufembawomunhu'],
            ['25 December', 'Christmas', 'Okrismesa'],
            ['26 December', 'Family Day', 'Efiku lovaneumbo'],
          ],
        },
        {
          type: 'words',
          rows: [
            ['Merry Christmas', 'Okrismesa ya yambekwa'],
            ['Did you celebrate the new year?', 'Owa dana odula ipe?'],
            ['Did you arrive well (in the new year)?', 'Owa fika mo nawa?'],
            ['Did you have a nice holiday / vacation?', 'Owa fuda po nawa?'],
          ],
        },
      ],
    },
  ],
};
