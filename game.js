const caseFiles = [
  {
    id: 'blackwood',
    number: 'CASE 01',
    title: 'The Blackwood Manor',
    kicker: 'THE DISAPPEARING DIARY',
    description: 'A private journal vanished from a locked study on a stormy night. One key. Three stories.',
    scene: 'blackwood',
    sceneDescription: 'A moonlit Gothic manor behind crooked iron gates and fog.',
    difficulty: 1,
    minutes: '15–20 MIN',
    briefing: 'At Blackwood Manor, a leather-bound journal disappeared from the locked study between 8:30 and 9:00 p.m. The window was latched from the inside and the door shows no sign of damage. Three people were still in the house. The journal was valuable to its owner, but not worth a fortune.',
    suspects: [
      { id: 'beatrice', name: 'Beatrice Vale', role: 'HOUSE STEWARD', mark: 'B', description: 'Managed the household and kept the study key ledger. Says she filed all the keys at 8:30.' },
      { id: 'thomas', name: 'Thomas Reed', role: 'GROUNDSKEEPER', mark: 'T', description: 'Was checking the greenhouse before leaving for the night. Says he was off the grounds by 8:30.' },
      { id: 'clara', name: 'Clara Wren', role: 'THE OWNER’S NIECE', mark: 'C', description: 'Was visiting for tea and waiting in the drawing room. Says she never went upstairs.' }
    ],
    evidence: [
      { title: 'The study window', summary: 'The storm left no trace at the latch.', detail: 'Rain streaks on the outside of the study window are unbroken. The latch is still fastened from the inside, and its dust is undisturbed. Whoever took the journal did not use the window.', mark: '01' },
      { title: 'The key ledger', summary: 'One entry breaks the steward’s timeline.', detail: 'The study key log shows Beatrice checking out the study key at <strong>8:48 p.m.</strong> She told the owner she had returned every key at 8:30. No one else signed out the key that evening.', mark: '02' },
      { title: 'The wax seal', summary: 'A fresh fleck clung to the key ring.', detail: 'A spot of red sealing wax was caught in the key ring’s teeth. It matches the distinctive wax used to close Beatrice’s household supply ledger. The other keys carry no wax.', mark: '03' },
      { title: 'The owner’s note', summary: 'The journal was left in its locked drawer.', detail: 'The owner confirms the journal was in a locked study drawer at 8:20. Only the study key opens the room. When the journal went missing, the drawer was open but undamaged.', mark: '04' }
    ],
    answer: 'beatrice',
    hints: [
      'Cross-check what each person said against the written timeline. Which account has a time that cannot be true?',
      'The window is a distraction. The key ledger records who actually entered the study.',
      'One person checked out the study key after claiming it had already been put away. Look at the wax on that key ring, too.'
    ],
    solutionTitle: 'Beatrice took the journal.',
    solution: 'Beatrice said she had filed the keys at 8:30, but the ledger records her taking the study key at 8:48. The undamaged door and latched window rule out an outside entry, and the fresh wax on the key ring ties it to her household supplies. Her own records contradict her story.',
    lesson: 'Compare statements against independent records. A small contradiction in a timeline can be more reliable than a confident alibi.'
  },
  {
    id: 'masterpiece',
    number: 'CASE 02',
    title: 'The Stolen Masterpiece',
    kicker: 'VANISHED FROM THE GALLERY',
    description: 'A priceless painting vanished from a museum overnight. The exit log says it was never there.',
    scene: 'masterpiece',
    sceneDescription: 'A velvet-rope museum gallery with an empty gold frame under a spotlight.',
    difficulty: 2,
    minutes: '20–30 MIN',
    briefing: 'A painting vanished from the city museum between closing and the morning inventory. Its frame was left behind, no alarm sounded, and the freight exit log lists only a crate of empty frames. Three people had reason to be in the west gallery after closing.',
    suspects: [
      { id: 'mira', name: 'Mira Chen', role: 'REGISTRAR', mark: 'M', description: 'Prepared the museum’s outgoing loan forms. Says she left before the gallery was locked.' },
      { id: 'owen', name: 'Owen Price', role: 'NIGHT GUARD', mark: 'O', description: 'Patrolled the west gallery. Says the security system stayed armed all night.' },
      { id: 'celeste', name: 'Celeste Ward', role: 'RESTORER', mark: 'C', description: 'Worked on nearby frames and used a supply crate to take tools home.' }
    ],
    evidence: [
      { title: 'The alarm report', summary: 'No alarm was switched off.', detail: 'The gallery sensor stayed armed from closing until staff arrived. There is no record of the doors or windows being opened after hours.', mark: '01' },
      { title: 'The freight manifest', summary: 'One crate had a false label.', detail: 'A crate labeled “empty frames” left the freight exit at <strong>11:10 p.m.</strong> It was signed out under Mira’s registrar code. The museum’s old frames are normally stored in a different building.', mark: '02' },
      { title: 'Packing material', summary: 'The crate was sized for a canvas.', detail: 'The inner lining of the crate holds a fresh imprint the exact size of the missing painting. The foam was cut cleanly with the museum’s packing knife, which is kept in the registrar’s office.', mark: '03' },
      { title: 'The duty roster', summary: 'The registrar was still on site.', detail: 'Mira’s badge opened the freight corridor at 11:14 p.m., four minutes after the crate was logged out. Owen’s patrol record stayed in the gallery, while Celeste’s checkout was at 9:05 p.m.', mark: '04' }
    ],
    answer: 'mira',
    hints: [
      'With the alarm still armed, think about how the painting could have left without anyone entering the gallery.',
      'The “empty frames” crate left after closing. Find out who had authority to label and release it.',
      'The freight manifest and the badge log point to the same person.'
    ],
    solutionTitle: 'Mira smuggled it out in the crate.',
    solution: 'Mira used her registrar code to label a crate as empty frames, then her badge opened the freight corridor minutes later. The crate’s inner imprint matches the missing canvas. The painting left through an authorized-looking shipment, so the alarm never needed to be disabled.',
    lesson: 'An official process can be used as cover. Check who created a record and whether another clue independently confirms it.'
  },
  {
    id: 'millers',
    number: 'CASE 03',
    title: 'The Last Night at Miller’s',
    kicker: 'THE MISSING LEDGER',
    description: 'A private club ledger disappeared after closing. The last person to leave insists the office was empty.',
    scene: 'millers',
    sceneDescription: 'A rain-streaked jazz club stage, empty piano bench, and a single red light.',
    difficulty: 2,
    minutes: '20–30 MIN',
    briefing: 'Miller’s jazz club is closing for good, and the owner’s handwritten ledger has vanished from the locked office. The ledger contains the club’s old booking notes and is more sentimental than valuable. Three people stayed late to help clear the place.',
    suspects: [
      { id: 'ada', name: 'Ada Brooks', role: 'BAR MANAGER', mark: 'A', description: 'Closed the cash drawer and handed in the office key. Says the office was empty.' },
      { id: 'leo', name: 'Leo March', role: 'PIANIST', mark: 'L', description: 'Packed his sheet music after the final set. Says he never went near the office.' },
      { id: 'finch', name: 'Finch Doyle', role: 'NIGHT CLEANER', mark: 'F', description: 'Was asked to sweep the back hall and lock up. Says the office door stayed shut.' }
    ],
    evidence: [
      { title: 'The sign-out sheet', summary: 'The final checkout time was copied over.', detail: 'Ada wrote that she returned the office key at <strong>12:05 a.m.</strong> The ink beneath the final digit is still wet, and the original impression reads 12:35.', mark: '01' },
      { title: 'The music case', summary: 'A corner of paper caught in the latch.', detail: 'A strip torn from the missing ledger was caught in the latch of Leo’s sheet-music case. Its ragged edge fits a torn corner left on the ledger’s last page.', mark: '02' },
      { title: 'The back-hall camera', summary: 'Someone came back after the first checkout.', detail: 'The hallway camera shows Leo leaving at 12:12, returning alone at 12:31, and leaving again at 12:38. He said he left once, before 12:15.', mark: '03' },
      { title: 'The office key', summary: 'The door could only be opened with Ada’s key.', detail: 'The office key was still on Ada’s ring when it was handed to the owner in the morning. The key was copied once for staff emergencies; the copy is kept in the music cabinet, where Leo packed his case.', mark: '04' }
    ],
    answer: 'leo',
    hints: [
      'One person’s story disagrees with a record of who returned after closing.',
      'Look for something that links the missing ledger directly to a suspect’s belongings.',
      'The torn paper and the camera both point to the person who said they only left once.'
    ],
    solutionTitle: 'Leo took the ledger.',
    solution: 'Leo’s case contains a torn strip that fits the ledger, and the camera shows him returning after he claimed to have left. The office key copy was stored in the music cabinet, where he packed his case. The physical clue, timeline, and access all line up.',
    lesson: 'A timeline narrows down opportunity; a physical trace ties a person to the object. The strongest deduction uses both.'
  },
  {
    id: 'ashwood-bell',
    number: 'CASE 04',
    title: 'The Bell at Ashwood House',
    kicker: 'THE MIDNIGHT CHIME',
    description: 'A silver bell vanished from a locked glass cabinet. At midnight, something rang once in the walls.',
    scene: 'ashwood-bell',
    sceneDescription: 'A silver handbell rests in a glass cabinet as a pale shape watches from the attic.',
    difficulty: 2,
    minutes: '20–25 MIN',
    briefing: 'At Ashwood House, the silver handbell disappeared during a brief blackout. The display cabinet was still locked and unbroken. At midnight a single chime echoed through the west hall, though everyone insists they were nowhere near the display.',
    suspects: [
      { id: 'etta', name: 'Etta Crowe', role: 'HOUSEKEEPER', mark: 'E', description: 'Keeps the cabinet keys and mends the household uniforms. Says she stayed by the service stairs all night.' },
      { id: 'tomas', name: 'Tomas Vale', role: 'GROUNDSKEEPER', mark: 'T', description: 'Was bringing in the storm lanterns. Says the west hall was dark and empty.' },
      { id: 'ivy', name: 'Ivy March', role: 'RESTORER', mark: 'I', description: 'Was cleaning the portraits nearby. Says she never touched the cabinet.' }
    ],
    evidence: [
      { title: 'The cabinet lock', summary: 'The glass was untouched; the key left a trace.', detail: 'The display glass has no cracks or fingerprints on the outside. A fresh crescent of brass dust sits beneath the lock, as if a key was turned very recently.', mark: '01' },
      { title: 'The key register', summary: 'One late entry contradicts an alibi.', detail: 'The register shows Etta signing out the cabinet key at <strong>11:42 p.m.</strong> She told the owner she had handed every key back before the lights failed at 11:15.', mark: '02' },
      { title: 'A thread on the hinge', summary: 'Dark green wool caught where the bell sat.', detail: 'A short green wool fiber is snagged on the cabinet hinge. Etta’s uniform cuff has a fresh tear in the exact same dark green weave.', mark: '03' },
      { title: 'The bell in the laundry', summary: 'A repair note explains the midnight chime.', detail: 'The bell was found wrapped in a warm towel in the laundry cupboard. A note in Etta’s hand reads: “Keep the cracked clapper warm until the joinery is set.” A temperature change made the loose clapper ring once at midnight.', mark: '04' }
    ],
    answer: 'etta',
    hints: [
      'A locked cabinet does not mean nobody had its key. Check when the key was actually used.',
      'The snagged green thread matches a person’s clothing, and the bell has been found somewhere warm.',
      'The note explains the midnight sound—and the key register shows who moved the bell.'
    ],
    solutionTitle: 'Etta moved the bell to protect it.',
    solution: 'Etta’s late key entry conflicts with her alibi. The green wool caught on the cabinet matches her torn uniform cuff, and the bell was wrapped in the warm towel beside her repair note. The cracked clapper rang as it warmed; no ghost had to touch it.',
    lesson: 'A frightening sound is still evidence. Find its physical cause, then connect that cause to the timeline.'
  },
  {
    id: 'hollow-creek',
    number: 'CASE 05',
    title: 'The Last Train to Hollow Creek',
    kicker: 'THE VANISHING RED CASE',
    description: 'A passenger’s red suitcase disappeared in a tunnel where the train stopped for eleven minutes.',
    scene: 'hollow-creek',
    sceneDescription: 'A midnight steam train emerges from a foggy mountain tunnel, one carriage lamp glowing red.',
    difficulty: 2,
    minutes: '20–25 MIN',
    briefing: 'The night train to Hollow Creek stopped inside a mountain tunnel for eleven minutes. When it reached the station, a red suitcase was missing from carriage three. No doors opened, no one boarded, and the carriage lock was still fastened.',
    suspects: [
      { id: 'mae', name: 'Mae Bell', role: 'SLEEPING-CAR PORTER', mark: 'M', description: 'Was checking the luggage racks. Says she stayed in carriage three during the stop.' },
      { id: 'vale', name: 'Conductor Vale', role: 'CONDUCTOR', mark: 'V', description: 'Walked the train to check the brakes. Says he never entered a passenger carriage.' },
      { id: 'ada-train', name: 'Ada Finch', role: 'PASSENGER', mark: 'A', description: 'Sat beside the missing case. Says she slept through the whole stop.' }
    ],
    evidence: [
      { title: 'The tunnel stop', summary: 'A leak forced a brief safety inspection.', detail: 'The engineer’s log records a water leak over carriage three. The train stopped at <strong>12:16 a.m.</strong> so the crew could move fragile luggage away from the dripping roof seam.', mark: '01' },
      { title: 'The luggage rack', summary: 'The case was not dragged or forced out.', detail: 'Dust on the rack is undisturbed except for two clean wheel marks. The carriage door seal and window latches were intact when the train arrived.', mark: '02' },
      { title: 'The porter’s trolley', summary: 'A fresh red dye stain marked the wheel.', detail: 'The porter’s trolley has a new red cloth fiber caught in one wheel and a damp streak across its handle. Mae’s written inventory lists one heavy case moved to the baggage van during the stop.', mark: '03' },
      { title: 'The baggage van', summary: 'The “missing” case was kept safe and dry.', detail: 'The red suitcase was found in the baggage van beneath a wool blanket. Its brass tag matches Ada Finch’s ticket. Mae’s inventory says she moved it to protect it from the leak.', mark: '04' }
    ],
    answer: 'mae',
    hints: [
      'The locked train makes an outside thief unlikely. What reason did the crew have to move luggage?',
      'Follow the red fibers and the damp trolley rather than looking for a broken door.',
      'The porter logged moving one heavy case, and the suitcase was found in the baggage van.'
    ],
    solutionTitle: 'Mae moved the case to keep it dry.',
    solution: 'Mae moved the heavy red suitcase during the water-leak stop. The trolley’s red fiber and wet handle tie it to the case, and her inventory records the move. She put it in the baggage van beneath a blanket to protect it; nobody stole it.',
    lesson: 'Before assuming a disappearance is a crime, check the ordinary task that might explain why an item was moved.'
  },
  {
    id: 'room-thirteen',
    number: 'CASE 06',
    title: 'The Knocking Room',
    kicker: 'ROOM THIRTEEN DOES NOT EXIST',
    description: 'Three knocks sound behind a sealed hotel wall every night, though the floor plan has no room there.',
    scene: 'room-thirteen',
    sceneDescription: 'A long empty hotel corridor ends at a bricked-up door marked with a crooked number thirteen.',
    difficulty: 3,
    minutes: '25–30 MIN',
    briefing: 'Guests at the Nocturne Hotel report three knocks from behind a sealed wall at 1:13 a.m. The old floor plan shows a linen closet there, not a room. A brass key tagged “13” turned up on the front desk after the last renovation.',
    suspects: [
      { id: 'marlow', name: 'Marlow Venn', role: 'NIGHT CLERK', mark: 'M', description: 'Keeps the room keys and guest ledger. Says the number 13 key was never used.' },
      { id: 'elsie', name: 'Elsie Pike', role: 'PIPE FITTER', mark: 'E', description: 'Repaired the hotel’s heating pipes. Says the walls are hollow where the old linen closet stood.' },
      { id: 'silas-hotel', name: 'Silas Grey', role: 'LONG-STAY GUEST', mark: 'S', description: 'Occupies room 12 next door. Says he heard the knocks before the repairs began.' }
    ],
    evidence: [
      { title: 'The guest ledger', summary: 'Nobody checked into the impossible room.', detail: 'The guest book has no entry for room 13 in twenty years. The hotel plans label the space behind the wall as a narrow linen closet.', mark: '01' },
      { title: 'The knock pattern', summary: 'Three knocks repeat with the heating cycle.', detail: 'A maintenance recording shows the knocks arriving exactly when the heating pipes expand, every <strong>eighty seconds</strong>. The sound is loudest beside the old radiator in room 12.', mark: '02' },
      { title: 'The fresh plaster', summary: 'The “sealed door” hides a maintenance hatch.', detail: 'The plaster has neat tool marks around a small removable panel. A crescent of fresh copper dust sits below it, the same copper used in the recently repaired pipes.', mark: '03' },
      { title: 'The numbered key', summary: 'The key opens the old pipe-access panel.', detail: 'The brass “13” key fits the maintenance hatch, not a bedroom door. Elsie signed out the key the day the knocking began and returned it after the heating work was finished.', mark: '04' }
    ],
    answer: 'elsie',
    hints: [
      'Ask whether the knocks happen at random or on a schedule.',
      'The hot-water pipes and the hidden panel are in the same part of the hotel.',
      'The numbered key opens a hatch, and one suspect signed it out for pipe work.'
    ],
    solutionTitle: 'Elsie’s repair made the wall knock.',
    solution: 'Elsie used the old room-13 key to open the pipe-access hatch while repairing the heating. As the pipes warm and cool they expand against a loose bracket, producing three knocks every eighty seconds. Room 13 is a maintenance space, not a haunted bedroom.',
    lesson: 'Repeatable timing is a clue. Test whether a strange event follows a machine, schedule, or physical process before reaching for a supernatural answer.'
  },
  {
    id: 'hollowmere',
    number: 'CASE 07',
    title: 'The Lighthouse That Blinked',
    kicker: 'THIRTEEN RED FLASHES',
    description: 'A decommissioned lighthouse sent a strange red signal across the water during a night of thick fog.',
    scene: 'hollowmere',
    sceneDescription: 'A lonely cliffside lighthouse shines through layered sea fog while a small boat waits offshore.',
    difficulty: 3,
    minutes: '25–30 MIN',
    briefing: 'The Hollowmere lighthouse has been dark for years. Last Thursday it flashed red thirteen times through the fog, then went dark. The tower’s power cable is cut, the door was locked, and a ferry changed course just before reaching the rocks.',
    suspects: [
      { id: 'elias', name: 'Elias Rook', role: 'RETIRED LIGHTKEEPER', mark: 'E', description: 'Keeps the tower key. Says he stayed home and never lit the beacon.' },
      { id: 'ada-radio', name: 'Ada Moss', role: 'RADIO OPERATOR', mark: 'A', description: 'Monitored harbor traffic from shore. Says there was no distress call.' },
      { id: 'finn', name: 'Finn Sable', role: 'FERRY DECKHAND', mark: 'F', description: 'Was aboard the ferry that turned away. Says he saw a red signal over the water.' }
    ],
    evidence: [
      { title: 'The tower power line', summary: 'The beacon could not have been switched on.', detail: 'The copper cable leading to the lamp has been severed for three years. There is no soot, fresh oil, or heat damage inside the lantern room.', mark: '01' },
      { title: 'The flash interval', summary: 'Thirteen flashes were timed with a hand signal.', detail: 'A passenger’s watch recorded the red flashes in groups of <strong>three, three, three, and four</strong>. The pauses are uneven, like someone operating a shutter by hand.', mark: '02' },
      { title: 'The cliff path', summary: 'A polished mirror was used near the shore.', detail: 'A brass signaling mirror lay under the cliff path. Salt spray and a clean thumb-shaped mark cover its reflective side; the lighthouse tower door has no fresh footprints nearby.', mark: '03' },
      { title: 'The ferry course note', summary: 'The signal warned of newly exposed rocks.', detail: 'Finn’s deck log records a hidden reef surfacing at low tide. A short red shutter pattern is used locally to warn vessels away from it. Finn signed out a red signal lantern and mirror before his shift.', mark: '04' }
    ],
    answer: 'finn',
    hints: [
      'The lighthouse lamp had no power. The signal may have come from somewhere else.',
      'Look for a portable tool that could throw a red flash toward the sea.',
      'The deckhand signed out both a mirror and a signal lantern—and the ferry avoided the reef.'
    ],
    solutionTitle: 'Finn sent a warning from the cliff path.',
    solution: 'Finn used his portable red lantern and a signaling mirror to warn the ferry about a newly exposed reef. The tower’s power was cut, its lantern room was cold, and the flashes were hand-timed from the shore path. It was a deliberate safety signal mistaken for a ghost light.',
    lesson: 'Check the source of a signal, not only the place it appears to come from. Reflections can make a warning seem supernatural.'
  },
  {
    id: 'briar-orchard',
    number: 'CASE 08',
    title: 'The Orchard at Briar Hill',
    kicker: 'FOOTSTEPS IN THE FROST',
    description: 'Fresh footprints end beneath an old apple tree, but none lead away—and the last harvest basket is gone.',
    scene: 'briar-orchard',
    sceneDescription: 'A frost-covered apple orchard under a blood-red moon, with one tree lit from within.',
    difficulty: 2,
    minutes: '20–25 MIN',
    briefing: 'At Briar Hill, the final basket of winter apples vanished from a locked shed. Frosty footprints crossed the orchard and ended under the oldest tree, but no tracks led away. A lantern glowed beneath its branches at 2:00 a.m.',
    suspects: [
      { id: 'nella', name: 'Nella Thorn', role: 'ORCHARD KEEPER', mark: 'N', description: 'Knows the old trees and shed locks. Says no one should have picked after sunset.' },
      { id: 'peter', name: 'Peter Wren', role: 'MARKET SELLER', mark: 'P', description: 'Bought the first harvest. Says he was already in town before midnight.' },
      { id: 'moth', name: 'Moth Bell', role: 'NIGHT WATCH', mark: 'M', description: 'Walked the outer fence. Says the orchard was empty when the lantern appeared.' }
    ],
    evidence: [
      { title: 'The footprints', summary: 'The trail ends at a hidden cellar door.', detail: 'The footprints stop on a wooden hatch disguised beneath the oldest apple tree. Frost has melted around the hinge; the prints do not continue on the other side.', mark: '01' },
      { title: 'The shed latch', summary: 'The lock was opened with its own key.', detail: 'No tools were used on the shed. A fresh smear of orchard soil sits on the key hook, and Nella’s key ring has the same dark soil in its grooves.', mark: '02' },
      { title: 'The missing basket', summary: 'A wheel track leads under the tree.', detail: 'The basket’s wicker left a mark in the damp soil below the hatch. A narrow cart track links the shed to the hidden cellar, with one crushed apple at the entrance.', mark: '03' },
      { title: 'The keeper’s lantern', summary: 'The late light was a signal, not a ghost.', detail: 'The lantern under the tree bears Nella’s initials. Her note in the harvest book says the cellar stays warmer than the shed and the last apples must be moved before the hard freeze.', mark: '04' }
    ],
    answer: 'nella',
    hints: [
      'The footprints may not need to lead away if there is another way out.',
      'Find what lies under the oldest tree and follow the basket’s wheel mark.',
      'The keeper’s key and lantern are both tied to the hidden cellar.'
    ],
    solutionTitle: 'Nella moved the harvest into the cellar.',
    solution: 'Nella used her shed key to move the basket into the warmer cellar beneath the old tree. The footprints stopped at the concealed hatch, the cart track continued underneath, and the lantern was hers. She was protecting the final apples from frost, not leaving a ghost trail.',
    lesson: 'A trail that ends is an invitation to look below, behind, or inside. The obvious path is not always the only route.'
  },
  {
    id: 'clockwork-wing',
    number: 'CASE 09',
    title: 'The Clock in the West Wing',
    kicker: 'THE THIRTEENTH CHIME',
    description: 'A clock in an empty museum ward chimed thirteen times, though the clock hands have not moved in decades.',
    scene: 'clockwork-wing',
    sceneDescription: 'An enormous antique clock glows in an abandoned hospital corridor at midnight.',
    difficulty: 3,
    minutes: '25–30 MIN',
    briefing: 'The old St. Oran’s hospital is now a museum. On opening night, the clock in the sealed west wing chimed thirteen times at midnight. Its hands have been stuck at 11:47 for decades. No one entered the wing, according to the visitor log.',
    suspects: [
      { id: 'rowan', name: 'Rowan Pike', role: 'ARCHIVE CURATOR', mark: 'R', description: 'Catalogued old ward equipment. Says nothing in the west wing was touched.' },
      { id: 'miles', name: 'Miles Dyer', role: 'NIGHT GUARD', mark: 'M', description: 'Patrolled the sealed corridor. Says the chime came from behind the clock face.' },
      { id: 'vera', name: 'Vera Quill', role: 'CLOCK RESTORER', mark: 'V', description: 'Serviced the museum clocks that afternoon. Says she never opened the west wing clock.' }
    ],
    evidence: [
      { title: 'The clock hands', summary: 'They are still locked at 11:47.', detail: 'The hands are fixed in place with old conservation wax. The bell strike mechanism is disconnected from the clockwork, so the clock could not chime as it once did.', mark: '01' },
      { title: 'The sound recording', summary: 'A short recording played at midnight.', detail: 'The guard’s phone captured a faint click before every chime. The recording is exactly <strong>thirteen seconds</strong> long and starts at midnight, with no mechanical slowing or fading.', mark: '02' },
      { title: 'The brass speaker', summary: 'A tiny modern speaker hid behind the dial.', detail: 'A modern speaker was taped behind the clock face. Its battery is warm and its power lead runs through a gap in the door. A torn strip of blue restoration tape remains on the casing.', mark: '03' },
      { title: 'The workbench tape', summary: 'Only one restorer used that blue tape.', detail: 'Vera’s clock-restoration kit contains a roll of blue tape with a torn edge that matches the speaker’s strip. Her work ticket shows a visit to the west-wing door at 11:52 p.m., though she logged out at 9:00.', mark: '04' }
    ],
    answer: 'vera',
    hints: [
      'If the hands are stuck and the mechanism is disconnected, can the chime be coming from the clock itself?',
      'Look for a modern source behind the old face, then match its mounting material.',
      'The recording is exact, and the blue tape plus the late work ticket point to the restorer.'
    ],
    solutionTitle: 'Vera staged the thirteen chimes.',
    solution: 'Vera hid a battery speaker behind the clock face and played a thirteen-second recording at midnight. The mechanism was disconnected, the recording was unnaturally exact, and her blue tape was left on the speaker. Her late visit put her at the sealed door after she had signed out.',
    lesson: 'A dramatic event can be staged. Test whether its timing and physical traces fit a real mechanism before believing the story around it.'
  }
];

