// Customize these four fields to set the greeting for all visitors.
export const birthday = {
  recipient: '[RECIPIENT_NAME]',
  message: '[PERSONAL_MESSAGE]',
  sender: '[SENDER_NAME]',
  details: '[OPTIONAL_DETAILS]',
}
export const sample = {
  recipient: '',
  message: `I hope you get a moment today, somewhere between the messages and the cake, to look around and feel really glad to be here.

I hope this year brings you a few good surprises. A place you’ve never been. A new favourite song. The courage to give that thing you’ve been thinking about a proper try.

And on the perfectly ordinary days, I hope there’s someone to laugh with and a little time that’s all yours.

I’m glad it’s your birthday. Enjoy every bit of it.`,
  sender: '',
  details: '',
}
export const defaults = Object.fromEntries(
  Object.entries(birthday).map(([key, value]) => [
    key,
    value.startsWith('[') && value.endsWith(']') ? sample[key] : value,
  ]),
)
export const chapters = [
  ['cover', 'The cover'],
  ['sculpture', 'The shape of a year'],
  ['words', 'Possibilities'],
  ['little', 'Little things'],
  ['letter', 'The personal room'],
  ['print', 'The print room'],
  ['celebration', 'The celebration'],
]

export const studies = [
  [
    'Ties',
    'For the people who get you. I hope you keep finding reasons to stay at the table long after the plates are cleared.',
  ],
  [
    'Rhythm',
    'For a year at your own pace. A fast song for the walk home, a slow morning after, and room to change the tempo.',
  ],
  [
    'Detours',
    'For the plans that go a little sideways. May a missed turn lead you to a place you come back to on purpose.',
  ],
  [
    'Bloom',
    'For the things you’ve been tending quietly. I hope this is the year you catch the first sign that they’re taking root.',
  ],
]
export const words = [
  ['Play', 'Try something you can be gloriously bad at. Give it a whole afternoon.'],
  ['Dare', 'Ask the question. Send the draft. Wear the thing you keep saving for a special occasion.'],
  ['Rest', 'Leave a square on the calendar completely blank. You get to keep it that way.'],
  ['Make', 'Give an idea a life outside your head, even if the first version fits on a napkin.'],
  ['Wander', 'Go a stop too far. Take a different street back. Find a new favourite corner.'],
  ['Grow', 'Notice one thing that comes easily now, and remember when it took everything you had.'],
]
export const objects = [
  [
    'Good mornings',
    'A warm mug between your palms, a seat by the window and ten minutes before anyone needs you.',
  ],
  [
    'On repeat',
    'A song that makes you miss your stop because you need to hear the last chorus one more time.',
  ],
  [
    'Just because',
    'Flowers on a Tuesday, bought for no occasion at all. I hope you pick the most outrageous ones.',
  ],
  [
    'Take the call',
    'A five-minute catch-up that somehow lasts two hours and ends with both of you still laughing.',
  ],
  ['Extra slice', 'The corner piece with all the icing. And someone who knows to keep it aside for you.'],
  [
    'No alarms',
    'A long, ridiculous stretch under the covers when you realise you can go straight back to sleep.',
  ],
  [
    'Lucky break',
    'A little bit of very good timing. The last ticket, a green light, the rain stopping just as you step outside.',
  ],
  ['Love notes', 'A message that comes out of nowhere and makes you grin at your phone in public.'],
  [
    'Biscuit',
    'Someone who runs to the door when you come home. Also, I’d like my share of that cake now, please.',
  ],
]