const storageKey = 'casefile-progress-v1';
const unlockedAchievements = [
  { id: 'first-clue', title: 'Eyes Open', detail: 'Examine your first piece of evidence.', mark: '◉', earned: (progress) => Object.values(progress.cases).some((entry) => entry.reviewed.length > 0) },
  { id: 'all-clues', title: 'Nothing Missed', detail: 'Read every clue in an investigation.', mark: '⌕', earned: (progress) => Object.entries(progress.cases).some(([id, entry]) => entry.reviewed.length === caseFiles.find((file) => file.id === id)?.evidence.length) },
  { id: 'first-solve', title: 'Case Closed', detail: 'Solve your first mystery.', mark: '✹', earned: (progress) => Object.values(progress.cases).some((entry) => entry.solved) },
  { id: 'three-solves', title: 'Night Watch', detail: 'Solve all nine investigations.', mark: '♜', earned: (progress) => caseFiles.every((file) => progress.cases[file.id]?.solved) }
];

const caseGrid = document.querySelector('#case-grid');
const savedCases = document.querySelector('#saved-cases');
const achievementGrid = document.querySelector('#achievement-grid');
const activeCount = document.querySelector('#active-count');
const caseCount = document.querySelector('#case-count');
const casePosition = document.querySelector('#case-position');
const homeView = document.querySelector('#view-home');
const caseView = document.querySelector('#case-view');
const toast = document.querySelector('#toast');
const navigation = document.querySelector('#primary-nav');
const menuButton = document.querySelector('.mobile-menu');
const hauntButton = document.querySelector('#haunt-toggle');
const soundButton = document.querySelector('#sound-toggle');
const spectralVeil = document.querySelector('#spectral-veil');
let currentCase = null;
let casePage = 0;
let pageSize = getPageSize();
let toastTimer;
let persistenceFailed = false;
let hauntingEnabled = false;
let apparitionTimer;
let audioContext;
let audioMaster;
let ambientOscillators = [];
let progress = loadProgress();

function emptyProgress() {
  return { cases: {} };
}

function loadProgress() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return emptyProgress();
    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || !parsed.cases || typeof parsed.cases !== 'object') {
      throw new Error('The saved progress has an unexpected format.');
    }
    const clean = emptyProgress();
    for (const file of caseFiles) {
      const entry = parsed.cases[file.id];
      if (!entry || typeof entry !== 'object') continue;
      clean.cases[file.id] = {
        opened: Boolean(entry.opened),
        reviewed: Array.isArray(entry.reviewed) ? entry.reviewed.filter((id) => file.evidence.some((clue) => clue.mark === id)) : [],
        solved: Boolean(entry.solved) && entry.answer === file.answer,
        answer: entry.answer === file.answer ? file.answer : null,
        hintCount: Number.isInteger(entry.hintCount) ? Math.min(Math.max(entry.hintCount, 0), file.hints.length) : 0
      };
    }
    return clean;
  } catch (error) {
    if (error instanceof SyntaxError) {
      showToast('Saved progress could not be read. A fresh case file was started.');
    } else if (error instanceof DOMException) {
      persistenceFailed = true;
      showToast('Browser storage is unavailable. Progress will last only for this visit.');
    } else {
      showToast('Saved progress was incomplete. A fresh case file was started.');
    }
    return emptyProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    persistenceFailed = false;
  } catch {
    if (!persistenceFailed) {
      persistenceFailed = true;
      showToast('Could not save progress in this browser. You can keep playing for this visit.');
    }
  }
  renderCaseCards();
  renderProgressViews();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 4400);
}

function entryFor(id) {
  if (!progress.cases[id]) {
    progress.cases[id] = { opened: false, reviewed: [], solved: false, answer: null, hintCount: 0 };
  }
  return progress.cases[id];
}

function renderCaseCards() {
  const firstCase = casePage * pageSize;
  const visibleCases = caseFiles.slice(firstCase, firstCase + pageSize);
  caseGrid.innerHTML = visibleCases.map((file, index) => {
    const entry = progress.cases[file.id];
    const status = entry?.solved ? 'SOLVED' : entry?.opened ? `${entry.reviewed.length}/${file.evidence.length} CLUES` : `EST. TIME: ${file.minutes}`;
    return `<article class="case-card${index === 0 ? ' featured' : ''}" data-card-index="${firstCase + index}">
      <button type="button" data-open-case="${file.id}" aria-label="Open ${file.title}, difficulty ${file.difficulty} out of 3. Scene: ${file.sceneDescription}">
        <span class="scene" aria-hidden="true"><img class="scene-art" src="assets/scenes/${file.scene}.svg" alt=""><span class="paperclip">⌁</span></span>
        <span class="card-filetag">${file.number}</span>
        <span class="card-copy">
          <span class="case-kicker">${file.kicker}</span>
          <strong class="card-copy-title">${file.title}</strong>
          <span class="card-description">${file.description}</span>
          <span class="card-meta"><span>◆ ${'★'.repeat(file.difficulty)}${'☆'.repeat(3 - file.difficulty)}</span><span>${status}</span></span>
        </span>
      </button>
    </article>`;
  }).join('');
  const lastCase = firstCase + visibleCases.length;
  casePosition.textContent = `Cases ${firstCase + 1}–${lastCase} of ${caseFiles.length}`;
  document.querySelector('.previous').disabled = casePage === 0;
  document.querySelector('.next').disabled = lastCase >= caseFiles.length;
}

function getPageSize() {
  if (window.matchMedia('(max-width: 700px)').matches) return 1;
  if (window.matchMedia('(max-width: 950px)').matches) return 2;
  return 3;
}

function renderProgressViews() {
  const entries = Object.entries(progress.cases).filter(([, entry]) => entry.opened);
  activeCount.textContent = String(entries.filter(([, entry]) => !entry.solved).length);
  caseCount.textContent = `${caseFiles.length} investigations / evidence first, answers later`;
  savedCases.innerHTML = entries.length ? entries.map(([id, entry]) => {
    const file = caseFiles.find((item) => item.id === id);
    if (!file) return '';
    const status = entry.solved ? 'Case solved' : `${entry.reviewed.length} of ${file.evidence.length} clues examined`;
    return `<article class="saved-row"><div><p class="eyebrow">${file.number}</p><h2>${file.title}</h2></div><div><p>${status}</p></div><button class="button button-outline" type="button" data-open-case="${file.id}">${entry.solved ? 'Review file' : 'Continue'} →</button></article>`;
  }).join('') : '<div class="empty-state"><h2>No open files yet.</h2><p>Choose an investigation and start collecting clues. Your open cases will be filed here.</p><button class="button" type="button" data-go-home>Browse cases</button></div>';
  achievementGrid.innerHTML = unlockedAchievements.map((badge) => {
    const earned = badge.earned(progress);
    return `<article class="achievement-card${earned ? ' unlocked' : ''}"><span class="achievement-icon" aria-hidden="true">${badge.mark}</span><h2>${badge.title}</h2><p>${badge.detail}</p><span class="achievement-state">${earned ? '✦ UNLOCKED' : '◇ IN YOUR FUTURE'}</span></article>`;
  }).join('');
}

function renderHome() {
  renderCaseCards();
  renderProgressViews();
}

function openCase(id) {
  const file = caseFiles.find((item) => item.id === id);
  if (!file) {
    showToast('That case file could not be found.');
    return;
  }
  currentCase = file;
  document.querySelectorAll('#primary-nav [data-view]').forEach((link) => link.removeAttribute('aria-current'));
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  const entry = entryFor(file.id);
  entry.opened = true;
  saveProgress();
  renderCase(file);
  homeView.hidden = true;
  document.querySelectorAll('[data-view-panel]').forEach((panel) => { panel.hidden = true; });
  caseView.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCase(file) {
  const entry = entryFor(file.id);
  document.querySelector('#case-number').textContent = `${file.number} / CONFIDENTIAL`;
  document.querySelector('#case-title').textContent = file.title;
  document.querySelector('#case-summary').textContent = file.description;
  document.querySelector('#case-difficulty').innerHTML = `<span>DIFFICULTY</span><strong>${'★'.repeat(file.difficulty)}${'☆'.repeat(3 - file.difficulty)}</strong><span>EST. ${file.minutes}</span>`;
  document.querySelector('#case-briefing').textContent = file.briefing;
  document.querySelector('#solve-case-number').textContent = file.number;
  document.querySelector('#suspect-grid').innerHTML = file.suspects.map((suspect) =>
    `<article class="suspect-card"><span class="portrait" aria-hidden="true">${suspect.mark}</span><div><h3>${suspect.name}</h3><span class="suspect-role">${suspect.role}</span></div><p>${suspect.description}</p></article>`
  ).join('');
  document.querySelector('#evidence-total-count').textContent = String(file.evidence.length);
  document.querySelector('#evidence-grid').innerHTML = file.evidence.map((clue) => {
    const reviewed = entry.reviewed.includes(clue.mark);
    return `<article class="evidence-card"><button class="evidence-toggle" type="button" aria-expanded="${reviewed}" aria-controls="clue-${file.id}-${clue.mark}"><span class="clue-mark">FILE ${clue.mark}</span><span><strong>${clue.title}</strong><small>${clue.summary}</small></span><span class="clue-expand" aria-hidden="true">${reviewed ? '−' : '+'}</span></button><div class="evidence-detail" id="clue-${file.id}-${clue.mark}"${reviewed ? '' : ' hidden'}><p>${clue.detail}</p></div></article>`;
  }).join('');
  document.querySelector('#suspect-options').innerHTML = file.suspects.map((suspect) =>
    `<label class="suspect-option"><input type="radio" name="suspect" value="${suspect.id}"${entry.solved ? ' disabled' : ''}><span>${suspect.name}</span></label>`
  ).join('');
  document.querySelector('#answer-feedback').textContent = '';
  document.querySelector('#case-solved').hidden = !entry.solved;
  document.querySelector('#solve-form').hidden = entry.solved;
  document.querySelector('#solve-instruction').hidden = entry.solved;
  document.querySelector('#hint-button').hidden = entry.solved;
  const hintCard = document.querySelector('#hint-card');
  hintCard.hidden = entry.hintCount === 0;
  document.querySelector('#hint-text').textContent = entry.hintCount ? file.hints[entry.hintCount - 1] : '';
  document.querySelector('#hint-button').textContent = entry.hintCount >= file.hints.length ? 'All hints revealed' : entry.hintCount ? 'Another nudge ↗' : 'Need a hint? ↗';
  document.querySelector('#hint-button').disabled = entry.hintCount >= file.hints.length;
  if (entry.solved) renderSolution(file);
  updateSolveAvailability(file);
}

function updateSolveAvailability(file) {
  const entry = entryFor(file.id);
  const button = document.querySelector('#solve-submit');
  const allReviewed = entry.reviewed.length === file.evidence.length;
  button.disabled = !allReviewed;
  button.textContent = allReviewed ? 'Submit your deduction' : 'Examine every clue first';
  document.querySelector('#evidence-open-count').textContent = String(entry.reviewed.length);
}

function renderSolution(file) {
  document.querySelector('#solution-title').textContent = file.solutionTitle;
  document.querySelector('#solution-copy').textContent = file.solution;
  document.querySelector('#solution-lesson').textContent = file.lesson;
}

function closeCase() {
  currentCase = null;
  caseView.hidden = true;
  document.querySelectorAll('[data-view-panel]').forEach((panel) => { panel.hidden = panel.dataset.viewPanel !== 'home'; });
  setActiveView('home');
  window.location.hash = 'home';
  renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setActiveView(name) {
  document.querySelectorAll('[data-view-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== name;
  });
  document.querySelectorAll('#primary-nav [data-view]').forEach((link) => {
    if (link.dataset.view === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  caseView.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleNavigation() {
  const requested = window.location.hash.replace('#', '');
  if (requested.startsWith('case/')) {
    openCase(requested.slice(5));
    return;
  }
  const name = ['home', 'my-cases', 'achievements', 'profile'].includes(requested) ? requested : 'home';
  setActiveView(name);
  renderProgressViews();
}

caseGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-open-case]');
  if (button) {
    window.location.hash = `case/${button.dataset.openCase}`;
    return;
  }
});

document.querySelectorAll('#primary-nav [data-view]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.hash = link.dataset.view;
  });
});

document.body.addEventListener('click', (event) => {
  const caseButton = event.target.closest('[data-open-case]');
  if (caseButton && !caseGrid.contains(caseButton)) window.location.hash = `case/${caseButton.dataset.openCase}`;
  if (event.target.closest('[data-go-home]')) window.location.hash = 'home';
});

document.querySelector('.previous').addEventListener('click', () => {
  if (casePage === 0) return;
  casePage -= 1;
  renderCaseCards();
});
document.querySelector('.next').addEventListener('click', () => {
  const finalPage = Math.ceil(caseFiles.length / pageSize) - 1;
  if (casePage >= finalPage) return;
  casePage += 1;
  renderCaseCards();
});

window.addEventListener('resize', () => {
  const nextPageSize = getPageSize();
  if (nextPageSize === pageSize) return;
  pageSize = nextPageSize;
  casePage = Math.min(casePage, Math.ceil(caseFiles.length / pageSize) - 1);
  renderCaseCards();
});

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});

function scheduleApparition() {
  if (!hauntingEnabled) return;
  spectralVeil.classList.add('passing');
  window.setTimeout(() => spectralVeil.classList.remove('passing'), 5200);
  apparitionTimer = window.setTimeout(scheduleApparition, 26000 + Math.random() * 26000);
}

hauntButton.addEventListener('click', () => {
  hauntingEnabled = !hauntingEnabled;
  document.body.classList.toggle('haunted', hauntingEnabled);
  hauntButton.setAttribute('aria-pressed', String(hauntingEnabled));
  hauntButton.firstChild.textContent = hauntingEnabled ? 'Quiet the spirits ' : 'Summon the mist ';
  window.clearTimeout(apparitionTimer);
  spectralVeil.classList.remove('passing');
  if (hauntingEnabled) {
    showToast('Something stirs beneath the floorboards...');
    scheduleApparition();
  } else {
    showToast('The house falls quiet. For now.');
  }
});

async function setAmbientSound(enabled) {
  if (!enabled) {
    if (audioMaster && audioContext) {
      const contextToClose = audioContext;
      const masterToFade = audioMaster;
      const oscillatorsToStop = [...ambientOscillators];
      masterToFade.gain.cancelScheduledValues(contextToClose.currentTime);
      masterToFade.gain.setTargetAtTime(0, contextToClose.currentTime, .15);
      audioContext = null;
      audioMaster = null;
      ambientOscillators = [];
      window.setTimeout(() => {
        oscillatorsToStop.forEach((oscillator) => oscillator.stop());
        contextToClose.close();
      }, 900);
    }
    soundButton.setAttribute('aria-pressed', 'false');
    soundButton.firstChild.textContent = 'Ambient sound: off ';
    return;
  }

  try {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) throw new Error('This browser does not support ambient audio.');
    audioContext = new AudioContextType();
    audioMaster = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 185;
    audioMaster.gain.value = 0;
    filter.connect(audioMaster);
    audioMaster.connect(audioContext.destination);

    [55, 73.42].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const voiceGain = audioContext.createGain();
      oscillator.type = index === 0 ? 'triangle' : 'sine';
      oscillator.frequency.value = frequency;
      voiceGain.gain.value = index === 0 ? .8 : .3;
      oscillator.connect(voiceGain);
      voiceGain.connect(filter);
      oscillator.start();
      ambientOscillators.push(oscillator);
    });

    await audioContext.resume();
    audioMaster.gain.setTargetAtTime(.012, audioContext.currentTime, .35);
    soundButton.setAttribute('aria-pressed', 'true');
    soundButton.firstChild.textContent = 'Ambient sound: on ';
  } catch (error) {
    if (audioContext) {
      await audioContext.close();
      audioContext = null;
      audioMaster = null;
      ambientOscillators = [];
    }
    soundButton.setAttribute('aria-pressed', 'false');
    soundButton.firstChild.textContent = 'Ambient sound: off ';
    showToast(error.message || 'Ambient sound could not start in this browser.');
  }
}

soundButton.addEventListener('click', async () => {
  if (soundButton.disabled) return;
  soundButton.disabled = true;
  await setAmbientSound(soundButton.getAttribute('aria-pressed') !== 'true');
  soundButton.disabled = false;
});

window.addEventListener('pagehide', () => {
  window.clearTimeout(apparitionTimer);
  if (audioContext) audioContext.close();
});

document.querySelector('#back-to-cases').addEventListener('click', closeCase);
document.querySelector('#next-case').addEventListener('click', closeCase);

document.querySelector('#evidence-grid').addEventListener('click', (event) => {
  const button = event.target.closest('.evidence-toggle');
  if (!button || !currentCase) return;
  const entry = entryFor(currentCase.id);
  const expanded = button.getAttribute('aria-expanded') === 'true';
  const detail = document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded', String(!expanded));
  detail.hidden = expanded;
  button.querySelector('.clue-expand').textContent = expanded ? '+' : '−';
  if (!expanded) {
    const mark = button.querySelector('.clue-mark').textContent.replace('FILE ', '');
    if (!entry.reviewed.includes(mark)) {
      entry.reviewed.push(mark);
      saveProgress();
    }
  }
  updateSolveAvailability(currentCase);
});

document.querySelector('#solve-form').addEventListener('change', () => {
  document.querySelector('#answer-feedback').textContent = '';
});

document.querySelector('#solve-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!currentCase) return;
  const entry = entryFor(currentCase.id);
  if (entry.reviewed.length !== currentCase.evidence.length) return;
  const selected = new FormData(event.currentTarget).get('suspect');
  if (!selected) {
    document.querySelector('#answer-feedback').textContent = 'Select the person your evidence points to first.';
    return;
  }
  if (selected !== currentCase.answer) {
    document.querySelector('#answer-feedback').textContent = 'That theory does not account for every clue. Revisit the timeline and the physical evidence.';
    return;
  }
  entry.solved = true;
  entry.answer = currentCase.answer;
  saveProgress();
  renderSolution(currentCase);
  document.querySelector('#case-solved').hidden = false;
  document.querySelector('#solve-form').hidden = true;
  document.querySelector('#solve-instruction').hidden = true;
  document.querySelector('#hint-button').hidden = true;
  document.querySelector('#answer-feedback').textContent = 'Your deduction fits. The case is closed.';
  showToast('Case closed. Your reasoning earned its place in the file.');
  document.querySelector('#case-solved').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.querySelector('#hint-button').addEventListener('click', () => {
  if (!currentCase) return;
  const entry = entryFor(currentCase.id);
  if (entry.hintCount >= currentCase.hints.length) return;
  entry.hintCount += 1;
  saveProgress();
  document.querySelector('#hint-text').textContent = currentCase.hints[entry.hintCount - 1];
  document.querySelector('#hint-card').hidden = false;
  document.querySelector('#hint-button').textContent = entry.hintCount >= currentCase.hints.length ? 'All hints revealed' : 'Another nudge ↗';
  document.querySelector('#hint-button').disabled = entry.hintCount >= currentCase.hints.length;
});

document.querySelector('#reset-progress').addEventListener('click', (event) => {
  const button = event.currentTarget;
  if (button.dataset.confirmReset !== 'true') {
    button.dataset.confirmReset = 'true';
    button.textContent = 'Confirm clear?';
    showToast('Select “Confirm clear?” again to erase progress on this device.');
    return;
  }
  progress = emptyProgress();
  currentCase = null;
  button.dataset.confirmReset = 'false';
  button.textContent = 'Clear saved progress';
  try {
    localStorage.removeItem(storageKey);
  } catch {
    showToast('Progress was cleared for this visit, but the browser could not clear its saved copy.');
  }
  renderHome();
  handleNavigation();
  showToast('Your saved case files have been cleared.');
});

document.querySelectorAll('[data-view-panel]').forEach((panel) => {
  panel.addEventListener('click', (event) => {
    const button = event.target.closest('[data-open-case]');
    if (button) window.location.hash = `case/${button.dataset.openCase}`;
  });
});

window.addEventListener('hashchange', handleNavigation);
window.addEventListener('storage', (event) => {
  if (event.key === storageKey && event.newValue) {
    progress = loadProgress();
    renderHome();
    if (currentCase) renderCase(currentCase);
    showToast('Case progress was updated in another tab.');
  }
});

renderHome();
handleNavigation();
